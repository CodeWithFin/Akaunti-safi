# Akaunti Safi - M-Pesa Finance Tracker

A secure, high-performance full-stack personal finance tracker that provides clarity and clean visualization of M-Pesa spending and income, leveraging an SMS parsing mechanism.

## 🚀 Features

- **Secure Authentication**: JWT-based sign-up and sign-in
- **SMS Parsing**: Automatically parse M-Pesa SMS messages from TXT/CSV files
- **Smart Categorization**: Automatic transaction categorization based on keywords
- **Interactive Dashboard**: 
  - KPI cards showing Total Income, Total Spending, and Net Flow
  - Spending breakdown pie chart
  - Historical trend line chart (12 months)
- **Transaction Management**: Filterable and sortable transaction table
- **Beautiful UI**: Modern dark theme with glass morphism effects

## 🛠️ Tech Stack

- **Frontend**: React + Vite + TypeScript + Tailwind CSS
- **Backend**: Express.js + TypeScript
- **Database**: Neon DB (Serverless PostgreSQL)
- **ORM**: Prisma
- **Charts**: Recharts

## 📦 Installation

### Prerequisites

- Node.js 18+ and npm
- Neon DB account (or any PostgreSQL database)

### Setup

1. **Clone and install dependencies:**

```bash
npm install
cd backend && npm install
cd ../frontend && npm install
```

2. **Set up environment variables:**

**Backend** (`backend/.env`):
```env
DATABASE_URL="postgresql://user:password@host:5432/database?sslmode=require"
JWT_SECRET="your-super-secret-jwt-key-change-this-in-production"
JWT_EXPIRES_IN="7d"
PORT=3001
NODE_ENV=development
FRONTEND_URL="http://localhost:5173"
```

**Frontend** (`frontend/.env`):
```env
VITE_API_URL=http://localhost:3001/api
```

3. **Set up the database:**

```bash
cd backend
npx prisma generate
npx prisma migrate dev --name init
```

4. **Run the development servers:**

From the root directory:
```bash
npm run dev
```

Or run separately:
```bash
# Terminal 1 - Backend
cd backend && npm run dev

# Terminal 2 - Frontend
cd frontend && npm run dev
```

## 📱 Usage

1. **Sign Up**: Create a new account
2. **Import Transactions**: Upload a TXT/CSV file containing M-Pesa SMS messages
3. **View Dashboard**: See your financial overview with charts and KPIs
4. **Manage Transactions**: Filter, sort, and categorize your transactions

## 📝 M-Pesa SMS Format

The parser supports various M-Pesa SMS formats. Example:

```
RM0.00 Confirmed. You have received Ksh100.00 from JOHN DOE 254712345678 on 1/1/2024 at 10:30 AM. New M-PESA balance is Ksh500.00. Transaction cost, Ksh0.00. Transaction ID: ABC123XYZ
```

Or simplified format:
```
You received Ksh1,000.00 from JOHN DOE on 01/01/2024. Transaction ID: ABC123XYZ
```

## 🏗️ Project Structure

```
akaunti-safi/
├── backend/
│   ├── prisma/
│   │   └── schema.prisma
│   └── src/
│       ├── routes/       # API routes
│       ├── services/     # Business logic (SMS parser, categorizer)
│       ├── middleware/   # Auth middleware
│       └── utils/        # Utilities
├── frontend/
│   └── src/
│       ├── components/   # React components
│       ├── pages/        # Page components
│       ├── context/      # React context (Auth)
│       └── utils/        # Utilities
└── package.json
```

## 🔒 Security

- Passwords are hashed using bcrypt
- JWT tokens for authentication
- Protected API routes with authentication middleware
- CORS configured for frontend origin

## 📄 License

MIT

# Akaunti-safi
