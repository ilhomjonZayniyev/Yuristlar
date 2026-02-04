# 🏛️ Yuristlar uchun Marketplace

O'zbekistonda yuristlar va mijozlarni bog'lovchi onlayn platforma.

## 🚀 Tezkor Ishga Tushirish

### Zarur asboblar
- Node.js 18+
- PostgreSQL 12+
- Python 3.7+ (frontend server uchun)

### 1️⃣ Backend ishga tushuruш
```bash
cd backend
npm install
npm run dev
```

**Backend:** http://localhost:5000
**Health Check:** http://localhost:5000/api/health

### 2️⃣ Frontend ishga tushuruш
```bash
cd frontend
python3 -m http.server 3000
```

**Frontend:** http://localhost:3000

### 3️⃣ Database o'rnatish
```bash
# PostgreSQL ni o'rnatish va start qilish
# Keyin:
psql -U postgres -f database/schema.sql
```

## 📁 Loyiha Tuzilmasi

```
marketplace/
├── .vscode/              # VS Code konfiguratsiya
│   ├── settings.json     # Editor sozlamalari
│   ├── launch.json       # Debug konfiguratsiyasi
│   ├── tasks.json        # Build va run tasks
│   └── extensions.json   # Tavsiya qilingan extensions
├── backend/              # Node.js + Express + TypeScript
│   ├── src/
│   │   ├── models/       # Database models
│   │   ├── routes/       # API endpoints
│   │   ├── middleware/   # Express middleware
│   │   └── index.ts      # Main server
│   ├── package.json
│   ├── tsconfig.json
│   ├── .env              # Environment variables
│   └── .env.example      # Example .env
├── frontend/             # React CDN + HTML
│   └── index.html        # Main HTML file
├── database/             # PostgreSQL schema
│   └── schema.sql
├── .gitignore            # Git ignore rules
└── README.md             # This file
```

## 📊 Database Schema

### Users (Foydalanuvchilar)
- id, email, password, full_name, phone, role, bio, avatar_url

### Services (Xizmatlar)
- id, lawyer_id, title, description, price, category, duration_hours

### Orders (Buyurtmalar)
- id, client_id, service_id, lawyer_id, status, total_price, created_at

### Reviews (Sharhlar)
- id, lawyer_id, client_id, order_id, rating, comment

### Messages (Xabarlar)
- id, sender_id, recipient_id, message, order_id, created_at

### Payments (To'lovlar)
- id, order_id, amount, status, payment_method, transaction_id

## 🔌 API Endpoints

### Authentication
```
POST   /api/auth/register      # Ro'yxatdan o'tish
POST   /api/auth/login         # Kirish
```

### Users
```
GET    /api/users/profile      # Profil ma'lumotlari
PUT    /api/users/profile      # Profilni yangilash
GET    /api/users/lawyers      # Barcha yuristlar
GET    /api/users/:id          # Foydalanuvchi detallari
```

### Services
```
GET    /api/services           # Barcha xizmatlar
GET    /api/services/:id       # Bir xizmat
GET    /api/services/search    # Qidiruv va filtrlash
POST   /api/services           # Yangi xizmat (yurist)
PUT    /api/services/:id       # Xizmatni yangilash
DELETE /api/services/:id       # Xizmatni o'chirish
```

### Orders
```
POST   /api/orders             # Buyurtma yaratish
GET    /api/orders/my-orders   # Mening buyurtmalarim
GET    /api/orders/:id         # Buyurtma detallari
PATCH  /api/orders/:id/accept  # Buyurtmani qabul qilish
PATCH  /api/orders/:id/complete # Buyurtmani tugallash
PATCH  /api/orders/:id/cancel  # Buyurtmani bekor qilish
```

### Reviews
```
POST   /api/reviews            # Sharh qo'shish
GET    /api/reviews/lawyer/:id # Yuristning sharhları
DELETE /api/reviews/:id        # Sharh o'chirish
```

### Chat
```
POST   /api/chat/messages      # Xabar yuborish
GET    /api/chat/messages/:id  # Suhbat xabarlar
GET    /api/chat/conversations # Foydalanuvchi suhbatlari
```

### Payments
```
POST   /api/payments/create-payment  # To'lov yaratish
GET    /api/payments/order/:id       # Buyurtma to'lovi
PATCH  /api/payments/:id/confirm     # To'lovni tasdiqlash
```

### Admin
```
GET    /api/admin/statistics   # Umumiy statistika
GET    /api/admin/logs         # Admin loglar
GET    /api/admin/user-stats   # Foydalanuvchi statistikasi
```

### AI (Gemini)
```
POST   /api/ai/ask              # Yuridik savollarga javob
POST   /api/ai/analyze          # Hujjat tahlili
POST   /api/ai/contract-suggestion # Kontrak taklifi
POST   /api/ai/chat             # AI chat suhbati
```

## 🤖 Gemini AI Features

- **Legal Questions**: Yuridik savollarga AI javoblar
- **Document Analysis**: Hujjatlarni tahlil qilish
- **Contract Suggestions**: Kontrak shablonlari va takliflar
- **AI Chat**: Real-time suhbat

API Key setup:
1. [Google AI Studio](https://aistudio.google.com/apikey) dan API key oling
2. `.env` faylida set qiling: `GEMINI_API_KEY=your-key`

## 🔒 Authentication

JWT (JSON Web Token) bilan himoya qilingan:
- Token: `Authorization: Bearer <token>`
- Expiry: 7 days
- Secret: `.env` faylida `JWT_SECRET`

## 🎯 Texnologik Stack

### Frontend
- HTML5
- React 18 (CDN)
- CSS3
- Fetch API / Axios

### Backend
- Node.js 18+
- Express.js 4
- TypeScript 5
- Socket.IO (real-time chat)
- bcryptjs (password hashing)
- jsonwebtoken (JWT)

### Database
- PostgreSQL 12+
- SQL queries

### Tools
- VS Code
- Git
- npm/yarn

## 🛠️ VS Code Tasks

Terminal orqali yoki VS Code Command Palette'dan:

```
Ctrl+Shift+B   # Build task
Ctrl+Shift+D   # Debug
Ctrl+K Ctrl+T  # Task selector
```

### Available Tasks:
1. Backend: npm install
2. Backend: npm run dev
3. Backend: npm run build
4. Frontend: http-server
5. Database: show schema

## 📝 Environment Variables

`.env` faylini yarating:

```env
PORT=5000
DATABASE_URL=postgresql://user:password@localhost:5432/marketplace
JWT_SECRET=your-super-secret-key-change-in-production
NODE_ENV=development
```

## 🐛 Debug Mode

### Backend Debug (VS Code)
1. `F5` yoki Debug panel orqali "Backend (ts-node)" ni tanlang
2. Breakpoints qo'ying
3. Debug console da output ko'ring

### Browser Debug
- Chrome/Firefox Developer Tools
- Network tab: API calls
- Console: JavaScript errors

## 📦 Dependencies

### Backend
```json
{
  "dependencies": {
    "express": "^4.18.2",
    "pg": "^8.8.0",
    "jsonwebtoken": "^9.0.0",
    "bcryptjs": "^2.4.3",
    "socket.io": "^4.5.4",
    "dotenv": "^16.0.3",
    "cors": "^2.8.5"
  },
  "devDependencies": {
    "@types/express": "^4.17.17",
    "@types/node": "^20.3.1",
    "@types/jsonwebtoken": "^9.0.2",
    "@types/bcryptjs": "^2.4.2",
    "typescript": "^5.1.3",
    "ts-node": "^10.9.1"
  }
}
```

## 🚀 Production Deploy

### Backend
```bash
npm run build
npm start
```

### Frontend
```bash
# Static hosting (Vercel, Netlify, GitHub Pages)
# index.html ni upload qiling
```

### Database
```bash
pg_dump -U postgres marketplace > backup.sql
# Restore:
psql -U postgres < backup.sql
```

## 📚 Documentation

- **Backend API:** Swagger docs yoki REST Client bilan test qiling
- **Database:** `database/schema.sql` da schema
- **Types:** TypeScript interfaces `src/models/` da

## 🤝 Contributing

1. Fork loyihani
2. Feature branch yarating: `git checkout -b feature/amazing-feature`
3. Changes commit qiling: `git commit -m 'Add amazing feature'`
4. Push qiling: `git push origin feature/amazing-feature`
5. Pull Request oching

## 📄 License

MIT License - ishlat va o'zgartirib ber!

## 📞 Support

- **Issues:** GitHub Issues
- **Email:** support@marketplace.uz
- **Docs:** `backend/README.md`

---

**Status:** ✅ READY FOR DEVELOPMENT

**Last Updated:** 2026-01-28

