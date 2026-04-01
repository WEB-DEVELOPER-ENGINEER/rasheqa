#!/bin/bash

# Deployment script for Next.js standalone mode
# This script builds the app and copies necessary files

set -e

echo "🚀 Starting deployment process..."

# Build the application
echo "📦 Building Next.js application..."
npm run build

# Copy public folder to standalone
echo "📁 Copying public folder to standalone..."
cp -r public .next/standalone/

# Copy static files to standalone
echo "📁 Copying static files to standalone..."
cp -r .next/static .next/standalone/.next/
