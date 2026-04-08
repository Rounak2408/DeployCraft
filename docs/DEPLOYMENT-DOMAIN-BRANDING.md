# DeployCraft - Deployment, Domain & Branding Guide

Everything required to launch, brand, and productionize the project like a real-world software product.

## 1) Deploy on Vercel

### Step 1: Push project to GitHub

```bash
git init
git add .
git commit -m "Initial commit"
git branch -M main
git remote add origin https://github.com/<username>/DeployCraft.git
git push -u origin main
```

### Step 2: Import repository into Vercel

1. Sign in to [Vercel](https://vercel.com).
2. Click **Add New Project**.
3. Import your GitHub repository.
4. Confirm the framework is detected as **Vite**.

### Step 3: Verify build settings

- Framework Preset: `Vite`
- Build Command: `npm run build`
- Output Directory: `dist`

### Step 4: Deploy and verify

1. Trigger deployment.
2. Open the preview URL and validate core routes.
3. Promote to production from `main`.

---

## 2) Environment Variables

Use a `.env` file for local development.

```env
VITE_APP_NAME=FullStack Atlas
VITE_API_URL=https://api.example.com
```

### Important rules

- Only `VITE_` prefixed variables are available in frontend code.
- Never include private secrets in frontend environment files.
- Manage production variables in **Vercel Project Settings -> Environment Variables**.

---

## 3) Connect Custom Domain

### Step 1: Buy domain

Use providers like Namecheap, GoDaddy, or Cloudflare.

### Step 2: Add domain in Vercel

Project Settings -> Domains -> Add your root and `www` domains.

### Step 3: Configure DNS records

```txt
# Root domain
Type: A
Host: @
Value: 76.76.21.21

# WWW
Type: CNAME
Host: www
Value: cname.vercel-dns.com
```

Propagation may take up to 48 hours.

### Step 4: SSL verification

Vercel automatically provisions HTTPS certificates after DNS verification.

---

## 4) Branding Setup

Update these assets consistently:

- App name
- Logo
- Favicon
- Theme colors
- Fonts
- Brand identity copy
- Social preview image (Open Graph)

Recommended update points:

- Navbar logo and title
- Browser tab title and icon
- Footer branding
- Route metadata
- Open Graph and Twitter cards

---

## 5) Metadata and SEO

Minimum metadata baseline:

```html
<title>DeployCraft</title>
<meta name="description" content="Production-ready deployment documentation for modern web apps." />
<meta property="og:title" content="DeployCraft - Deployment Guide" />
<meta property="og:description" content="Launch and brand your product with confidence." />
<meta property="og:image" content="https://example.com/og-cover.png" />
<meta name="twitter:card" content="summary_large_image" />
```

---

## 6) Production Checklist

- Project pushed to GitHub
- Local build passes (`npm run build`)
- Vercel deployment successful
- Environment variables configured
- Custom domain connected
- HTTPS active
- Logo and favicon finalized
- Metadata and OG tags configured
- Mobile responsiveness verified
- Performance checks completed
- README updated

---

## 7) Troubleshooting

### Vercel build failed

Run `npm run build` locally and fix TypeScript or dependency errors first.

### Environment variable not working

Confirm `VITE_` prefix and redeploy after updating Vercel variables.

### Routes fail in production

Ensure SPA route fallback is configured in deployment settings.

### Domain not resolving

Recheck DNS records and wait for propagation to complete.
