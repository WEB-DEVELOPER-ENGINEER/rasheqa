#!/bin/bash

echo "Testing testimonials API endpoint..."
echo ""

# Test the API endpoint
curl -s http://localhost:3000/api/testimonials | jq '.'

echo ""
echo "Checking if testimonial images exist in standalone build..."
ls -la .next/standalone/public/images/testimonials/ 2>/dev/null || echo "Testimonials folder not found"

echo ""
echo "Checking database for testimonials..."
echo "SELECT id, image_url, alt_text, display_order, is_active FROM homepage_testimonials ORDER BY display_order;" | psql $DATABASE_URL
