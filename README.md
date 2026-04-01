# 💰 Personal Finance Tracker

A production-ready full-stack Personal Finance Tracker built with **Spring Boot 3.x** and **React + Vite**. Track your income and expenses in **₹ Indian Rupees** with a beautiful dark-themed dashboard.

## ✨ Features

- 🔐 **JWT Authentication** — Secure login/register with HttpOnly cookies
- 📊 **Dashboard** — Summary cards for Total Balance, Monthly Income & Expenses
- 💳 **Transactions** — Full CRUD with search, filter by category/type, pagination
- 🥧 **Analytics** — Pie chart showing spending by category (Recharts)
- 🌙 **Dark Theme** — Modern glassmorphism UI with micro-animations
- 📱 **Responsive** — Works on desktop and mobile
- 📄 **Swagger API Docs** — Auto-generated at `/swagger-ui.html`

## 🛠️ Tech Stack

| Layer | Technology |
|-------|-----------|
| Backend | Java 17, Spring Boot 3.2, Spring Security, Spring Data JPA |
| Database | MySQL 8.x |
| Frontend | React 18, Vite, Tailwind CSS, Recharts, Lucide Icons |
| Auth | JWT (jjwt) stored in HttpOnly cookies |

## 🚀 One-Click Start

### Prerequisites
- **Java 17+** installed
- **Maven 3.9+** installed
- **Node.js 18+** and **npm** installed
- **MySQL 8.x** running locally

### Step 1: Setup Database

Make sure MySQL is running. The app will auto-create the `finance_tracker` database on first startup.

### Step 2: Configure Environment

Edit `backend/.env` with your MySQL credentials:

```env
DB_HOST=localhost
DB_PORT=3306
DB_NAME=finance_tracker
DB_USERNAME=finance_user
DB_PASSWORD=StrongPassword123
JWT_SECRET=f4a8b2c1d9e7f3a6b5c0d2e8f1a4b7c9d3e6f0a2b5c8d1e4f7a0b3c6d9e2f5
JWT_EXPIRATION=86400000
```

### Step 3: Start Backend (Terminal 1)

```bash
cd backend
mvn spring-boot:run
```

Backend starts at **http://localhost:8082**
Swagger UI at **http://localhost:8082/swagger-ui.html**

### Step 4: Start Frontend (Terminal 2)

```bash
cd frontend
npm install   # first time only
npm run dev
```

Frontend starts at **http://localhost:5173**

### Step 5: Use the App

1. Open **http://localhost:5173** in your browser
2. Click **"Create one"** to register a new account
3. Login with your credentials
4. Start adding transactions!

## 📁 Project Structure

```
Finace/
├── backend/                    # Spring Boot API
│   ├── .env                    # Database & JWT config
│   ├── pom.xml                 # Maven dependencies
│   └── src/main/java/com/finance/
│       ├── config/             # Security, CORS, Swagger, DataSeeder
│       ├── controller/         # REST endpoints
│       ├── dto/                # Request/Response objects
│       ├── entity/             # JPA entities
│       ├── exception/          # Global error handling
│       ├── repository/         # Data access layer
│       ├── security/           # JWT filter & service
│       └── service/            # Business logic
│
├── frontend/                   # React + Vite
│   ├── .env                    # API URL config
│   └── src/
│       ├── api/                # Axios instance
│       ├── components/         # UI components
│       ├── context/            # Auth state management
│       ├── pages/              # Login, Register, Dashboard
│       └── styles/             # Tailwind CSS
│
└── README.md
```

## 🔌 API Endpoints

| Method | Path | Description |
|--------|------|-------------|
| POST | `/api/auth/register` | Register new user |
| POST | `/api/auth/login` | Login (sets JWT cookie) |
| POST | `/api/auth/logout` | Logout (clears cookie) |
| GET | `/api/auth/me` | Get current user |
| GET | `/api/transactions` | List transactions (paginated) |
| POST | `/api/transactions` | Create transaction |
| PUT | `/api/transactions/{id}` | Update transaction |
| DELETE | `/api/transactions/{id}` | Delete transaction |
| GET | `/api/dashboard/summary` | Dashboard summary |
| GET | `/api/dashboard/spending-by-category` | Pie chart data |
| GET | `/api/categories` | List categories |

## 💱 Currency

All amounts are displayed in **₹ Indian Rupees** with `en-IN` locale formatting.

## 📝 License

This project is for personal/educational use.
