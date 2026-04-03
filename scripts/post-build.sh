#!/bin/bash

# Post-build script for Next.js standalone mode
# Automatically runs after 'next build'

set -e

echo "📦 Running post-build setup..."

# Check if standalone build exists
if [ ! -d ".next/standalone" ]; then
  echo "⚠️  Standalone build not found. Skipping post-build setup."
  exit 0
fi

# Remove old public folder/symlink in standalone if it exists
if [ -e ".next/standalone/public" ]; then
  echo "🗑️  Removing old public folder/symlink..."
  rm -rf .next/standalone/public
fi

# Create symlink to public folder (so uploads work in production)
echo "🔗 Creating symlink to public folder..."
ln -s "$(pwd)/public" .next/standalone/public

# Copy static files to standalone
echo "📁 Copying static files to standalone..."
cp -r .next/static .next/standalone/.next/

echo "✅ Post-build setup complete!"
echo "📝 Note: Uploaded files will be saved to the main public folder"
