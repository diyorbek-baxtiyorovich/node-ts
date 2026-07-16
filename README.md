# Node TypeScript API

Express, TypeScript va Zod yordamida yozilgan sodda REST API. Loyiha foydalanuvchilarni ko‘rish, yaratish va yangilash endpointlarini taqdim etadi hamda production deploy uchun build, environment validatsiyasi, health check va graceful shutdown bilan tayyorlangan.

## Texnologiyalar

- Node.js 20.12+
- Express 5
- TypeScript
- Zod
- Mongoose
- CORS
- dotenv
- tsx

## Loyiha tuzilishi

```text
node-ts/
├── src/
│   ├── config/          # Environment konfiguratsiyasi
│   ├── controllers/     # HTTP so‘rovlarini boshqarish
│   ├── middlewares/     # Validatsiya va xatolarni boshqarish
│   ├── models/          # Ma’lumotlar bilan ishlash qatlami
│   ├── routes/          # API yo‘llari
│   ├── schemas/         # Zod validatsiya sxemalari
│   ├── types/           # TypeScript tiplari
│   ├── utils/           # Yordamchi klass va funksiyalar
│   ├── app.ts           # Express ilovasi
│   └── server.ts        # Serverni ishga tushirish
├── .env.example
├── .gitignore
├── package.json
└── tsconfig.json
```

## O‘rnatish

Repository’ni yuklab olib, loyiha papkasiga kiring va paketlarni o‘rnating:

```bash
npm install
```

`.env.example` asosida loyiha root qismida `.env` fayl yarating:


`JWT_SECRET` qiymatini production muhitida uzun va tasodifiy maxfiy kalitga almashtiring. `.env` fayli `.gitignore` ichiga kiritilgan va GitHub’ga yuklanmasligi kerak.

## Ishga tushirish

Development rejimi:

```bash
npm run dev
```

Server standart holatda quyidagi manzilda ishlaydi:

```text
http://localhost:3000
```

TypeScript kodini tekshirish:

```bash
npm run typecheck
```

Production build yaratish va ishga tushirish:

```bash
npm run build
npm start
```

Build vaqtida eski `dist` papkasi avtomatik tozalanadi.

## API endpointlari

### Holatni tekshirish

```http
GET /health
```

Muvaffaqiyatli javob:

```json
{
  "success": true,
  "message": "OK"
}
```

### Barcha foydalanuvchilar

```http
GET /api/users
```

### Bitta foydalanuvchi

```http
GET /api/users/:id
```

### Foydalanuvchi yaratish

```http
POST /api/users
Content-Type: application/json
```

So‘rov tanasi:

```json
{
  "name": "Ali Valiyev",
  "email": "ali@example.com",
  "age": 25
}
```

### Foydalanuvchini yangilash

Qisman yangilash uchun `PATCH`, eski mijozlar bilan moslik uchun `PUT` ham mavjud:

```http
PATCH /api/users/:id
PUT /api/users/:id
Content-Type: application/json
```

Kamida bitta maydon yuborilishi kerak:

```json
{
  "age": 26
}
```

## Javob formati

Muvaffaqiyatli javoblar:

```json
{
  "success": true,
  "message": "Foydalanuvchi topildi",
  "data": {}
}
```

Xato javoblari:

```json
{
  "success": false,
  "message": "Xato haqida ma’lumot"
}
```

API validatsiya xatolari uchun `400`, topilmagan resurslar uchun `404`, server xatolari uchun `500` status kodini qaytaradi.

## Deploy

Render, Railway yoki boshqa Node.js hosting xizmatida quyidagi sozlamalardan foydalanish mumkin:

```text
Build command: npm ci && npm run build
Start command: npm start
Health check path: /health
```

Hosting boshqaruv panelida quyidagi environment o‘zgaruvchilarni kiriting:

- `NODE_ENV=production`
- `PORT` — hosting xizmati odatda avtomatik beradi
- `MONGODB_URI` — production MongoDB ulanish manzili
- `JWT_SECRET` — kuchli maxfiy kalit

## Muhim eslatma

Mongoose paketi va `MONGODB_URI` konfiguratsiyasi o‘rnatilgan, ammo foydalanuvchilar hozircha `UserModel` ichidagi xotira massivida saqlanadi. Server qayta ishga tushirilganda yaratilgan yoki yangilangan ma’lumotlar boshlang‘ich holatga qaytadi. Doimiy saqlash uchun keyingi bosqichda Mongoose schema va MongoDB ulanishi qo‘shilishi kerak.

## NPM skriptlari

| Buyruq | Vazifasi |
| --- | --- |
| `npm run dev` | Development serverni watch rejimida ishga tushiradi |
| `npm run typecheck` | TypeScript tiplash xatolarini tekshiradi |
| `npm run clean` | `dist` papkasini tozalaydi |
| `npm run build` | Toza production build yaratadi |
| `npm start` | Build qilingan serverni ishga tushiradi |

## Litsenziya

ISC
