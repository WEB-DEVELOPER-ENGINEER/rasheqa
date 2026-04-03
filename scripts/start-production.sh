#!/bin/bash

# Production startup script for Next.js standalone mode
# Finds and runs the server.js from the correct location

set -e

# Find the actual server.js location
SERVER_DIR=$(find .next/standalone -name "server.js" -type f -exec dirname {} \; | head -1)

if [ -z "$SERVER_DIR" ]; then
  echo "❌ Could not find server.js in standalone build"
  exit 1
fi

echo "🚀 Starting server from: $SERVER_DIR"

# Change to the server directory and run
cd "$SERVER_DIR"
exec node server.js
