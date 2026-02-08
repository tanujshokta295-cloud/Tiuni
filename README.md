# Tiuni - Free Education Platform for Indian Students

A Next.js full-stack application helping rural and semi-urban Indian students discover free learning resources and scholarships.

## Features

- 🎯 **Resource Discovery**: Find free learning materials by education stage and goals
- 📚 **28+ Curated Resources**: NCERT, NPTEL, Khan Academy, government portals
- 🎓 **10+ Scholarships**: Government scholarships with eligibility and deadlines
- 💬 **Expert Guidance**: Submit questions to experienced mentors
- 📱 **Mobile-First Design**: Optimized for low-bandwidth networks
- 🎨 **Clean Minimal UI**: Easy navigation for first-generation learners

## Tech Stack

- **Framework**: Next.js 14 (App Router)
- **Database**: MongoDB
- **Styling**: Tailwind CSS + Custom Design System
- **Forms**: React Hook Form + Zod validation
- **Icons**: Lucide React
- **Notifications**: Sonner

## Getting Started Locally

### Prerequisites

- Node.js 18+ and Yarn
- MongoDB installed locally or MongoDB Atlas account

### Installation

1. Clone the repository:
```bash
git clone <your-repo-url>
cd tiuni
```

2. Install dependencies:
```bash
yarn install
```

3. Set up environment variables:
Create a `.env.local` file in the root directory:
```env
MONGODB_URI=mongodb://localhost:27017
DB_NAME=tiuni_database
```

For MongoDB Atlas, use:
```env
MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/
DB_NAME=tiuni_database
```

4. Run the development server:
```bash
yarn dev
```

5. Open [http://localhost:3000](http://localhost:3000) in your browser.

## Deploying to Vercel

### Step 1: Push to GitHub

1. Initialize git repository (if not already done):
```bash
cd tiuni
git init
git add .
git commit -m "Initial commit - Tiuni education platform"
```

2. Create a new repository on GitHub

3. Push your code:
```bash
git remote add origin https://github.com/your-username/tiuni.git
git branch -M main
git push -u origin main
```

### Step 2: Set Up MongoDB Atlas (Free Tier)

1. Go to [MongoDB Atlas](https://www.mongodb.com/cloud/atlas)
2. Create a free account
3. Create a new cluster (M0 Free tier)
4. Create a database user:
   - Database Access → Add New Database User
   - Set username and password
   - Select "Read and write to any database"
5. Whitelist all IPs:
   - Network Access → Add IP Address
   - Click "Allow Access from Anywhere" (0.0.0.0/0)
6. Get your connection string:
   - Clusters → Connect → Connect your application
   - Copy the connection string
   - Replace `<password>` with your database user password

### Step 3: Deploy to Vercel

1. Go to [Vercel](https://vercel.com) and sign up/login with GitHub

2. Click "New Project"

3. Import your GitHub repository (tiuni)

4. Configure your project:
   - **Framework Preset**: Next.js (auto-detected)
   - **Root Directory**: `./` (default)
   - **Build Command**: `next build` (default)
   - **Output Directory**: `.next` (default)

5. **Add Environment Variables**:
   Click "Environment Variables" and add:
   ```
   MONGODB_URI=mongodb+srv://your-username:your-password@cluster.mongodb.net/
   DB_NAME=tiuni_database
   ```

6. Click "Deploy"

7. Wait for deployment to complete (usually 2-3 minutes)

8. Your site will be live at: `https://tiuni.vercel.app` (or similar)

### Step 4: Set Up Custom Domain (Optional)

1. Go to your project settings in Vercel
2. Click "Domains"
3. Add your custom domain (e.g., tiuni.com)
4. Follow Vercel's instructions to update your domain's DNS settings

## Project Structure

```
tiuni/
├── app/                      # Next.js App Router
│   ├── api/                 # API routes
│   │   ├── resources/       # Get learning resources
│   │   ├── goals/           # Get goals by stage
│   │   ├── scholarships/    # Get scholarships
│   │   └── expert-query/    # Submit expert questions
│   ├── study-material/      # Study material page
│   ├── scholarships/        # Scholarships page
│   ├── talk-to-expert/      # Expert query form
│   ├── about-us/            # About page
│   ├── layout.js            # Root layout with navigation
│   ├── page.js              # Homepage
│   └── globals.css          # Global styles
├── components/              # Reusable components
│   ├── Navigation.jsx       # Top navigation
│   └── Footer.jsx           # Footer
├── lib/                     # Utilities
│   ├── mongodb.js           # MongoDB connection
│   └── seedData.js          # Seed data (resources & scholarships)
├── public/                  # Static files
├── .env.local               # Local environment variables
├── .env.example             # Example environment file
├── next.config.js           # Next.js configuration
├── tailwind.config.js       # Tailwind configuration
└── package.json             # Dependencies
```

## Environment Variables

### Required
- `MONGODB_URI`: MongoDB connection string
- `DB_NAME`: Database name (default: tiuni_database)

## Database Collections

The app uses 3 MongoDB collections:

1. **resources**: Learning materials with stage, goal, subject filters
2. **scholarships**: Government scholarships with eligibility criteria
3. **expert_queries**: Student questions submitted via "Talk to Expert" form

Data is automatically seeded on first API call if collections are empty.

## Design System

- **Primary Color**: Forest Green (#1A4D2E) - Growth & stability
- **Secondary Color**: Terracotta (#E07A5F) - Energy & warmth
- **Fonts**: Outfit (headings), Public Sans (body)
- **Mobile-first**: Optimized for 360px+ screens

## Performance Optimizations

- Next.js Image component for optimized images
- MongoDB connection pooling
- Client-side caching with React state
- Minimal JavaScript bundle
- Grain texture (3% opacity) for visual appeal without performance cost

## Support

For issues or questions:
- Open an issue on GitHub
- Use the "Talk to Expert" form on the website

## License

MIT License - Feel free to use this project for your own educational platform!

---

Built with ❤️ for Indian students
