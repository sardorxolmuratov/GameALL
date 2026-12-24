# GameALL

**O‘yinlar javoni** · O‘zbekcha katalog muallifi — Janob Sardor

348 ta o‘yin va demo, 12 ta janr va to‘rtta mavzuni birlashtirgan o‘zbekcha katalog. O‘yinlar o‘z egalarining saytlarida ochiladi. Sevimlilar va tanlangan mavzu brauzerda saqlanadi.

## Ishga tushirish

Tayyor sayt `docs` papkasida. Shu README turgan joyda Python 3 bilan mahalliy serverni ishga tushiring.

```powershell
python -m http.server 5176 --bind 127.0.0.1 --directory docs
```

[Mahalliy saytni ochish](http://127.0.0.1:5176/). Serverni to‘xtatish uchun Ctrl+C bosing.

## Loyihaga qo‘shish

Statik sayt uchun `docs` ichidagi barcha fayl va papkalarni birga joylang. Ichki manzillar papkadagi `index.html` faylini ochishi kerak. Katalogni keyinchalik yangilash uchun `data`, `scripts`, `tests` va litsenziya fayllarini ham loyiha manbasida saqlang.

Saytni qayta yig‘ish uchun Node.js 22 yoki yangiroq talqini tavsiya etiladi. Qo‘shimcha npm paketlari shart emas. PowerShell orqali domen va murojaat manzilini ixtiyoriy belgilang. Namuna qiymatlarni o‘zingiznikiga almashtiring.

```powershell
$env:SITE_URL = "https://example.org/oyinlar/"
$env:CONTACT_EMAIL = "aloqa@example.org"
npm.cmd run build
npm.cmd test
```

Domen berilsa, sayt xaritasi ham yaratiladi. Aloqa manzili berilmasa, aloqa sahifasi bu haqda xabar beradi. Nashrdan oldin rasmlardan foydalanish huquqlarini tekshiring.

## Tahrirlash

- `data/games.json` o‘yin nomlari, havolalar, mualliflar va o‘zbekcha tavsiflarni saqlaydi. Yangi o‘yin uchun takrorlanmaydigan `slug` va mavjud janrni tanlang.
- `data/claims.json` model manbalari va maxsus kirish shartlarini belgilaydi.
- `data/play-info.json` boshqaruv usullari va izohlarni saqlaydi.
- `data/curation.json` tahririyat tanlovini belgilaydi. `scripts/ranking.mjs` X va YC ko‘rsatkichlarini alohida solishtiradi. Tavsiyalar kunlik almashadi.
- `data/cinema-art.json` qo‘shimcha rasm manbalarini ko‘rsatadi.
- Sahifa matnlari `scripts` ichidagi andozalarda, brauzer amallari `docs` ichidagi JavaScript fayllarida. Yig‘ilgan HTML fayllari qayta yoziladi.

Statistikani yangilash ixtiyoriy. Bu buyruqlar Python kutubxonalarini o‘rnatadi, testlarni bajaradi va tashqi manbalardan yangi ma’lumot oladi.

```powershell
python -m pip install -r requirements.txt
npm.cmd run test:collector
npm.cmd run refresh:stats
```

## Mualliflik va litsenziya

Dastur kodi [MIT](LICENSE) asosida. Katalog matni [CC BY 4.0](LICENSE-CONTENT.md) asosida. [Manbalar va boshqa huquqlar](THIRD-PARTY-NOTICES.md) bilan tanishing. Tarjimada o‘yinlarning asl nomlari, muallif ismlari va tashqi havolalar saqlangan.
