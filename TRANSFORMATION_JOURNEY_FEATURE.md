# Transformation Journey Section (قسم رحلة التحول)

## Overview
The Transformation Journey section is now fully database-driven and controllable from the admin dashboard. This section displays visual content that showcases the product's content and expected results.

## Features

### Admin Dashboard Controls
Navigate to: **Admin → Funnels → [Select Funnel] → Visuals Tab**

#### Section Settings
1. **Enable/Disable Section**: Toggle to show/hide the entire section
2. **Section Title** (`visualsHeadline`): Main heading (e.g., "رحلة التحول")
3. **Section Subtitle** (`visualsSubtitle`): Optional description below the title
4. **CTA Button Text** (`visualsCtaText`): Text for the call-to-action button
5. **Layout Style** (`visualsLayout`):
   - `masonry`: Staggered grid layout (default)
   - `grid`: Regular grid layout
   - `carousel`: Horizontal scrolling carousel
6. **Background Color** (`visualsBgColor`): CSS class for background (e.g., `bg-white`, `bg-gray-50`)

#### Visual Items Management
Each visual item includes:
- **Image Upload**: Click "رفع" button to upload directly from your device
- **Image URL**: Or paste an external image URL
- **Title**: Main heading for the image
- **Caption**: Descriptive text
- **Order**: Display sequence (1, 2, 3, etc.)
- **Aspect Ratio**: Image dimensions
  - `1/1`: Square
  - `4/3`: Horizontal
  - `16/9`: Wide
  - `3/4`: Vertical

### Database Schema
```prisma
model ProductFunnel {
  // ... other fields
  
  visualsEnabled      Boolean  @default(true)
  visualsHeadline     String?
  visualsSubtitle     String?  @db.Text
  visualItems         Json?    // Array of visual items
  visualsCtaText      String?
  visualsLayout       String   @default("masonry")
  visualsBgColor      String?
}
```

### Visual Item Structure
```typescript
interface FunnelVisualItem {
  id: string;
  imageUrl: string;
  title: string;
  caption: string;
  order: number;
  aspectRatio?: string;
}
```

## Usage

### Adding Visual Items
1. Go to the Visuals tab in the funnel editor
2. Scroll to "قسم رحلة التحول" section
3. Click "إضافة صورة" (Add Image)
4. Fill in the image details:
   - Click "رفع" (Upload) button to upload image directly from your device
   - Or paste an external image URL
   - Add title and caption
   - Set order and aspect ratio
5. Click "حفظ التغييرات" (Save Changes)

### Best Practices
- Use high-quality images that showcase product content
- Arrange images in a logical sequence that tells a transformation story
- Add clear titles and descriptions for each image
- Use consistent aspect ratios for a cohesive look
- Test different layouts to see what works best for your content
- Maximum image size: 5MB
- Supported formats: JPEG, PNG, WebP, GIF

## API Endpoints

### Update Funnel
```
PUT /api/admin/funnels/[funnelId]
```

Request body includes:
```json
{
  "visualsEnabled": true,
  "visualsHeadline": "رحلة التحول",
  "visualsSubtitle": "شاهد كيف يمكن أن يغير هذا المنتج حياتك",
  "visualsCtaText": "احصل عليه الآن",
  "visualsLayout": "masonry",
  "visualsBgColor": "bg-gray-50",
  "visualItems": [
    {
      "id": "1",
      "imageUrl": "https://example.com/image1.jpg",
      "title": "الخطوة الأولى",
      "caption": "ابدأ رحلتك نحو التحول",
      "order": 1,
      "aspectRatio": "4/3"
    }
  ]
}
```

## Migration
Run the following to update the database:
```bash
npx prisma db push
```

To update existing funnels with default values:
```bash
npx tsx scripts/update-funnel-visuals.ts
```

## Components

### Frontend Component
`src/components/funnel/FunnelVisualStory.tsx`

### Admin Component
`src/app/admin/funnels/[funnelId]/FunnelEditClient.tsx` (Visuals Tab)

## Image Upload
Images are uploaded via the `/api/admin/upload` endpoint and stored in the `public/uploads/funnels/visuals/` directory. The upload function:
- Validates file type (JPEG, PNG, WebP, GIF)
- Checks file size (max 5MB)
- Generates unique filename
- Returns the public URL

## Notes
- Images can be uploaded directly or linked externally
- The section automatically adapts to mobile devices
- Images can be clicked to view in lightbox mode
- Upload progress is shown during image upload
- Changes must be saved to persist
