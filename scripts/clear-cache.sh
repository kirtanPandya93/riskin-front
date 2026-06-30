#!/bin/bash

echo "🧹 Clearing Next.js cache..."

# Remove Next.js build cache
rm -rf .next

# Remove node_modules cache (optional, uncomment if needed)
# rm -rf node_modules/.cache

# Clear any CDN cache if using Vercel
# vercel --prod --force

echo "✅ Cache cleared successfully!"
echo ""
echo "📝 Next steps:"
echo "1. Run 'npm run build' to rebuild the application"
echo "2. Deploy the new build to your server"
echo "3. If using a CDN, purge the CDN cache"
echo "4. Ask users to clear their browser cache or hard refresh (Ctrl+Shift+R)"