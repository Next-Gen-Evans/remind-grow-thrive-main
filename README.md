# 🌱 Remind Grow Thrive

**Remind Grow Thrive** is a modern productivity and personal development web app designed to help millions of people stay consistent, track daily habits, and thrive through reminders, challenges, and personal growth tools.  
Built with **Vite + React (TypeScript)**, styled using **TailwindCSS + Shadcn/UI**, and powered by **Lovable’s built-in backend and database**.

---

## 🚀 Overview

Remind Grow Thrive is not just a productivity app — it’s a **daily growth companion**.  
It helps users:
- Set daily goals, habits, and challenges.  
- Get smart reminders and motivation.  
- Track progress visually and grow over time.  
- Access AI-powered suggestions for personal improvement.  

The app is designed to be **simple, accessible, and scalable**, solving the real problem of daily inconsistency that affects people globally.

---

## ✨ Features

### 🧠 Core Features
- **Daily Reminders:** Smart notifications to keep you on track.
- **Habit Tracking:** Visual progress tracking for consistency.
- **AI Suggestions:** Personalized daily growth tips.
- **Goal Planner:** Create, organize, and complete personal goals.

### 💸 Plans & Pricing
The app offers **three subscription tiers**:

| Plan | Price | Description |
|------|--------|-------------|
| **Free** | $0 | Basic habit tracking, limited reminders, and AI tips (3/day). |
| **Growth** | $6.99/month | Unlimited reminders, analytics dashboard, and cloud sync. |
| **Thrive** | $12/month | Includes Growth features + advanced AI coaching, premium challenges, and custom insights. |

### 💳 Payment Methods
- M-Pesa (STK Push)
- PayPal
- Crypto (USDT, BTC, or ETH)

All payments are securely processed via Lovable’s integrated backend system.

---

## 🛠️ Tech Stack

| Category | Technology |
|-----------|-------------|
| **Frontend** | Vite + React + TypeScript |
| **Styling** | TailwindCSS + Shadcn/UI Components |
| **Icons** | Lucide-React |
| **Forms** | React Hook Form + Zod Validation |
| **Routing** | React Router DOM |
| **Database** | Lovable’s built-in Cloud Database |
| **Backend** | Lovable App Backend (Node-based) |
| **Payments** | Lovable Payment API + M-Pesa + Crypto + PayPal |
| **Auth** | Lovable Auth (Email/Password) |
| **State Management** | TanStack React Query |
| **Charts** | Recharts (for user progress analytics) |

---

## 🧩 Project Structure

```plaintext
remind-grow-thrive/
├── public/                 # Static assets
├── src/
│   ├── components/         # Reusable UI components (Shadcn UI)
│   ├── pages/              # Main app pages (Login, Dashboard, etc.)
│   ├── hooks/              # Custom React hooks
│   ├── context/            # Auth and theme context
│   ├── lib/                # Utility functions (cn, helpers)
│   ├── routes/             # App routing setup
│   ├── styles/             # Tailwind global styles
│   ├── App.tsx             # Main entry file
│   └── main.tsx            # App bootstrap
├── .eslintrc.js            # ESLint configuration
├── tailwind.config.ts      # Tailwind config
├── tsconfig.json           # TypeScript config
├── package.json            # Dependencies and scripts
└── README.md               # Documentation
