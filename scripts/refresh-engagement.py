"""Refresh public counters for the gallery with Python 3 and requests.
No network access is needed to build or visit the gallery.
"""
from argparse import ArgumentParser
from concurrent.futures import ThreadPoolExecutor
from datetime import datetime, timezone
from html.parser import HTMLParser
from pathlib import Path
import json
import os
import re
import time
from urllib.parse import urlsplit

import requests

DATA = Path(__file__).resolve().parents[1] / 'data'
TARGET = DATA / 'engagement.json'
X_POST = re.compile(r'https://x\.com/(\w+)/status/(\d+)', re.ASCII)
YC_GAME = re.compile(r'https://astra-games\.ycombinator\.com/g/[a-z0-9-]+')
HEADERS = {'User-Agent': 'OyinlarJavoni/1.0 (public game catalogue verification)'}
PROVIDERS = {'X': (X_POST, .35), 'YC': (YC_GAME, 1.05)}


class Listing(HTMLParser):
    """Read the current game on the page, never a related game's counters."""
    game = None

    def handle_starttag(self, tag, attrs):
        page = dict(attrs).get('data-page')
        if page:
            self.game = json.loads(page)['props']['game']


def count(value):
    # Match the safe integer range in the JavaScript ranking code.
    if type(value) is not int or not 0 <= value < 2**53:
        raise ValueError('Invalid counter')
    return value


def fetch(link):
    # Retry transient errors once. Never retry a rate limit.
    try:
        response = requests.get(link, headers=HEADERS, timeout=(6, 15))
        if response.status_code not in (500, 502, 503, 504) or 'Retry-After' in response.headers:
            return response
    except (requests.Timeout, requests.ConnectionError):
        pass
    time.sleep(2)
    return requests.get(link, headers=HEADERS, timeout=(6, 15))


def read_counters(source):
    post = X_POST.fullmatch(source)
    if post:
        user, post_id = post.groups()
        link = f'https://api.fxtwitter.com/{user}/status/{post_id}'
    elif YC_GAME.fullmatch(source):
        link = source
    else:
        raise ValueError('Unsupported source')
    response = fetch(link)
    response.raise_for_status()
    if post:
        tweet = response.json()['tweet']
        author = tweet['author']['screen_name']
        if str(tweet['id']) != post_id or not isinstance(author, str) or author.lower() != user.lower():
            raise ValueError('Post ID or author changed')
        values = {'likes': count(tweet['likes'])}
        if tweet.get('views') is not None:
            values['views'] = count(tweet['views'])
    else:
        parser = Listing()
        parser.feed(response.text)
        game = parser.game
        if (not game or game['listed'] is not True or game['pageUrl'] != source
                or game['item']['pagePath'] != urlsplit(source).path):
            raise ValueError('Listing does not match')
        values = {'likes': count(game['item']['likes'])}
    values['retrievedAt'] = datetime.now(timezone.utc).strftime('%Y-%m-%dT%H:%M:%SZ')
    return values


def collect(sources, delay, minimum):
    results = {}
    max_failures = len(sources) * (100 - minimum) // 100
    network_errors = 0
    for i, source in enumerate(sources):
        unreachable = False
        try:
            results[source] = read_counters(source)
        except requests.HTTPError as error:
            print(error.response.status_code, source, flush=True)
            if error.response.status_code == 429:
                return results, 'HTTP 429 javobidan keyin to‘xtatildi.'
        except (requests.RequestException, KeyError, ValueError, TypeError) as error:
            print(type(error).__name__, source, flush=True)
            unreachable = isinstance(error, (requests.Timeout, requests.ConnectionError))
        # A prolonged outage on one network should not time out the other one's update.
        network_errors = network_errors + 1 if unreachable else 0
        if network_errors >= 5:
            return results, 'Ketma-ket beshta tarmoq xatosi tufayli to‘xtatildi.'
        if i + 1 - len(results) > max_failures:
            break  # The remaining requests cannot bring this feed above the threshold.
        if (i + 1) % 25 == 0:
            print(urlsplit(source).hostname, len(results), 'of', i + 1, flush=True)
        if i + 1 < len(sources):
            time.sleep(delay)
    return results, ''


def main(argv=None):
    parser = ArgumentParser(description=__doc__)
    parser.add_argument('--missing', action='store_true', help='Faqat ma’lumoti yo‘q manbalarni tekshirish')
    parser.add_argument('--min-coverage', type=int, default=0, metavar='PERCENT',
                        help='Har manba uchun muvaffaqiyatli so‘rovlarning eng kam foizi (standart 0)')
    options = parser.parse_args(argv)
    if not 0 <= options.min_coverage <= 100:
        parser.error('--min-coverage 0 va 100 orasida bo‘lsin')
    games = json.loads((DATA / 'games.json').read_text())
    # Several games can share a post. Fetch and store its metrics once.
    sources = sorted({g['source'] for g in games})
    previous = json.loads(TARGET.read_text()) if TARGET.exists() else {}
    feeds = {name: [url for url in sources if pattern.fullmatch(url)]
             for name, (pattern, _) in PROVIDERS.items()}
    pending = {name: [url for url in feed if not options.missing or url not in previous]
               for name, feed in feeds.items()}
    if not any(pending.values()):
        if options.min_coverage and not options.missing:
            raise SystemExit('No supported sources found. Existing data unchanged.')
        print('No sources to request.')
        return

    fresh = {}
    summary = ['### Ochiq statistika', '', '| Manba | To‘g‘ri / reja | Yangilangan | Saqlangan | Yetishmaydi |',
               '| --- | ---: | ---: | ---: | ---: |']
    with ThreadPoolExecutor(len(PROVIDERS)) as pool:
        jobs = {name: pool.submit(collect, urls, PROVIDERS[name][1], options.min_coverage)
                for name, urls in pending.items()}
        for name, job in jobs.items():
            rows, warning = job.result()
            valid, total = len(rows), len(pending[name])
            if total and (not valid or valid * 100 < total * options.min_coverage):
                warning += f' {valid}/{total} javob yaroqli. {name} uchun eski ma’lumot saqlandi.'
                rows = {}
            if warning:
                prefix = 'Ogohlantirish — '
                print(f'{prefix}{name} {warning.strip()}')
            fresh.update(rows)
            kept = sum(url in previous and url not in rows for url in feeds[name])
            missing = len(feeds[name]) - kept - len(rows)
            summary.append(f'| {name} | {valid}/{total} | {len(rows)} | {kept} | {missing} |')
    report = '\n'.join(summary) + '\n'
    print(report)
    if os.getenv('STATS_REPORT'):
        with open(os.environ['STATS_REPORT'], 'a', encoding='utf-8') as stream:
            stream.write(report)
    if not fresh:
        raise SystemExit('Hech bir manba mezonga mos kelmadi. Ma’lumotlar o‘zgarmadi.')
    # Preserve the timestamp of a previous observation if a refresh fails.
    snapshot = {url: fresh.get(url, previous.get(url)) for url in sources if url in fresh or url in previous}
    temp = TARGET.with_suffix('.tmp')
    temp.write_text(json.dumps(snapshot, indent=2, ensure_ascii=False) + '\n')
    temp.replace(TARGET)


if __name__ == '__main__':
    main()
