# Deployment Guide

This guide covers deploying the E-Learning Platform to various hosting platforms.

## Pre-Deployment Checklist

- [ ] Run `npm run build` successfully
- [ ] All tests passing
- [ ] No console errors
- [ ] Environment variables set
- [ ] API endpoints configured
- [ ] Performance optimized
- [ ] Security review completed

## Production Build

```bash
npm run build
```

This creates an optimized `dist/` folder ready for deployment.

### Build Output
- Minified JavaScript and CSS
- Optimized assets
- TypeScript compiled to JavaScript
- Ready for production serving

## Deployment Platforms

### 1. Vercel (Recommended)

Vercel provides zero-config deployment for Vite apps.

#### Steps:
1. Push your code to GitHub
2. Connect repository to Vercel
3. Vercel automatically detects Vite
4. Configure environment variables
5. Deploy with one click

#### Environment Variables:
```
VITE_API_URL=https://api.production.com
```

Visit your live site at `<project-name>.vercel.app`

#### Vercel Config (`vercel.json`):
```json
{
  "buildCommand": "npm run build",
  "outputDirectory": "dist"
}
```

### 2. Netlify

Deploy using Netlify CLI or GitHub integration.

#### Steps:
1. Install Netlify CLI: `npm install -g netlify-cli`
2. Run: `netlify deploy`
3. Select directory: `dist/`
4. Set environment variables in dashboard

#### Netlify Config (`netlify.toml`):
```toml
[build]
command = "npm run build"
publish = "dist"

[[redirects]]
from = "/*"
to = "/index.html"
status = 200
```

#### Environment Variables:
Set in Netlify dashboard:
- `VITE_API_URL`
- Other API keys if needed

### 3. GitHub Pages

Deploy static builds to GitHub Pages.

#### Steps:
1. Update `package.json`:
   ```json
   "homepage": "https://username.github.io/elearning-platform"
   ```

2. Install gh-pages:
   ```bash
   npm install --save-dev gh-pages
   ```

3. Add deploy scripts:
   ```json
   "scripts": {
     "predeploy": "npm run build",
     "deploy": "gh-pages -d dist"
   }
   ```

4. Run: `npm run deploy`

### 4. AWS S3 + CloudFront

For more control and S3 storage.

#### Steps:
1. Create S3 bucket
2. Enable static website hosting
3. Build project: `npm run build`
4. Upload `dist/` to S3
5. Create CloudFront distribution
6. Point domain to CloudFront

#### S3 Configuration:
```bash
aws s3 sync dist/ s3://your-bucket-name/
```

### 5. Docker Deployment

Create containerized deployment.

#### Dockerfile:
```dockerfile
# Build stage
FROM node:18-alpine AS builder
WORKDIR /app
COPY package*.json ./
RUN npm install
COPY . .
RUN npm run build

# Production stage
FROM node:18-alpine
WORKDIR /app
RUN npm install -g serve
COPY --from=builder /app/dist ./dist
EXPOSE 3000
CMD ["serve", "-s", "dist", "-l", "3000"]
```

#### Build & Run:
```bash
docker build -t elearning-platform .
docker run -p 3000:3000 elearning-platform
```

## Environment Variables

Create `.env.production` for production:

```
VITE_API_URL=https://api.yourdomain.com
VITE_ENVIRONMENT=production
VITE_ENABLE_ANALYTICS=true
```

## Performance Optimization

### Pre-Deployment

1. **Lazy Load Routes:**
```typescript
const HomePage = lazy(() => import('./pages/HomePage'));
const LoginPage = lazy(() => import('./pages/LoginPage'));
```

2. **Code Splitting:**
Vite automatically splits code. Monitor bundle:
```bash
npm run build
```

3. **Image Optimization:**
- Use optimized formats (WebP)
- Implement lazy loading
- Use CDN for media

4. **Caching:**
- Set cache headers for static assets
- Use service workers for offline support

### Post-Deployment

1. Monitor performance with:
   - Google PageSpeed Insights
   - WebPageTest
   - Lighthouse

2. Set up error tracking:
   - Sentry
   - LogRocket
   - Rollbar

3. Enable monitoring:
   - Google Analytics
   - Custom analytics

## Security Best Practices

1. **HTTPS Only:**
   - All deployments should use HTTPS
   - Redirect HTTP to HTTPS

2. **CSP Headers:**
```
Content-Security-Policy: default-src 'self'
```

3. **CORS Configuration:**
   - Only allow specific origins
   - Validate all API requests

4. **Environment Variables:**
   - Never commit .env files
   - Use platform-specific secret management

5. **Dependencies:**
   - Keep dependencies updated
   - Run `npm audit` regularly
   - Use approved packages only

## SSL/TLS Certificate

### Free Certificates
- Let's Encrypt
- Cloudflare
- AWS Certificate Manager

### Setup (Vercel/Netlify)
- Automatic HTTPS included
- No additional configuration

## Domain Configuration

### DNS Settings
1. Add A record pointing to host IP
2. Add CNAME for www subdomain
3. Wait for DNS propagation (24-48 hours)

### Example (hosting.provider.com):
```
Type    Name    Value
A       @       1.2.3.4
CNAME   www     yourdomain.com
```

## Continuous Deployment

### GitHub Actions Example:
```yaml
name: Deploy

on:
  push:
    branches: [main]

jobs:
  deploy:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v2
      - uses: actions/setup-node@v2
        with:
          node-version: '18'
      - run: npm install
      - run: npm run build
      - uses: actions/upload-artifact@v2
        with:
          name: dist
          path: dist/
```

## Rollback Procedure

If deployment fails:

1. **Vercel:** Click "Deployment" → Select previous → "Rollback"
2. **Netlify:** "Deploys" → Select previous → "Publish deploy"
3. **GitHub Pages:** Revert commit and push
4. **Manual:** Restore previous version from backup

## Monitoring & Logging

1. Set up server logs
2. Enable error tracking
3. Monitor API performance
4. Track user analytics
5. Set up uptime monitoring

## Troubleshooting

### Common Errors

**White screen on load:**
- Check console for errors
- Verify API endpoints
- Check environment variables

**API 404 errors:**
- Verify API URL in env vars
- Check backend is running
- CORS configuration

**Images not loading:**
- Verify image URLs
- Check CDN accessibility
- Asset path configuration

**Slow performance:**
- Enable compression
- Add caching headers
- Optimize images
- Check bundle size

## Support

For deployment assistance:
- Check platform documentation
- Review error logs
- Contact platform support
