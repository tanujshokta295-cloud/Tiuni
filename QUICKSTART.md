# ⚡ QUICK START GUIDE

## Your Next.js App Location
```
/app/tiuni/
```

## 3-Minute Vercel Deploy

### 1️⃣ MongoDB Setup (2 min)
- https://mongodb.com/cloud/atlas → Sign Up (Free)
- Create M0 cluster → Create user → Save password
- Add IP: `0.0.0.0/0`
- Copy connection string:
  ```
  mongodb+srv://user:PASSWORD@cluster.mongodb.net/
  ```

### 2️⃣ Push to GitHub (30 sec)
- https://github.com/new → Create repo `tiuni`
- Upload `/app/tiuni/` folder as ZIP

### 3️⃣ Deploy on Vercel (30 sec)
- https://vercel.com → Connect GitHub
- Import `tiuni` repo
- Add environment variables:
  - `MONGODB_URI` = your connection string
  - `DB_NAME` = `tiuni_database`
- Click Deploy ✨

### 4️⃣ Done!
Your site is live at: `https://tiuni-xxxxx.vercel.app`

---

## Environment Variables (Copy-Paste Ready)

```env
MONGODB_URI=mongodb+srv://YOUR_USERNAME:YOUR_PASSWORD@YOUR_CLUSTER.mongodb.net/
DB_NAME=tiuni_database
```

---

## File Structure
```
/app/tiuni/
├── app/              # All pages & API routes
├── components/       # Reusable components
├── lib/             # MongoDB & seed data
├── public/          # Static files
├── .env.local       # Local dev environment
└── README.md        # Full documentation
```

---

## Test Locally (Optional)
```bash
cd /app/tiuni
yarn install
yarn dev
# Open http://localhost:3000
```

---

## Need Detailed Instructions?
See: `/app/tiuni/VERCEL_DEPLOYMENT.md`

---

## Auto-Deploy Future Updates
```bash
cd /app/tiuni
# Make changes
git add .
git commit -m "Your update"
git push
# Vercel auto-deploys!
```

---

**That's it! Your education platform is production-ready! 🎓**
