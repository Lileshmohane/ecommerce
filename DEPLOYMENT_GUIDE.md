# MERN Stack E-Commerce Deployment Guide

## 📋 Current Project Status

Your project currently has:
- **✅ React Frontend** (Vite + TypeScript + Tailwind CSS) - Ready
- **❌ No Backend API** (Express.js needs to be created)
- **❌ No Database** (MongoDB needs to be set up)
- **❌ No Authentication** (User login/signup)
- **❌ No Payment Integration** (Stripe/Razorpay)

---

## 📦 What You Need to Build (Full MERN Stack)

```
your-project/
├── client/                  # React Frontend (what you have)
│   ├── src/
│   ├── package.json
│   └── vite.config.ts
│
├── server/                  # Express Backend (needs to be created)
│   ├── models/
│   ├── routes/
│   ├── controllers/
│   ├── middleware/
│   └── server.js
│
├── .env                     # Environment variables
└── package.json
```

---

## 🔧 Step 1: Set Up MongoDB Atlas (Free Cloud Database)

### 1. Create MongoDB Atlas Account
1. Go to https://www.mongodb.com/atlas
2. Sign up for FREE account (no credit card needed)
3. Create a new cluster (choose the FREE M0 tier)
4. Select a cloud provider (AWS) and region (Mumbai/Singapore for India)

### 2. Configure Database Access
1. Go to "Database Access" in left sidebar
2. Click "Add New Database User"
3. Create a username and password (SAVE THESE SECURELY)
4. Set privileges to "Read and write to any database"

### 3. Configure Network Access
1. Go to "Network Access" in left sidebar
2. Click "Add IP Address"
3. Click "Allow Access from Anywhere" (for deployment)
4. Or add your specific IP for development

### 4. Get Connection String
1. Click "Connect" on your cluster
2. Choose "Connect your application"
3. Copy the connection string (looks like: `mongodb+srv://username:password@cluster.xxxxx.mongodb.net/`)
4. Replace `<password>` with your actual password

---

## 🚀 Step 2: Create Backend API (Express.js)

Create a `/server` folder with:

```
server/
├── models/          # Database schemas
│   ├── Product.js
│   ├── User.js
│   └── Order.js
├── routes/          # API routes
│   ├── products.js
│   ├── auth.js
│   └── orders.js
├── middleware/      # Auth middleware
│   └── auth.js
├── .env            # Environment variables
└── server.js       # Main server file
```

### Basic server.js template:
```javascript
const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
require('dotenv').config();

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// MongoDB Connection
mongoose.connect(process.env.MONGODB_URI)
  .then(() => console.log('MongoDB Connected'))
  .catch(err => console.log(err));

// Routes
app.use('/api/products', require('./routes/products'));
app.use('/api/auth', require('./routes/auth'));
app.use('/api/orders', require('./routes/orders'));

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
```

---

## 🌐 Step 3: Deploy Backend (Railway.app - Recommended)

### Why Railway.app?
- Free tier available
- Automatic SSL/HTTPS
- Built-in MongoDB support
- Easy GitHub integration
- Great for Indian users (fast Asia servers)

### Deployment Steps:

1. **Push your code to GitHub** (see Step 5 below)

2. **Go to https://railway.app** and sign up with GitHub

3. **Click "New Project" → "Deploy from GitHub repo"**

4. **Select your repository**

5. **Add environment variables:**
   - `MONGODB_URI` - Your MongoDB Atlas connection string
   - `JWT_SECRET` - A random secret string for auth tokens
   - `PORT` - (Railway sets this automatically)

6. **Railway will auto-detect Node.js and deploy**

7. **Get your backend URL** (e.g., `https://your-app.up.railway.app`)

---

## 🎨 Step 4: Deploy Frontend (Vercel - Free & Best for React)

### Why Vercel?
- Free tier with generous limits
- Automatic HTTPS/SSL
- Custom domain support
- Optimized for React/Vite
- Auto-deploys from GitHub

### Deployment Steps:

1. **Update your `vite.config.ts`** to add the backend URL:
```typescript
export default defineConfig({
  // ... existing config
  define: {
    'import.meta.env.VITE_API_URL': JSON.stringify(process.env.VITE_API_URL)
  }
})
```

2. **Push code to GitHub** (see Step 5)

3. **Go to https://vercel.com** and sign up with GitHub

4. **Click "Add New Project" → Import your GitHub repo**

5. **Configure:**
   - Framework: Vite
   - Build Command: `npm run build`
   - Output Directory: `dist`
   - Root Directory: `/` (or `/client` if frontend is in subfolder)

6. **Add Environment Variables:**
   - `VITE_API_URL` = Your Railway backend URL

7. **Click "Deploy"** - your site will be live in 2 minutes!

---

## 🔗 Step 5: Connect to GitHub & Deploy

### 1. Create GitHub Repository
1. Go to https://github.com
2. Click "+" icon → "New repository"
3. Name it (e.g., `my-ecommerce-store`)
4. Don't initialize with README (we have one)
5. Click "Create repository"

### 2. Push Your Code to GitHub
```bash
# Add all files to git
git add .

# Commit the files
git commit -m "Initial commit - E-commerce frontend"

# Add your GitHub remote (replace YOUR_USERNAME with actual)
git remote add origin https://github.com/YOUR_USERNAME/my-ecommerce-store.git

# Push to GitHub
git push -u origin main
```

---

## 🏪 Step 6: Connect Your GoDaddy Domain

### Step A: Buy Domain on GoDaddy
1. Go to https://www.godaddy.com
2. Search for your desired domain (e.g., `yourstore.com`)
3. Select domain extension (.com ≈ $12/year, .in ≈ ₹399/year)
4. Add to cart and checkout
5. **BEST DEAL TIP**: Buy for 2 years for discount
6. **⚠️ Skip all add-ons** (privacy protection is free, don't pay extra)

### Step B: Point Domain to Vercel (Frontend)

#### Method 1: Using Vercel Nameservers (Easiest)
1. In your Vercel project dashboard → "Domains"
2. Enter your domain name → Click "Add"
3. Vercel gives you 4 nameserver addresses (e.g., `ns1.vercel-dns.com`)
4. Go to **GoDaddy Dashboard** → "My Products" → Click "DNS" on your domain
5. Change Nameservers to Vercel's nameservers
6. Wait 24-48 hours for propagation

#### Method 2: Using CNAME Record (Faster)
1. Go to **GoDaddy DNS Management** for your domain
2. Delete existing A and CNAME records
3. Add new **CNAME Record**:
   - Type: CNAME
   - Name: @ (or leave blank)
   - Value: `cname.vercel-dns.com`
   - TTL: 1 hour
4. Add **CNAME for www subdomain**:
   - Type: CNAME
   - Name: www
   - Value: `cname.vercel-dns.com`
5. Go to Vercel → Project → Domains → Add your domain

### Step C: Set Up Backend Subdomain (Optional)
1. Create subdomain on GoDaddy: `api.yourdomain.com`
2. Point it to your Railway backend IP
3. Or use Railway's provided URL directly (simpler)

### Step D: Enable SSL/HTTPS
- **Vercel**: Automatic (free SSL certificate)
- **Railway**: Automatic HTTPS
- **GoDaddy**: No action needed

---

## 💰 Cost Breakdown

| Service | Free Tier | Paid Tier (When needed) |
|---------|-----------|------------------------|
| **MongoDB Atlas** | 512MB storage (FREE) | $57/month for dedicated |
| **Railway.app** | $5 credit (FREE) | $5-20/month |
| **Vercel** | 100GB bandwidth (FREE) | $20/month Pro |
| **GoDaddy Domain** | - | $12-15/year |
| **GitHub** | Unlimited (FREE) | $4/month Pro |
| **Total First Year** | **~$12-15** (just domain) | |

---

## 📝 Important Environment Variables

```env
# Backend (.env in /server folder)
MONGODB_URI=mongodb+srv://username:password@cluster.xxxxx.mongodb.net/ecommerce
JWT_SECRET=your-super-secret-key-change-this
STRIPE_SECRET_KEY=sk_test_xxx (for payments)
PORT=5000

# Frontend (set in Vercel dashboard)
VITE_API_URL=https://your-backend.up.railway.app
```

---

## 🔄 Automatic Deployment Workflow

Once everything is set up:

```
Git Push → GitHub → Vercel Auto-Deploys Frontend ✓
                  → Railway Auto-Deploys Backend ✓
```

Every time you push code to GitHub:
- Frontend updates automatically (within 1-2 minutes)
- Backend updates automatically

---

## 🎯 Quick Start Checklist

- [ ] Create MongoDB Atlas account
- [ ] Create GitHub repository
- [ ] Push code to GitHub
- [ ] Create backend API
- [ ] Deploy backend to Railway
- [ ] Deploy frontend to Vercel
- [ ] Buy domain on GoDaddy
- [ ] Connect domain to Vercel
- [ ] Test everything live

---

## 🆘 Need Help?

- **GitHub Issues**: For code-related questions
- **Vercel Support**: docs.vercel.com
- **Railway Support**: docs.railway.app
- **MongoDB Atlas**: docs.atlas.mongodb.com
- **GoDaddy Support**: 1-480-505-8877

---

## 📚 Next Steps After Deployment

1. **Add Google Analytics** to track visitors
2. **Set up email sending** (SendGrid/Mailgun)
3. **Add SEO** (meta tags, sitemap)
4. **Implement payment** (Stripe in India: Razorpay)
5. **Add admin panel** to manage products/orders
6. **Set up monitoring** (BetterStack/UptimeRobot - free)