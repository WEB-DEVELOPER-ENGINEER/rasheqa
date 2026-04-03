#!/usr/bin/env ts-node
/**
 * Generate Funnel Seed Script
 * 
 * This script executes the complete Advanced Funnel Intelligence pipeline:
 * 1. Loads product data from seed.ts
 * 2. Executes psychological analysis for all 5 products
 * 3. Executes angle generation for all 5 products
 * 4. Executes funnel design for all 5 products
 * 5. Generates comprehensive seed script
 * 6. Saves to scripts/seed-funnels.ts
 * 
 * Usage: npx ts-node scripts/generate-funnel-seed.ts
 */

import { main } from '../src/lib/funnel-intelligence/examples/main-pipeline';

// Execute the main pipeline
main()
  .then(() => {
    console.log('✅ Funnel seed script generation completed successfully!');
    process.exit(0);
  })
  .catch((error) => {
    console.error('❌ Funnel seed script generation failed:', error);
    process.exit(1);
  });
