# Quick Setup Guide

## Step 1: Install Dependencies

```bash
# Install root dependencies
npm install

# Install backend dependencies
cd backend && npm install

# Install frontend dependencies
cd ../frontend && npm install
```

## Step 2: Configure Environment Variables

### Backend Environment

Create `backend/.env` file:

```env
DATABASE_URL="postgresql://user:password@host:5432/database?sslmode=require"
JWT_SECRET="your-super-secret-jwt-key-change-this-in-production"
JWT_EXPIRES_IN="7d"
PORT=3001
NODE_ENV=development
FRONTEND_URL="http://localhost:5173"
```

**Important**: Replace `DATABASE_URL` with your Neon DB connection string.

### Frontend Environment

Create `frontend/.env` file:

```env
VITE_API_URL=http://localhost:3001/api
```

## Step 3: Set Up Database

```bash
cd backend
npx prisma generate
npx prisma migrate dev --name init
```

## Step 4: Run the Application

### Option 1: Run Both Servers Together

From the root directory:
```bash
npm run dev
```

### Option 2: Run Separately

**Terminal 1 - Backend:**
```bash
cd backend
npm run dev
```

**Terminal 2 - Frontend:**
```bash
cd frontend
npm run dev
```

## Step 5: Access the Application

- Frontend: http://localhost:5173
- Backend API: http://localhost:3001

## Next Steps

1. Sign up for a new account
2. Import your M-Pesa SMS file (TXT or CSV format)
3. View your financial dashboard with charts and insights

## Troubleshooting

### Database Connection Issues
- Verify your Neon DB connection string is correct
- Ensure SSL mode is enabled (`?sslmode=require`)

### Port Already in Use
- Change the `PORT` in `backend/.env` if 3001 is taken
- Update `FRONTEND_URL` accordingly

### CORS Errors
- Ensure `FRONTEND_URL` in backend `.env` matches your frontend URL

