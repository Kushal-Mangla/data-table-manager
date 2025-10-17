# 🚀 Deployment Guide

## Deploy to Vercel (Recommended)

### Method 1: Vercel CLI

1. **Install Vercel CLI**
```bash
npm install -g vercel
```

2. **Deploy**
```bash
cd /home/kushal/Desktop/IS/data-table-manager
vercel
```

3. **Follow the prompts:**
   - Set up and deploy: Y
   - Which scope: (select your account)
   - Link to existing project: N
   - Project name: data-table-manager
   - Directory: ./
   - Override settings: N

4. **Production Deploy**
```bash
vercel --prod
```

### Method 2: Vercel Dashboard

1. **Push to GitHub**
```bash
git init
git add .
git commit -m "Initial commit: Dynamic Data Table Manager"
git remote add origin <your-github-repo-url>
git push -u origin main
```

2. **Import to Vercel**
   - Go to https://vercel.com/new
   - Import your GitHub repository
   - Framework Preset: Next.js (auto-detected)
   - Click Deploy

3. **Done!**
   - Your app will be live at `https://your-project.vercel.app`

## Deploy to Netlify

1. **Build the project**
```bash
npm run build
```

2. **Install Netlify CLI**
```bash
npm install -g netlify-cli
```

3. **Deploy**
```bash
netlify deploy --prod --dir=.next
```

## Deploy to Your Own Server

### Build Production Bundle
```bash
npm run build
```

### Start Production Server
```bash
npm start
```

### Using PM2 (Process Manager)
```bash
# Install PM2
npm install -g pm2

# Start app with PM2
pm2 start npm --name "data-table-manager" -- start

# Save PM2 config
pm2 save

# Setup startup script
pm2 startup
```

### Using Docker

Create `Dockerfile`:
```dockerfile
FROM node:18-alpine

WORKDIR /app

COPY package*.json ./
RUN npm ci --only=production

COPY . .
RUN npm run build

EXPOSE 3000

CMD ["npm", "start"]
```

Build and run:
```bash
docker build -t data-table-manager .
docker run -p 3000:3000 data-table-manager
```

## Environment Variables

This project doesn't require environment variables by default, but if you need to add any:

Create `.env.local`:
```
# Add your variables here
# NEXT_PUBLIC_API_URL=https://api.example.com
```

## Pre-Deployment Checklist

- [ ] All features tested and working
- [ ] No console errors in production build
- [ ] LocalStorage works correctly
- [ ] CSV import/export tested
- [ ] Responsive design verified
- [ ] Theme toggle works
- [ ] TypeScript compiles without errors
- [ ] Production build succeeds

## Build Commands

```bash
# Development
npm run dev

# Production build
npm run build

# Start production server
npm start
```

## Performance Optimization

The project is already optimized with:
- ✅ Next.js automatic code splitting
- ✅ Turbopack for faster builds
- ✅ React memoization (useMemo)
- ✅ Optimized MUI components
- ✅ Tree-shaking enabled
- ✅ Minimal bundle size

## Post-Deployment Testing

1. **Verify all features work:**
   - Table display
   - Sorting
   - Search
   - Pagination
   - Column management
   - CSV import/export
   - Inline editing
   - Delete functionality
   - Theme toggle
   - LocalStorage persistence

2. **Check performance:**
   - Page load time
   - Time to interactive
   - Mobile responsiveness

3. **Browser testing:**
   - Chrome/Edge
   - Firefox
   - Safari
   - Mobile browsers

## Monitoring & Analytics

### Add Google Analytics (Optional)

1. Install package:
```bash
npm install @next/third-parties
```

2. Add to `app/layout.tsx`:
```tsx
import { GoogleAnalytics } from '@next/third-parties/google'

export default function RootLayout({ children }) {
  return (
    <html>
      <body>{children}</body>
      <GoogleAnalytics gaId="G-XXXXXXXXXX" />
    </html>
  )
}
```

### Error Tracking with Sentry (Optional)

1. Install Sentry:
```bash
npm install @sentry/nextjs
```

2. Run Sentry wizard:
```bash
npx @sentry/wizard@latest -i nextjs
```

## Troubleshooting Deployment

### Build Fails
```bash
# Clear Next.js cache
rm -rf .next

# Reinstall dependencies
rm -rf node_modules package-lock.json
npm install

# Try build again
npm run build
```

### Runtime Errors
- Check browser console for errors
- Verify all environment variables are set
- Check server logs

### LocalStorage Issues
- Ensure cookies are enabled
- Check browser privacy settings
- Test in incognito mode

## Custom Domain Setup

### Vercel
1. Go to Project Settings → Domains
2. Add your domain
3. Configure DNS records as shown
4. Wait for DNS propagation

### Netlify
1. Go to Site Settings → Domain Management
2. Add custom domain
3. Update DNS records
4. Enable HTTPS

## SSL/HTTPS

Both Vercel and Netlify provide free SSL certificates automatically.

For custom servers, use Let's Encrypt:
```bash
sudo certbot --nginx -d yourdomain.com
```

## Backup Strategy

### Database (LocalStorage)
- LocalStorage is client-side
- Users can export their data as CSV
- Consider adding cloud backup feature

### Code
- Push to GitHub regularly
- Tag releases
- Keep production branch stable

## Scaling Considerations

Current setup handles:
- ✅ Small to medium datasets (up to 10k rows)
- ✅ Client-side operations
- ✅ No backend required

For larger datasets:
- Consider server-side pagination
- Add API endpoints for data
- Implement virtual scrolling
- Use database instead of localStorage

## Support & Maintenance

### Update Dependencies
```bash
# Check for updates
npm outdated

# Update packages
npm update

# Update Next.js
npm install next@latest react@latest react-dom@latest
```

### Security Updates
```bash
# Check for vulnerabilities
npm audit

# Fix vulnerabilities
npm audit fix
```

## 🎉 You're Live!

After deployment, share your app URL and enjoy your fully functional Dynamic Data Table Manager!

**Resources:**
- Vercel Docs: https://vercel.com/docs
- Next.js Docs: https://nextjs.org/docs
- Deployment Guide: https://nextjs.org/docs/deployment

Happy deploying! 🚀
