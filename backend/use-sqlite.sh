#!/bin/bash

# Switch to SQLite for development (no database setup needed)

echo "Switching to SQLite for development..."

# Backup current schema
if [ -f "prisma/schema.prisma" ]; then
  cp prisma/schema.prisma prisma/schema.postgres.prisma.bak
  echo "Backed up PostgreSQL schema to schema.postgres.prisma.bak"
fi

# Copy SQLite schema
cp prisma/schema.sqlite.prisma prisma/schema.prisma
echo "Using SQLite schema"

# Update .env
if [ -f ".env" ]; then
  # Don't need DATABASE_URL for SQLite
  echo "SQLite doesn't require DATABASE_URL"
else
  echo "Creating .env file..."
  cat > .env << 'EOF'
JWT_SECRET="akaunti-safi-dev-secret-key"
JWT_EXPIRES_IN="7d"
PORT=3001
NODE_ENV=development
FRONTEND_URL="http://localhost:5173"
EOF
fi

# Generate Prisma client and run migrations
echo "Generating Prisma client..."
npx prisma generate

echo "Running migrations..."
npx prisma migrate dev --name init

echo ""
echo "✅ Switched to SQLite!"
echo "   Database file: prisma/dev.db"
echo "   You can now start the server without setting up PostgreSQL/Neon"
echo ""
echo "To switch back to PostgreSQL:"
echo "  cp prisma/schema.postgres.prisma.bak prisma/schema.prisma"
echo "  npx prisma generate"

