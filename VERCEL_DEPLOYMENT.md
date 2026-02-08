# 🚀 VERCEL DEPLOYMENT GUIDE - Tiuni

Complete step-by-step guide to deploy your Next.js Tiuni app to Vercel from GitHub.

## ✅ Pre-Deployment Checklist

Your Next.js app is ready! Located at: `/app/tiuni/`

- ✅ Next.js 14 with App Router
- ✅ MongoDB integration
- ✅ API routes configured
- ✅ Build successful (tested locally)
- ✅ Mobile-first responsive design
- ✅ All 28 resources + 10 scholarships seeded

---

## 📋 STEP 1: Set Up MongoDB Atlas (Free)

1. **Create MongoDB Account**
   - Go to: https://www.mongodb.com/cloud/atlas/register
   - Sign up for free (no credit card required)

2. **Create a Cluster**
   - Click "Build a Database"
   - Select **M0 FREE** tier
   - Choose a cloud provider (AWS recommended)
   - Select region closest to your users (e.g., Mumbai for India)
   - Cluster name: `tiuni-cluster` (or any name)
   - Click "Create Deployment"

3. **Create Database User**
   - You'll see a security quickstart
   - Username: `tiuni_admin` (or your choice)
   - Password: **Generate a strong password** and **SAVE IT**
   - Click "Create User"

4. **Whitelist IP Addresses**
   - In the same security quickstart, scroll to "Where would you like to connect from?"
   - Click "Add My Current IP Address"
   - **IMPORTANT**: Also click "Add a Different IP Address"
   - Enter: `0.0.0.0/0` (allows connections from anywhere - needed for Vercel)
   - Click "Finish and Close"

5. **Get Connection String**
   - Click "Database" in left sidebar
   - Click "Connect" button on your cluster
   - Select "Connect your application"
   - Copy the connection string (looks like):
     ```
     mongodb+srv://tiuni_admin:<password>@tiuni-cluster.xxxxx.mongodb.net/
     ```
   - **IMPORTANT**: Replace `<password>` with your actual password
   - Save this connection string - you'll need it for Vercel!

---

## 📁 STEP 2: Push Code to GitHub

### Option A: Using GitHub Website (Easiest)

1. Go to https://github.com/new
2. Repository name: `tiuni`
3. Make it Public or Private (your choice)
4. **DON'T** initialize with README (we already have one)
5. Click "Create repository"

6. **Upload your code:**
   - On your local machine, navigate to: `/app/tiuni/`
   - Compress the entire `tiuni` folder as a ZIP file
   - On GitHub, click "uploading an existing file"
   - Drag and drop your ZIP or select files
   - Click "Commit changes"

### Option B: Using Git Commands

```bash
cd /app/tiuni

# Initialize git
git init

# Add all files
git add .

# Commit
git commit -m "Initial commit - Tiuni education platform"

# Add your GitHub repo as remote
git remote add origin https://github.com/YOUR_USERNAME/tiuni.git

# Push to GitHub
git branch -M main
git push -u origin main
```

---

## 🌐 STEP 3: Deploy to Vercel

1. **Sign Up/Login to Vercel**
   - Go to: https://vercel.com/signup
   - Click "Continue with GitHub"
   - Authorize Vercel to access your GitHub account

2. **Import Project**
   - On Vercel dashboard, click "Add New..." → "Project"
   - You'll see your GitHub repositories
   - Find `tiuni` and click "Import"

3. **Configure Project**
   
   **Framework Preset**: Next.js (auto-detected) ✓
   
   **Root Directory**: `./` (keep as is)
   
   **Build Command**: `next build` (keep as is)
   
   **Output Directory**: `.next` (keep as is)
   
   **Install Command**: `yarn install` (keep as is)

4. **Add Environment Variables** (CRITICAL!)
   
   Click "Environment Variables" section and add:
   
   **Variable 1:**
   - Name: `MONGODB_URI`
   - Value: Your MongoDB connection string from Step 1
     ```
     mongodb+srv://tiuni_admin:YOUR_PASSWORD@tiuni-cluster.xxxxx.mongodb.net/
     ```
   - Environment: Production, Preview, Development (select all)
   
   **Variable 2:**
   - Name: `DB_NAME`
   - Value: `tiuni_database`
   - Environment: Production, Preview, Development (select all)

5. **Deploy!**
   - Click "Deploy"
   - Wait 2-3 minutes for deployment
   - You'll see logs streaming
   - When done, you'll see 🎉 "Congratulations"

6. **Access Your Site**
   - Click "Visit" or "Continue to Dashboard"
   - Your site URL will be: `https://tiuni-xxxxx.vercel.app`
   - Test it by clicking through all pages!

---

## 🔧 STEP 4: Test Your Deployment

Visit your Vercel URL and test:

1. **Homepage** - Select stage and goal, verify resources load
2. **Study Material** - Check filtering works
3. **Scholarships** - Verify scholarships display
4. **Talk to Expert** - Submit a test form
5. **About Us** - Check content loads

**Check Vercel Logs if issues:**
- Go to your project dashboard
- Click "Deployments"
- Click on latest deployment
- Click "View Function Logs" to see API errors

---

## 🌍 STEP 5: Custom Domain (Optional)

### If you have a domain (like tiuni.com):

1. In Vercel dashboard, go to your project
2. Click "Settings" → "Domains"
3. Enter your domain: `tiuni.com`
4. Vercel will show you DNS records to add
5. Go to your domain registrar (GoDaddy, Namecheap, etc.)
6. Add the DNS records as shown by Vercel
7. Wait 24-48 hours for DNS propagation
8. Your site will be live at `https://tiuni.com`

---

## 🔄 Future Updates (Auto-Deploy)

Good news! Every time you push to GitHub, Vercel automatically deploys:

```bash
cd /app/tiuni
# Make your changes
git add .
git commit -m "Updated scholarships data"
git push
# Vercel auto-deploys! ✨
```

---

## ⚡ Performance Tips for India

Your site is already optimized for rural India:

✅ Mobile-first design
✅ Minimal JavaScript
✅ Optimized images
✅ Fast MongoDB queries
✅ Grain texture (3% opacity, no performance cost)

**Vercel Edge Network:**
- Your site is automatically served from 100+ global locations
- Indian users get ~50ms load times from Mumbai/Bangalore edge nodes

---

## 🐛 Troubleshooting

### Build Fails
- Check if all environment variables are set correctly
- View build logs in Vercel dashboard
- Ensure MongoDB connection string doesn't have special characters (if so, URL encode them)

### Database Connection Issues
- Verify `0.0.0.0/0` is whitelisted in MongoDB Atlas
- Check connection string is correct (no spaces, correct password)
- Database name must be `tiuni_database`

### API Routes Return 500
- Check Function Logs in Vercel
- Verify MongoDB Atlas cluster is active
- Test MongoDB connection string locally first

### Images Not Loading
- Unsplash images should work automatically
- If not, check `next.config.js` has proper image domains

---

## 📊 Monitor Your App

**Vercel Analytics** (Included Free):
- Dashboard shows page views, top pages
- Speed insights for each page
- User locations

**MongoDB Atlas** (Free Monitoring):
- See database queries
- Monitor connection count
- Track data usage

---

## 💰 Cost Breakdown

**FREE Forever:**
- Vercel (Hobby tier): ✅ Free for personal projects
- MongoDB Atlas (M0 tier): ✅ 512MB storage free forever
- Next.js: ✅ Open source

**Only pay if:**
- 100GB+ bandwidth/month (unlikely for educational site)
- Need more than 512MB database (unlikely - can store 50,000+ resources)

---

## 🎉 You're Done!

Your Tiuni platform is now live and helping students!

**Share your link:**
- With schools and students
- On social media
- Education forums

**Next steps:**
- Add more resources (edit `/app/tiuni/lib/seedData.js`)
- Add Hindi language support
- Build admin panel for managing resources
- Add analytics to track popular resources

---

## 📞 Need Help?

- **Vercel Docs**: https://vercel.com/docs
- **Next.js Docs**: https://nextjs.org/docs  
- **MongoDB Atlas Support**: https://www.mongodb.com/docs/atlas/

**Common Issues:**
Check `/app/tiuni/README.md` for detailed troubleshooting

---

**Built with ❤️ for Indian students | Now live on Vercel! 🚀**
