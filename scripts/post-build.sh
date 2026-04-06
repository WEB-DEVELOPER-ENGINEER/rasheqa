#!/bin/bash

# Post-build script for Next.js standalone mode
# Automatically runs after 'next build'

set -e

# Check if standalone build exists
if [ ! -d ".next/standalone" ]; then
  echo "⚠️  Standalone build not found. Skipping post-build setup."
  exit 0
fi

# Remove old public folder in standalone if it exists
if [ -e ".next/standalone/public" ]; then
  echo "🗑️  Removing old public folder..."
  rm -rf .next/standalone/public
fi

# Copy public folder to standalone (instead of symlink for better compatibility)
echo "📁 Copying public folder to standalone..."
cp -r public .next/standalone/public

# Copy static files to standalone
echo "📁 Copying static files to standalone..."
cp -r .next/static .next/standalone/.next/

# Create .env file for standalone
echo "📝 Creating environment configuration..."
if [ -f ".env" ]; then
  cp .env .next/standalone/.env
  echo "✅ Copied .env to standalone directory"
fi

# Ensure upload directories exist
echo "📁 Creating upload directories..."
mkdir -p .next/standalone/public/images/funnels/visuals
mkdir -p .next/standalone/public/images/products
mkdir -p .next/standalone/public/images/uploads
mkdir -p .next/standalone/public/images/testimonials

# Set permissions
chmod -R 755 .next/standalone/public/images

echo "✅ Post-build setup complete!"
