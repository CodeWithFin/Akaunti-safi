#!/bin/bash

# Setup script for backend environment

echo "Creating .env file..."

cat > .env << 'EOF'
# Database
# Replace with your Neon DB connection string
DATABASE_URL="postgresql://user:password@host:5432/database?sslmode=require"

# JWT
JWT_SECRET="akaunti-safi-super-secret-jwt-key-change-in-production-$(date +%s)"
JWT_EXPIRES_IN="7d"

# Server
PORT=3001
NODE_ENV=development

# CORS
FRONTEND_URL="http://localhost:5173"
EOF

echo ".env file created!"
echo ""
echo "⚠️  IMPORTANT: Update DATABASE_URL with your Neon DB connection string"
echo "   Then run: npx prisma migrate dev"

