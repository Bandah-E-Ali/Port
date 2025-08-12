# Bandaheali Portfolio - Futuristic 3D Portfolio with Admin Dashboard

A cutting-edge, futuristic portfolio website built with React, Three.js, and Express.js featuring glassmorphism design, 3D animations, and Telegram integration.

## 🚀 Features

- **3D Hero Section**: Interactive Three.js scene with floating elements and particle systems
- **Glassmorphism Design**: Modern UI with glass cards, neon accents, and blur effects
- **Admin Dashboard**: Complete project management with CRUD operations
- **Contact Form**: File upload support with Telegram bot integration
- **Responsive Design**: Mobile-optimized with smooth animations
- **Authentication**: JWT-based admin authentication
- **Database**: PostgreSQL with Drizzle ORM
- **File Upload**: Image upload with optimization

## 🛠 Tech Stack

### Frontend
- React 18 with Vite
- TypeScript
- Tailwind CSS
- Shadcn/ui components
- React Three Fiber + Drei
- Framer Motion
- Wouter (routing)
- TanStack Query

### Backend
- Express.js
- PostgreSQL with Drizzle ORM
- JWT authentication
- bcrypt password hashing
- multer file uploads
- Telegram Bot API

## 🚀 Deployment

This project is ready for deployment on both **Vercel** and **Koyeb** platforms with pre-configured files:

- `vercel.json` - Vercel deployment configuration
- `Dockerfile` - Docker container for Koyeb deployment
- `koyeb.yaml` - Koyeb service configuration
- `build.sh` - Production build script

### Quick Deploy Links:
- **Vercel**: [![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new)
- **Koyeb**: Deploy via Git or Docker Hub

For detailed deployment instructions, see [DEPLOYMENT.md](./DEPLOYMENT.md)

## 🔑 Admin Access
- Email: `admin@bandaheali.com`
- Password: `bandaheali123`

## 📦 Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd bandaheali-portfolio
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Set up environment variables**
   ```bash
   cp .env.example .env
   ```
   
   Edit `.env` with your configuration:
   ```env
   # Database
   DATABASE_URL=postgresql://username:password@localhost:5432/bandaheali_portfolio
   
   # JWT
   JWT_SECRET=your-super-secret-jwt-key-here
   
   # Admin User (for initial setup)
   ADMIN_EMAIL=admin@bandaheali.com
   ADMIN_PASSWORD=your-secure-password
   
   # Telegram Bot (Optional - add these later)
   TELEGRAM_BOT_TOKEN=
   TELEGRAM_CHAT_ID=
   ```

4. **Set up the database**
   ```bash
   npm run db:push
   ```

5. **Seed the database with example data**
   ```bash
   npx tsx server/seed.ts
   ```

## 🚦 Running the Application

### Development Mode
```bash
npm run dev
