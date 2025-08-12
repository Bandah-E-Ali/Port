#!/bin/bash

# Build script for production deployment
echo "🔨 Building Bandaheali Portfolio..."

# Install dependencies
echo "📦 Installing dependencies..."
npm ci --only=production

# Build frontend
echo "🎨 Building frontend..."
npm run build

# Create necessary directories
mkdir -p dist/uploads

# Copy server files for deployment
echo "📂 Preparing server files..."
cp -r server dist/
cp -r shared dist/
cp package*.json dist/
cp drizzle.config.ts dist/

echo "✅ Build completed successfully!"
echo "🚀 Ready for deployment!"