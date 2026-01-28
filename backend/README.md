# Yuristlar uchun Marketplace - Backend

## O'rnatish

```bash
npm install
```

## Environment o'rnatish

`.env` faylini yarating:

```bash
cp .env.example .env
```

Va quyidagi o'zgaruvchilarni to'ldiring:

- `DATABASE_URL` - PostgreSQL ulanish qatori
- `JWT_SECRET` - JWT imzolash uchun maxfiy kalit
- `PORT` - Server porti (default: 5000)

## Ishni boshlash

Development rejimida:

```bash
npm run dev
```

Production rejimida:

```bash
npm run build
npm start
```

## API Endpoints

### Authentication
- `POST /api/auth/register` - Ro'yxatdan o'tish
- `POST /api/auth/login` - Kirish

### Users
- `GET /api/users/profile` - Profil ma'lumotlari
- `PUT /api/users/profile` - Profilni yangilash
- `GET /api/users/lawyers` - Barcha yuristlar
- `GET /api/users/:id` - Foydalanuvchi ma'lumotlari

### Services
- `GET /api/services` - Barcha xizmatlar
- `GET /api/services/:id` - Bir xizmat
- `GET /api/services/search?category=...&minPrice=...&maxPrice=...` - Xizmatlarni qidiruv
- `POST /api/services` - Yangi xizmat qo'shish (yurist)
- `PUT /api/services/:id` - Xizmatni yangilash
- `DELETE /api/services/:id` - Xizmatni o'chirish

### Orders
- `POST /api/orders` - Buyurtma yaratish
- `GET /api/orders/my-orders` - Mening buyurtmalarim
- `GET /api/orders/:id` - Buyurtma detallari
- `PATCH /api/orders/:id/accept` - Buyurtmani qabul qilish
- `PATCH /api/orders/:id/complete` - Buyurtmani tugallash
- `PATCH /api/orders/:id/cancel` - Buyurtmani bekor qilish

### Reviews
- `POST /api/reviews` - Sharh qo'shish
- `GET /api/reviews/lawyer/:lawyerId` - Yuristning sharhları va reytingi
- `DELETE /api/reviews/:id` - Sharh o'chirish

### Chat
- `POST /api/chat/messages` - Xabar yuborish
- `GET /api/chat/messages/:orderId` - Suhbat xabarlar
- `GET /api/chat/conversations` - Foydalanuvchining barcha suhbatlari

### Payments
- `POST /api/payments/create-payment` - To'lov yaratish
- `GET /api/payments/order/:orderId` - Buyurtma to'lovi
- `PATCH /api/payments/:id/confirm` - To'lovni tasdiqlash

### Admin
- `GET /api/admin/statistics` - Umumiy statistika
- `GET /api/admin/logs` - Admin loglar
- `GET /api/admin/user-stats` - Foydalanuvchi statistikasi

### Health Check
- `GET /api/health` - Server holatini tekshirish

## Socket.IO Events

### Emit (Yuborish)
- `join-room` - Suhbat xonasiga ulash
- `send-message` - Xabar yuborish
- `typing` - Yozish holatini bildirish
- `stop-typing` - Yozishni tugatish

### Listen (Eshitish)
- `user-joined` - Foydalanuvchi ulandi
- `receive-message` - Xabar qabul qilish
- `user-typing` - Foydalanuvchi yozmoqda
- `user-stop-typing` - Foydalanuvchi yozishni tugatdi
- `user-disconnected` - Foydalanuvchi chiqdi

## Struktura

```
src/
├── models/           # Database models
│   ├── user.ts
│   ├── service.ts
│   ├── order.ts
│   ├── review.ts
│   ├── chat.ts
│   ├── payment.ts
│   └── admin.ts
├── routes/          # API routes
│   ├── auth.ts
│   ├── users.ts
│   ├── services.ts
│   ├── orders.ts
│   ├── reviews.ts
│   ├── chat.ts
│   ├── payments.ts
│   ├── profile.ts
│   └── admin.ts
├── middleware/      # Express middleware
│   ├── auth.ts
│   └── validation.ts
└── index.ts         # Main server file
```

## Testing

API ni test qilish uchun:

```bash
curl http://localhost:5000/api/health
```
