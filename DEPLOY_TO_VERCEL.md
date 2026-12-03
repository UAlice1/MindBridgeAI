# 🚀 Deploy YourVoice to Vercel

## Quick Start (5 Minutes)

### Step 1: Push to GitHub
Your code is already at: `https://github.com/UAlice1/YourVoiceA.git`

Make sure the latest changes are pushed:
```bash
git add .
git commit -m "Ready for deployment"
git push yourvoice feature/yourvoice-ui:main
```

### Step 2: Deploy to Vercel

1. **Go to**: https://vercel.com
2. **Sign in** with GitHub
3. Click **"Add New Project"**
4. **Import** your repository: `YourVoiceA`
5. Vercel will auto-detect it's a Vite app

### Step 3: Configure Environment Variables

In the Vercel project settings, add these environment variables:

| Variable Name | Value |
|--------------|-------|
| `VITE_GROQ_API_KEY` | Your Groq API key (starts with `gsk_`) |
| `VITE_HUGGINGFACE_API_KEY` | Your HuggingFace token (starts with `hf_`) |
| `DATABASE_URL` | Your Neon PostgreSQL connection string |
| `JWT_SECRET` | A secure random string for JWT signing |
| `PORT` | `3001` |
| `NODE_ENV` | `production` |

**Note**: Get the actual values from your local `.env` file

### Step 4: Deploy Settings

- **Framework Preset**: Vite
- **Build Command**: `npm run build`
- **Output Directory**: `dist`
- **Install Command**: `npm install`

### Step 5: Deploy!

Click **"Deploy"** and wait 2-3 minutes.

You'll get a URL like: `https://your-voice-a.vercel.app`

## ✅ Testing After Deployment

1. Visit your Vercel URL
2. Test the AI Chat feature
3. Test the AI Therapist feature
4. Try user registration/login

## 🔧 Troubleshooting

### AI Not Working?
- Check environment variables are set correctly in Vercel
- Make sure variable names start with `VITE_` for frontend
- Redeploy after adding variables

### Database Errors?
- Verify `DATABASE_URL` is correct
- Check Neon database is active

### Build Fails?
- Check the build logs in Vercel
- Make sure all dependencies are in `package.json`

## 📱 Custom Domain (Optional)

After deployment works:
1. Go to Vercel Project → Settings → Domains
2. Add your custom domain
3. Update DNS records as instructed

---

**Need help?** Check the Vercel docs: https://vercel.com/docs
