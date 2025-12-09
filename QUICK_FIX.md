# Quick Fix for 500 Error

The 500 error is happening because the backend needs a `.env` file with database configuration.

## Quick Setup Steps:

1. **Create the `.env` file in the `backend` directory:**

```bash
cd backend
./setup-env.sh
```

Or manually create `backend/.env` with:

```env
DATABASE_URL="postgresql://user:password@host:5432/database?sslmode=require"
JWT_SECRET="your-secret-key-here"
JWT_EXPIRES_IN="7d"
PORT=3001
NODE_ENV=development
FRONTEND_URL="http://localhost:5173"
```

2. **Update DATABASE_URL** with your actual Neon DB connection string

3. **Run database migrations:**

```bash
cd backend
npx prisma migrate dev --name init
```

4. **Restart the backend server**

The server will now show better error messages if something is missing.

## For Development (SQLite - No setup needed):

If you want to test without setting up Neon DB, you can temporarily use SQLite:

1. Update `backend/prisma/schema.prisma`:
   - Change `provider = "postgresql"` to `provider = "sqlite"`
   - Change `url = env("DATABASE_URL")` to `url = "file:./dev.db"`

2. Run migrations:
```bash
cd backend
npx prisma migrate dev --name init
```

3. Restart the server

