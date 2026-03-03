# CreditLens

### AI-Powered Credit Assessment for India's Gig Economy

> **The Problem:** 300M+ gig workers in India lack traditional employment documents (salary slips, IT returns) needed for credit access. Banks reject them. CreditLens changes that.

> **The Solution:** Analyze UPI transaction history using a proprietary 5-factor algorithm to generate a Credit Score (300-850) and unlock instant, personalized loan offers — no paperwork required.

---

## Why This Matters

| Traditional Banking | CreditLens |
|---|---|
| Requires salary slips & IT returns | Uses UPI transaction history |
| 7-14 day approval process | Instant score + same-day offers |
| Rejects gig workers outright | Built specifically for gig economy |
| Paper-heavy KYC process | Digital-first verification |
| One-size-fits-all rates | Score-based personalized rates |

---

## Key Highlights

- **Full-Stack Application** — React 18 frontend + Express.js backend, single deployable unit
- **AI Credit Score Engine** — Proprietary 5-factor weighted algorithm (300-850 range) modeled after CIBIL
- **Real-Time Analytics** — Interactive charts for income trends, spending breakdown, score history
- **EMI Calculator** — Live loan comparison with adjustable parameters
- **Dual Authentication** — Password + OTP-based login with JWT session management
- **Glassmorphism UI** — Premium dark/light theme with animated particles and liquid backgrounds
- **Mobile Responsive** — Fully responsive across desktop, tablet, and mobile breakpoints
- **Production Ready** — Deployed on Render with Railway support, zero-config deployment

---

## Tech Stack

| Layer | Technology | Purpose |
|-------|-----------|---------|
| **Frontend** | React 18, Vite 5, React Router 6 | SPA with hot module replacement |
| **Charts** | Recharts | Area, line, pie, bar chart visualizations |
| **Icons** | Lucide React | 50+ icons across the application |
| **Backend** | Node.js, Express 4.18 | RESTful API with 18 endpoints |
| **Auth** | JWT + bcryptjs | Secure token-based authentication |
| **Storage** | JSON file-based | Zero-dependency data persistence |
| **OTP** | Custom service (Twilio-ready) | Phone verification with mock mode |

---

## Features

### Credit Score Engine (Core Innovation)

The scoring algorithm analyzes UPI transaction patterns across 5 weighted dimensions:

```
Score Range: 300 ────────────────────────────── 850

  Income Consistency  [██████████████████████████████] 30%
  Expense Ratio       [█████████████████████████     ] 25%
  Transaction Volume  [████████████████████          ] 20%
  Payment History     [███████████████               ] 15%
  Account Age         [██████████                    ] 10%
```

| Rating | Score | Loan Access |
|--------|-------|------------|
| Excellent | 750+ | Premium loans up to 5L at 10.5% |
| Good | 700-749 | Flexi loans up to 2L at 13% |
| Fair | 650-699 | Emergency loans up to 50K at 16% |
| Poor | 550-649 | Starter loans up to 25K at 20% |
| Very Poor | <550 | Score improvement tips only |

### Authentication & Security
- Dual login — password or OTP-based verification
- 3-step signup — phone number, OTP verification, account details
- Protected routes with automatic redirects
- JWT tokens with 7-day expiry + bcrypt password hashing
- Password change with current password verification

### Dashboard & Analytics
- Animated credit score display with circular progress ring
- Income vs Expenses area chart with trend analysis
- Spending breakdown by category (pie chart)
- Score history over 6 months (line chart)
- Weekly spending patterns (bar chart)
- Budget vs actual tracking per category
- Top merchants ranked by volume
- AI-powered financial health insights

### Loan Management
- 4 dynamic loan tiers based on credit score
- Interactive EMI calculator with 3 adjustable sliders
- Side-by-side comparison of up to 3 loan offers
- Application tracking with status updates
- Payment history and prepayment options

### Transaction Management
- Paginated history with search and type filters
- Summary stats (total income, expenses, net savings)
- CSV export of filtered transactions
- Demo data generator — 6 months of realistic gig worker transactions

### Additional Features
- **Profile** — avatar upload, editable fields, KYC document status
- **Settings** — notification toggles, 2FA, biometric, language (5 languages), theme
- **Support** — LensBot AI chatbot, FAQ section, contact information
- **Upload** — drag-and-drop UPI statement upload with processing animation

---

## Architecture

```
┌─────────────────────────────────────────────────────┐
│                    Client (React)                    │
│  ┌──────────┐  ┌──────────┐  ┌───────────────────┐  │
│  │ AuthCtx  │  │ ThemeCtx │  │   React Router    │  │
│  └────┬─────┘  └──────────┘  └───────────────────┘  │
│       │                                              │
│  ┌────▼──────────────────────────────────────────┐   │
│  │              api.js (HTTP Client)             │   │
│  │         JWT Bearer Token on all requests      │   │
│  └────┬──────────────────────────────────────────┘   │
└───────┼──────────────────────────────────────────────┘
        │ HTTP
┌───────▼──────────────────────────────────────────────┐
│                  Server (Express)                     │
│  ┌────────────────────────────────────────────────┐   │
│  │              Auth Middleware (JWT)              │   │
│  └────────────────────────────────────────────────┘   │
│                                                       │
│  ┌──────┐ ┌──────┐ ┌──────────┐ ┌─────┐ ┌─────┐     │
│  │ Auth │ │ User │ │   Txns   │ │Score│ │Loans│     │
│  └──┬───┘ └──┬───┘ └────┬─────┘ └──┬──┘ └──┬──┘     │
│     │        │          │          │       │         │
│  ┌──▼────────▼──────────▼──────────▼───────▼──┐      │
│  │           Services Layer                   │      │
│  │  scoring.js │ storage.js │ otp.js          │      │
│  └────────────────────┬───────────────────────┘      │
│                       │                               │
│  ┌────────────────────▼───────────────────────┐      │
│  │         JSON File Storage (server/data/)    │      │
│  │   users.json │ transactions.json │ loans   │      │
│  └────────────────────────────────────────────┘      │
└───────────────────────────────────────────────────────┘
```

---

## Quick Start

```bash
# Clone the repository
git clone https://github.com/anjali04853/CreditLens.git
cd CreditLens

# Install all dependencies (frontend + backend)
npm install

# Start backend server (port 5001)
npm start

# In a new terminal — start frontend dev server (port 5173)
npm run dev
```

Open `http://localhost:5173` in your browser.

**Demo Mode:** Register with any phone number. OTP is mocked — any 6 digits work. Click "Load Demo Data" on the dashboard to populate charts.

---

## API Reference

### Auth — `/api/auth`
| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/send-otp` | Send OTP to phone number |
| POST | `/verify-otp` | Verify 6-digit OTP |
| POST | `/signup` | Register new user |
| POST | `/login` | Login with password |
| POST | `/login-otp` | Login after OTP verification |

### User — `/api/user`
| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/profile` | Get user profile |
| PUT | `/profile` | Update profile fields |
| PUT | `/change-password` | Change password |
| GET/PUT | `/settings` | Get/update app settings |

### Transactions — `/api/transactions`
| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/` | List transactions (filterable, paginated) |
| POST | `/upload` | Upload transaction array |
| POST | `/demo` | Generate 6 months demo data |

### Score — `/api/score`
| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/` | Calculate credit score with breakdown |
| GET | `/history` | 6-month score history |
| GET | `/tips` | Personalized improvement tips |

### Loans — `/api/loans`
| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/offers` | Loan offers based on score |
| POST | `/apply` | Submit loan application |
| GET | `/` | User's loan applications |

---

## Deployment

### Render (Recommended — Free Tier)
1. Push to GitHub
2. Go to [render.com](https://render.com) → **New → Web Service**
3. Connect GitHub → select this repo
4. Render auto-detects settings from `render.yaml`
5. `JWT_SECRET` is auto-generated — no manual setup
6. Select **Free** plan → **Create Web Service**

### Railway
1. Push to GitHub
2. Go to [railway.app](https://railway.app) → **New Project → Deploy from GitHub**
3. Set `JWT_SECRET` environment variable
4. Railway reads `railway.json` automatically

Both platforms: single service serves API + frontend on one port.

---

## Project Structure

```
Trust-score/
├── src/                          # React frontend
│   ├── pages/                    # 12 page components
│   │   ├── Landing.jsx           # Marketing page with animations
│   │   ├── Dashboard.jsx         # Score display + charts + tips
│   │   ├── Insights.jsx          # Financial analytics suite
│   │   ├── Loans.jsx             # Offers + EMI calculator + comparison
│   │   ├── Transactions.jsx      # History + filters + CSV export
│   │   └── ...                   # Login, Signup, Profile, Settings, Support, Upload, 404
│   ├── components/               # Navbar, DashboardLayout
│   ├── context/                  # AuthContext, ThemeContext
│   └── services/api.js           # HTTP client with JWT headers
├── server/                       # Express backend
│   ├── routes/                   # 5 route modules (18 endpoints)
│   ├── services/
│   │   ├── scoring.js            # Trust score algorithm
│   │   ├── storage.js            # JSON file persistence
│   │   └── otp.js                # OTP generation/verification
│   ├── middleware/auth.js        # JWT verification
│   └── index.js                  # Server entry point
├── render.yaml                   # Render deployment config
├── railway.json                  # Railway deployment config
└── package.json                  # Unified dependencies
```

---

## Design System

| Element | Specification |
|---------|--------------|
| **Theme** | Dark (default) + Light mode |
| **Colors** | Purple `#7c4dbd` + Gold `#fbbf24` |
| **UI Style** | Glassmorphism — frosted glass, gradient borders |
| **Effects** | Liquid blobs, floating particles, smooth transitions |
| **Typography** | System font stack, monospace for numbers |
| **Responsive** | Desktop (1024px+), Tablet (768px), Mobile (<768px) |

---

## Scripts

```bash
npm install          # Install all dependencies
npm run dev          # Frontend dev server (port 5173, HMR)
npm start            # Backend server (port 5001, serves API + built frontend)
npm run build        # Production build to dist/
npm run dev:server   # Backend with auto-reload
```

---

## Environment Variables

| Variable | Default | Description |
|----------|---------|-------------|
| `PORT` | 5001 | Server port (auto-set by hosting platforms) |
| `JWT_SECRET` | — | JWT signing key (required in production) |
| `JWT_EXPIRES_IN` | 7d | Token expiry duration |
| `NODE_ENV` | development | Environment mode |

---

Built by **Anjali Verma**
