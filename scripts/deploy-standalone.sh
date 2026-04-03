#!/bin/bash

# Deployment script for Next.js standalone mode
# This script builds the app and sets up necessary files

set -e

echo "🚀 Starting deployment process..."

# Build the application
echo "📦 Building Next.js application..."
npm run build

# Remove old public folder in standalone if it exists
if [ -d ".next/standalone/public" ]; then
  echo "🗑️  Removing old public folder..."
  rm -rf .next/standalone/public
fi

# Create symlink to public folder (so uploads work in production)
echo "🔗 Creating symlink to public folder..."
ln -s "$(pwd)/public" .next/standalone/public

# Copy static files to standalone
echo "📁 Copying static files to standalone..."
cp -r .next/static .next/standalone/.next/

echo "✅ Deployment complete!"
echo "📝 Note: Uploaded files will be saved to the main public folder"
