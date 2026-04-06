-- AlterTable
ALTER TABLE "product_funnels" 
ADD COLUMN IF NOT EXISTS "visuals_subtitle" TEXT,
ADD COLUMN IF NOT EXISTS "visuals_cta_text" VARCHAR,
ADD COLUMN IF NOT EXISTS "visuals_layout" VARCHAR NOT NULL DEFAULT 'masonry',
ADD COLUMN IF NOT EXISTS "visuals_bg_color" VARCHAR;
