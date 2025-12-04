#!/bin/bash

echo "🚀 Setting up Auth Service..."

# Check if .env exists
if [ ! -f .env ]; then
    echo "📝 Creating .env file from template..."
    cp env.example .env
    echo "⚠️  Please update .env with your actual values!"
fi

# Install dependencies
echo "📦 Installing dependencies..."
npm install

# Generate Prisma client
echo "🔧 Generating Prisma client..."
npx prisma generate

# Check if database is configured
if grep -q "postgresql://username:password@localhost:5432" .env; then
    echo "⚠️  Please configure DATABASE_URL in .env file before running migrations!"
    echo "💡 Example: DATABASE_URL=\"postgresql://user:password@localhost:5432/sport_team_auth?schema=public\""
else
    echo "🗄️  Running database migrations..."
    npx prisma migrate dev --name init
    
    echo "🌱 Seeding database..."
    npm run prisma:seed
    
    echo "✅ Setup complete! You can now run:"
    echo "   npm run start:dev"
fi

echo "🎉 Auth Service setup finished!"
