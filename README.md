# FeatureFlags Pro - Financial Data Platform

A complete financial data web platform built with Next.js, SQLite, and Tailwind CSS.
matches functionality of featurehub.io.

## Tech Stack

- **Framework**: Next.js 14+ (App Router)
- **Database**: SQLite (via Prisma)
- **Authentication**: NextAuth.js v4 (Credentials + JWT)
- **Styling**: Tailwind CSS v4 (Dark Mode optimized)
- **i18n**: next-intl (Middleware + JSON messages)
- **State**: TanStack Query

## Getting Started

1. **Install Dependencies**
   ```bash
   npm install
   ```

2. **Environment Setup**
   Ensure `.env` exists:
   ```env
   DATABASE_URL="file:./dev.db"
   NEXTAUTH_SECRET="your-secret-key"
   NEXTAUTH_URL="http://localhost:3000"
   ```

3. **Database Setup**
   Generate Client and Push Schema:
   ```bash
   npx prisma generate
   npx prisma db push
   ```

4. **Seed Database**
   Creates Admin user (`admin@featureflags.com` / `@Abc123456`) and Languages.
   ```bash
   npx tsx prisma/seed.ts
   ```

5. **Run Development Server**
   ```bash
   npm run dev
   ```
   Visit `http://localhost:3000`.
   - Admin Dashboard: `/en/admin` (Sign in with Admin credentials)
   - Public Pages: `/en`, `/en/stocks`

## Project Structure

- `app/[locale]`: Main application routes (pages, layouts)
- `prisma/schema.prisma`: Database Schema
- `lib/auth.ts`: NextAuth configuration
- `i18n`: Internationalization config
- `messages`: Translation JSON files

## Deployment (VPS + Nginx)

1. **Build**
   ```bash
   npm run build
   ```

2. **Start with PM2**
   ```bash
   npm install -g pm2
   pm2 start npm --name "featureflags-pro" -- start
   ```

3. **Nginx Config**
   ```nginx
   server {
       listen 80;
       server_name yourdomain.com;

       location / {
           proxy_pass http://localhost:3000;
           proxy_http_version 1.1;
           proxy_set_header Upgrade $http_upgrade;
           proxy_set_header Connection 'upgrade';
           proxy_set_header Host $host;
           proxy_cache_bypass $http_upgrade;
       }
   }
   ```
