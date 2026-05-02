# BizLaunch — Local Business Growth Platform

A full-stack MVP that lets local businesses (clinics, salons, shops) create a free landing page, collect leads, and manage customer inquiries.

---

## 🚀 Quick Start

### 1. Clone & install dependencies

```bash
# Backend
cd backend
npm install

# Frontend
cd ../frontend
npm install
```

### 2. Configure environment variables

**Backend** — copy `.env.example` → `.env`:
```
PORT=5000
MONGODB_URI=mongodb://localhost:27017/localbiz
JWT_SECRET=your_super_secret_jwt_key_change_this
FRONTEND_URL=http://localhost:5173
```

**Frontend** — copy `.env.example` → `.env`:
```
VITE_API_URL=http://localhost:5000/api
VITE_APP_URL=http://localhost:5173
```

### 3. Start MongoDB
```bash
# If using local MongoDB
mongod

# Or use MongoDB Atlas (free tier) — update MONGODB_URI in .env
```

### 4. Run the app

```bash
# Terminal 1 — Backend
cd backend
npm run dev

# Terminal 2 — Frontend
cd frontend
npm run dev
```

Open **http://localhost:5173**

---

## 📁 Project Structure

```
local-biz-platform/
├── backend/
│   ├── models/
│   │   ├── User.js          # User accounts
│   │   ├── Business.js      # Business profiles
│   │   └── Lead.js          # Customer inquiries
│   ├── routes/
│   │   ├── auth.js          # Login / Register
│   │   ├── business.js      # CRUD for business profile
│   │   ├── leads.js         # Lead management
│   │   └── public.js        # Public page + lead form
│   ├── middleware/
│   │   └── auth.js          # JWT middleware
│   └── server.js            # Express entry point
│
└── frontend/
    └── src/
        ├── pages/
        │   ├── Landing.jsx       # Marketing homepage
        │   ├── Login.jsx         # Auth
        │   ├── Register.jsx      # Auth
        │   ├── Dashboard.jsx     # Stats + recent leads
        │   ├── BusinessSetup.jsx # Create business page
        │   ├── BusinessEdit.jsx  # Edit business page
        │   ├── LeadsPage.jsx     # Manage all leads
        │   └── PublicPage.jsx    # Customer-facing page
        ├── components/
        │   └── Layout.jsx        # Sidebar navigation
        ├── context/
        │   └── AuthContext.jsx   # Auth state (JWT)
        └── utils/
            └── api.js            # Axios instance
```

---

## 🌐 API Endpoints

### Auth
| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/api/auth/register` | Create account |
| POST | `/api/auth/login` | Get JWT token |

### Business (requires auth)
| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/business/me` | Get my business |
| POST | `/api/business` | Create business |
| PUT | `/api/business/me` | Update business |
| GET | `/api/business/stats` | Lead stats |

### Leads (requires auth)
| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/leads` | Get all leads |
| PATCH | `/api/leads/:id` | Update lead status |
| DELETE | `/api/leads/:id` | Delete lead |

### Public (no auth)
| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/public/:slug` | Get business public info |
| POST | `/api/public/:slug/leads` | Submit inquiry |

---

## 🚀 Deployment

### Frontend → Vercel
```bash
cd frontend
npm run build
# Push to GitHub → Import in Vercel → Set VITE_API_URL to your backend URL
```

### Backend → Render
1. Push to GitHub
2. Create a new **Web Service** on Render
3. Set build command: `npm install`
4. Set start command: `node server.js`
5. Add environment variables (MongoDB Atlas URI, JWT_SECRET, FRONTEND_URL)

### MongoDB → Atlas (free tier)
1. Create cluster at mongodb.com/cloud/atlas
2. Whitelist `0.0.0.0/0` for Render
3. Copy connection string to `MONGODB_URI`

---

## 💡 Next Features to Build

- [ ] Image/logo upload (Cloudinary)
- [ ] Email notifications on new lead (Nodemailer / Resend)
- [ ] WhatsApp click-to-chat deep link
- [ ] Google Maps embed
- [ ] Appointment booking (date picker)
- [ ] Analytics (page views)
- [ ] Custom domain support
- [ ] Multiple businesses per account
- [ ] Export leads to CSV

---

## 🧑‍💻 Tech Stack

| Layer | Tech |
|-------|------|
| Frontend | React 18 + Vite |
| Routing | React Router v6 |
| HTTP | Axios |
| Toasts | react-hot-toast |
| Backend | Node.js + Express |
| Database | MongoDB + Mongoose |
| Auth | JWT (jsonwebtoken) |
| Passwords | bcryptjs |
| Slugs | nanoid |
| Deploy FE | Vercel |
| Deploy BE | Render |
