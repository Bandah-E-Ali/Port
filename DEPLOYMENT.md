# Deployment Guide - Bandaheali Portfolio

Yeh guide aapko Vercel aur Koyeb dono platforms par deploy karne ke liye hai.

## Vercel Deployment 🚀

### Prerequisites
- GitHub repository mein code push kar dein
- Vercel account banayein
- PostgreSQL database (Neon, Supabase, ya PlanetScale)

### Steps:
1. **GitHub Connect karein**
   - Vercel dashboard mein jaakar "New Project" click karein
   - GitHub repository select karein

2. **Environment Variables set karein**
   ```
   DATABASE_URL=your_postgresql_connection_string
   JWT_SECRET=your_jwt_secret_key
   TELEGRAM_BOT_TOKEN=your_telegram_bot_token
   TELEGRAM_CHAT_ID=your_telegram_chat_id
   NODE_ENV=production
   ```

3. **Build Settings**
   - Build Command: `npm run build`
   - Output Directory: `dist`
   - Install Command: `npm ci`

4. **Deploy**
   - "Deploy" button dabayein
   - Build complete hone ka wait karein

## Koyeb Deployment 🐳

### Prerequisites
- Docker Hub account (optional)
- Koyeb account
- PostgreSQL database connection

### Option 1: Direct Git Deployment
1. **Koyeb Dashboard**
   - "Create Service" select karein
   - "GitHub" source choose karein

2. **Repository Settings**
   - Repository URL daalein
   - Branch: `main`
   - Build method: `Docker`

3. **Environment Variables**
   ```
   DATABASE_URL=your_postgresql_connection_string
   JWT_SECRET=your_jwt_secret_key
   TELEGRAM_BOT_TOKEN=your_telegram_bot_token
   TELEGRAM_CHAT_ID=your_telegram_chat_id
   NODE_ENV=production
   PORT=8000
   ```

4. **Instance Settings**
   - Instance type: `nano` ya `micro`
   - Region: `fra` (Frankfurt) recommended

### Option 2: Docker Hub se
1. **Docker image build karein**
   ```bash
   docker build -t your-username/bandaheali-portfolio .
   docker push your-username/bandaheali-portfolio
   ```

2. **Koyeb mein Docker image use karein**
   - Service type: `Web Service`
   - Image: `your-username/bandaheali-portfolio`

## Database Setup

### Neon (Recommended)
1. [Neon.tech](https://neon.tech) par account banayein
2. New project create karein
3. Connection string copy karein
4. Environment variables mein `DATABASE_URL` set karein

### Migration
Deploy ke baad database schema push karein:
```bash
npm run db:push
```

## Environment Variables Guide

### Required Variables:
- `DATABASE_URL`: PostgreSQL connection string
- `JWT_SECRET`: Random secret key for JWT tokens
- `NODE_ENV`: `production`

### Optional Variables:
- `TELEGRAM_BOT_TOKEN`: Telegram bot token for notifications
- `TELEGRAM_CHAT_ID`: Your Telegram chat ID
- `PORT`: Server port (Koyeb ke liye 8000, Vercel auto-detect)

## SSL Certificate
Dono platforms automatic SSL provide karte hain. HTTPS automatically enable ho jaayega.

## Custom Domain
- **Vercel**: Dashboard mein "Domains" section se add kar sakte hain
- **Koyeb**: Settings mein "Custom Domain" option hai

## Monitoring
- **Vercel**: Built-in analytics aur logs
- **Koyeb**: Dashboard mein metrics aur logs available hain

## Troubleshooting

### Common Issues:
1. **Build fail ho raha hai**: Environment variables check karein
2. **Database connection error**: DATABASE_URL verify karein
3. **500 errors**: Server logs check karein

### Health Check
Deploy ke baad `/api/health` endpoint test karein:
```
https://your-domain.com/api/health
```

Response:
```json
{
  "status": "ok",
  "timestamp": "2024-01-01T00:00:00.000Z",
  "service": "Bandaheali Portfolio API"
}
```

Koi problem ho toh logs check karein ya mujhse puchein! 🚀