# Google Docs Integration Guide

To integrate your Google Docs recipes with the Salami App:

## Option 1: Publish Google Doc (Recommended for Quick Setup)

1. Open your Google Doc: https://docs.google.com/document/d/151GenFYBsUXWVLgS6OEDNuUHvH6V9cIvxQt50BWx_ZQ/edit
2. Go to **File** → **Share** → **Publish to web**
3. Click **Publish**
4. Copy the published URL
5. Update `/app/api/recipes/route.ts` to use the published URL

## Option 2: Use Google Docs API (More Robust)

1. Go to [Google Cloud Console](https://console.cloud.google.com/)
2. Create a new project or select existing one
3. Enable **Google Docs API**
4. Create credentials (API Key or OAuth)
5. Update `/app/api/recipes/route.ts` with your API credentials

## Option 3: Export and Import

1. Export your Google Doc as a text file
2. Place it in `/public/recipes.txt`
3. The parser will automatically read from it

## Recipe Format Recommendations

For best parsing results, structure your recipes like:

```
Recipe: Classic Italian Salami

Description: Traditional Italian-style salami...

Prep Time: 30 min
Cure Time: 60 days
Servings: 50
Difficulty: Medium

Ingredients:
- 5 lbs pork shoulder
- 2 lbs pork fat
- 3 tbsp salt
- 1 tbsp black pepper

Instructions:
1. Grind meat and fat to desired consistency
2. Mix all ingredients thoroughly
3. Stuff into casings
4. Hang to cure for 60 days
```

## Current Status

The app is currently using mock data. Once you set up the Google Docs integration, uncomment the fetch call in `/app/recipes/page.tsx` (line 141) to load real recipes.

