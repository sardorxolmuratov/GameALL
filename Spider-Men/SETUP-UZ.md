# Spider Men — Swingverse uchun Convex ulanishi

Asl manba [earthtojake/swingverse](https://github.com/earthtojake/swingverse/tree/3760bcda05e98f475e29cfc59ce270ed858d2ac5). O‘yin sahnasi, harakat fizikasi, xarita va boshqaruv kodlari asl repodan olingan. Dastur litsenziyasi [LICENSE](LICENSE) faylida. Ushbu nusxada onlayn xonalar, o‘yinchilar hisoblagichi, tashqi statistika, radio, audio va umumiy trassalarni nashr qilish o‘chirilgan.

## Hisob va poyga jadvali

[Convex production](https://dashboard.convex.dev/t/muborak-abdukarimova/gameall/adept-boar-761) email va parol, nik bilan kirish hamda asosiy ikki shahar poygalari uchun kunlik va umumiy natijalarni saqlaydi. Nik 3–12 belgidan iborat. Lotin harflari, raqamlar va pastki chiziq ishlatiladi. Niklar katta-kichik harf bo‘yicha farqlanmaydi. Email tasdiqlash xati yuborilmaydi.

Worker asl o‘yinning sahna bloklarini yetkazadi. U har bir blokdan avval Convex sessiyasini tekshiradi. Eski D1, xonalar va statistika xizmatlari ulanmagan. Saytni faqat statik fayl sifatida joylash yetarli emas.

## Mahalliy ishga tushirish

Node.js 24 kerak. Toza nusxada avval `npm ci` bajaring. Login oynasini model bo‘lmagan holda sinash uchun quyidagi buyruqlarni ishlating.

```powershell
npm run build:account
npm run preview
```

Manzil [127.0.0.1:4173](http://127.0.0.1:4173/). Model bo‘lmasa, kirgandan keyin ogohlantirish chiqadi.

## Asl model

Repo personaj modelini o‘z ichiga olmaydi. Mos va foydalanishga ruxsatli tayyor sahna paketini `out/pack.bin` ga qo‘ying. Agar faqat asl `out/scans/Carla.glb` mavjud bo‘lsa, `npm run pack` orqali paketni tayyorlang. Model formati va manbasi [asl README](README.md#get-the-character-model) ichida berilgan.

```powershell
npm run build
npm run preview
```

`npm run test:convex` mehmonlarni cheklash, eski serverni uzish va poyga jadvalini tekshiradi. Eski README dagi multiplayer, onlayn statistika va audio ko‘rsatmalari ushbu nusxaga tegishli emas.

## Google

Google Cloud konsolida ikki bosqichli himoya talab qilindi. Google orqali kirish tugmasi Convex muhitida `AUTH_GOOGLE_ID` va `AUTH_GOOGLE_SECRET` o‘rnatilgach ko‘rinadi. Google OAuth uchun qaytish manzili `https://adept-boar-761.convex.site/api/auth/callback/google`. Convex dagi `SITE_URL` ni ushbu o‘yinning yakuniy domeniga moslang. Hozir u GameALL katalogi manziliga sozlangan. Maxfiy qiymatlarni Git’ga qo‘shmang.

