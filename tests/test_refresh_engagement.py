"""Offline checks for the scheduled public counter refresh."""
import html
import importlib.util
import io
import json
import os
from pathlib import Path
import tempfile
import unittest
from unittest.mock import patch

import requests

SCRIPT = Path(__file__).resolve().parents[1] / 'scripts' / 'refresh-engagement.py'
spec = importlib.util.spec_from_file_location('refresh_engagement', SCRIPT)
collector = importlib.util.module_from_spec(spec)
spec.loader.exec_module(collector)

X = 'https://x.com/Demo/status/'
API = 'https://api.fxtwitter.com/Demo/status/'
YC = 'https://astra-games.ycombinator.com/g/test-game'
OLD = {'likes': 42, 'retrievedAt': '2025-01-01T00:00:00Z'}


def response(status, text=''):
    result = requests.Response()
    result.status_code = status
    result._content = text.encode()
    return result


def post(number, author='demo', likes=3):
    tweet = {'id': number, 'author': {'screen_name': author}, 'likes': likes, 'views': 0}
    return response(200, json.dumps({'tweet': tweet}))


def listing(path='/g/test-game'):
    game = {'listed': True, 'pageUrl': YC, 'item': {'pagePath': path, 'likes': 0}}
    data = html.escape(json.dumps({'props': {'game': game}}))
    return response(200, f'<div data-page="{data}"></div>')


class RefreshTests(unittest.TestCase):
    def setUp(self):
        tmp = tempfile.TemporaryDirectory()
        self.addCleanup(tmp.cleanup)
        self.folder = Path(tmp.name)
        self.target = self.folder / 'engagement.json'
        self.summary = self.folder / 'summary.md'
        self.log = io.StringIO()
        self.mock(patch.object(collector, 'DATA', self.folder))
        self.mock(patch.object(collector, 'TARGET', self.target))
        self.mock(patch.dict(os.environ, STATS_REPORT=str(self.summary)))
        self.mock(patch('sys.stdout', self.log))
        self.mock(patch('time.sleep'))
        self.get = self.mock(patch('requests.get'))

    def mock(self, patcher):
        self.addCleanup(patcher.stop)
        return patcher.start()

    def seed(self, sources, previous):
        games = [{'source': url} for url in sources]
        (self.folder / 'games.json').write_text(json.dumps(games))
        self.target.write_text(json.dumps(previous))

    def test_exact_threshold_deduplicates_and_preserves_failed_source(self):
        urls = [X + str(n) for n in range(1, 6)]
        self.seed(urls + [X + '1', 'https://example.com/'], {X + '5': OLD})
        self.get.side_effect = [post(n) for n in range(1, 5)] + [response(404)]
        collector.main(['--min-coverage', '80'])
        snapshot = json.loads(self.target.read_text())
        self.assertEqual(self.get.call_count, 5)
        self.assertEqual(set(snapshot), set(urls))
        self.assertEqual(snapshot[X + '5'], OLD)
        self.assertEqual(snapshot[X + '1']['views'], 0)
        self.assertIn('| X | 4/5 | 4 | 1 | 0 |', self.summary.read_text(encoding='utf-8'))

    def test_rate_limit_stops_only_x_and_discards_partial_batch(self):
        self.seed([X + '1', X + '2', X + '3', YC], {X + '1': OLD, YC: OLD})
        replies = {API + '1': post(1), API + '2': response(429), YC: listing()}
        self.get.side_effect = lambda url, **kwargs: replies[url]
        collector.main(['--min-coverage', '80'])
        snapshot = json.loads(self.target.read_text())
        self.assertEqual(self.get.call_count, 3)
        self.assertEqual(snapshot[X + '1'], OLD)
        self.assertNotIn(X + '2', snapshot)
        self.assertNotIn(X + '3', snapshot)
        self.assertEqual(snapshot[YC]['likes'], 0)
        self.assertIn('Ogohlantirish — X HTTP 429 javobidan keyin to‘xtatildi', self.log.getvalue())
        self.assertIn('| X | 1/3 | 0 | 1 | 2 |', self.summary.read_text(encoding='utf-8'))
        self.assertIn('| YC | 1/1 | 1 | 0 | 0 |', self.summary.read_text(encoding='utf-8'))

    def test_no_qualified_provider_fails_without_replacing_snapshot(self):
        self.seed([X + '1', X + '2', YC], {X + '1': OLD, YC: OLD})
        before = self.target.read_bytes()
        replies = {API + '1': post(1), API + '2': post(99), YC: listing('/g/other')}
        self.get.side_effect = lambda url, **kwargs: replies[url]
        with self.assertRaisesRegex(SystemExit, 'Ma’lumotlar o‘zgarmadi'):
            collector.main(['--min-coverage', '80'])
        self.assertEqual(self.target.read_bytes(), before)
        self.assertIn('| X | 1/2 | 0 | 1 | 1 |', self.summary.read_text(encoding='utf-8'))
        self.assertIn('| YC | 0/1 | 0 | 1 | 0 |', self.summary.read_text(encoding='utf-8'))

    def test_sustained_timeouts_stop_one_feed_without_blocking_the_other(self):
        self.seed([X + str(i) for i in range(50)] + [YC], {X + '0': OLD})

        def failing_x(url, **kwargs):
            if url == YC:
                return listing()
            raise requests.Timeout()

        self.get.side_effect = failing_x
        collector.main(['--min-coverage', '80'])
        self.assertEqual(self.get.call_count, 11)  # Five URLs with one retry each, plus YC.
        self.assertIn('Ketma-ket beshta tarmoq xatosi', self.log.getvalue())
        snapshot = json.loads(self.target.read_text())
        self.assertEqual(snapshot[X + '0'], OLD)
        self.assertEqual(snapshot[YC]['likes'], 0)

    def test_missing_retries_transient_errors_once_and_skips_known_entries(self):
        self.seed([X + '1', X + '2', X + '3', YC], {YC: OLD})
        self.get.side_effect = [response(503), post(1), requests.Timeout(), post(2), response(502), response(502)]
        collector.main(['--missing'])
        snapshot = json.loads(self.target.read_text())
        self.assertEqual(self.get.call_count, 6)
        self.assertEqual(snapshot[YC], OLD)
        self.assertEqual(snapshot[X + '1']['likes'], 3)
        self.assertEqual(snapshot[X + '2']['likes'], 3)
        self.assertNotIn(X + '3', snapshot)

    def test_invalid_authors_and_counts_are_ignored(self):
        self.seed([X + str(n) for n in range(5)], {})
        self.get.side_effect = [post(0, author=None), post(1, author='another'), post(2, likes=-1),
                                post(3, likes=True), post(4, likes=2**53)]
        with self.assertRaises(SystemExit):
            collector.main([])
        self.assertEqual(self.get.call_count, 5)
        self.assertEqual(self.target.read_text(), '{}')

    def test_strict_refresh_requires_sources_but_empty_missing_run_is_ok(self):
        self.seed(['https://example.com/'], {})
        with self.assertRaisesRegex(SystemExit, 'No supported sources'):
            collector.main(['--min-coverage', '80'])
        self.seed([YC], {YC: OLD})
        collector.main(['--missing', '--min-coverage', '80'])
        self.get.assert_not_called()


if __name__ == '__main__':
    unittest.main()

