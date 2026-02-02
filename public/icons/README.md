# Icons Placeholder

## Current Status
This folder needs app icons in multiple sizes for PWA support.

## Required Sizes
- 72x72, 96x96, 128x128, 144x144, 152x152
- 192x192 (Android), 384x384, 512x512
- Maskable icons: 192x192, 512x512

## How to Generate

### Option 1: Using PWA Asset Generator
```bash
npm install -g pwa-asset-generator
pwa-asset-generator logo.svg ./public/icons --icon-only --favicon --maskable --padding "10%"
```

### Option 2: Manual Creation
Create a square logo (1024x1024) and resize to each required size.

### Temporary Solution
For now, you can use placeholder icons or copy from:
- https://realfavicongenerator.net/
- https://www.pwabuilder.com/imageGenerator

## Note
Replace these placeholder files with actual Joysnap branded icons before production deployment.
