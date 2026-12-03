# 🚀 YourVoice AI - Hosting Quick Reference Card

**Print this out and keep it handy!**

---

## 📋 Deployment Checklist

```
□ Code pushed to GitHub
□ Frontend deployed to Vercel
□ Backend deployed to Railway  
□ Database connected (Neon)
□ Environment variables set
□ Site tested and working
□ Monitoring enabled
□ URLs documented
```

---

## 🔗 Important URLs

| Service | URL | Purpose |
|---------|-----|---------|
| **Live Site** | `https://yourvoice-ai-_____.vercel.app` | Your users go here |
| **API** | `https://yourvoice-api.up.railway.app` | Backend endpoint |
| **Database** | Neon Dashboard | Manage data |
| **Vercel Dashboard** | https://vercel.com/dashboard | Manage frontend |
| **Railway Dashboard** | https://railway.app/dashboard | Manage backend |

---

## 🔑 Environment Variables

### Frontend (Vercel)

```env
VITE_GROQ_API_KEY=gsk_xxxxx
VITE_HUGGINGFACE_API_KEY=hf_xxxxx
VITE_API_URL=https://yourvoice-api.up.railway.app
```

### Backend (Railway)

```env
DATABASE_URL=postgresql://[neon-connection-string]
JWT_SECRET=[your-random-secret]
PORT=3001
NODE_ENV=production
```

---

## ⚡ Common Commands

### Redeploy Frontend
```bash
vercel --prod
```

### View Logs
```bash
# Vercel
vercel logs

# Railway (use dashboard)
# railway.app → Project → View Logs
```

### Update Environment Variable
```bash
# Add new variable
vercel env add VARIABLE_NAME production

# Remove variable
vercel env rm VARIABLE_NAME production
```

---

## 🐛 Quick Fixes

### Site Not Loading?
1. Check Vercel deployment status
2. Check environment variables are set
3. Redeploy: `vercel --prod`

### AI Not Responding?
1. Check VITE_GROQ_API_KEY is set in Vercel
2. Check API key is valid at console.groq.com
3. Redeploy after adding key

### Backend Error?
1. Check Railway logs
2. Verify DATABASE_URL is correct
3. Check PORT is set to 3001
4. Restart: Railway dashboard → Restart

### Database Connection Failed?
1. Check Neon dashboard
2. Verify DATABASE_URL in Railway
3. Must include `?sslmode=require` at end
4. Test with: `npx prisma studio`

---

## 📊 Monitor Your App

### Uptime Monitoring
- **UptimeRobot**: https://uptimerobot.com
- Add: Frontend URL + Backend URL
- Get email alerts if down

### Usage Tracking
- **Vercel Analytics**: Enable in dashboard
- **Railway Metrics**: Check Usage tab
- **Neon Stats**: Check database dashboard

---

## 💰 Cost Overview

| Service | Free Tier | Paid |
|---------|-----------|------|
| **Vercel** | 100GB/mo | $20/mo |
| **Railway** | $5 credit | $20/mo |
| **Neon** | 10GB storage | $19/mo |
| **Domain** | - | $12/year |

**Total Free: $0/month** ✅  
**Paid if scaling: ~$50/month**

---

## 🆘 Support Contacts

### Vercel
- Docs: https://vercel.com/docs
- Discord: https://vercel.com/discord
- Email: support@vercel.com

### Railway
- Docs: https://docs.railway.app
- Discord: https://discord.gg/railway
- Email: hello@railway.app

### Neon
- Docs: https://neon.tech/docs
- Discord: https://discord.gg/neon
- Email: support@neon.tech

---

## 🔄 Deployment Workflow

```
1. Make changes locally
   ↓
2. Test: npm run dev
   ↓
3. Commit: git commit -m "message"
   ↓
4. Push: git push
   ↓
5. Auto-deploy on Vercel ✅
   ↓
6. Test live site
```

---

## 📱 Testing Checklist

```
□ Homepage loads
□ Language toggle (EN ↔ RW)
□ Text chat works
□ Voice chat works (allow mic)
□ Anonymous ID shows
□ Chat history saves
□ Crisis detection triggers
□ Emergency contacts display
□ Mobile responsive
□ No console errors
```

---

## 🎯 Performance Targets

| Metric | Target | Monitor |
|--------|--------|---------|
| Page Load | <3s | Vercel Analytics |
| AI Response | <5s | User feedback |
| Uptime | >99% | UptimeRobot |
| Error Rate | <1% | Console logs |

---

## 📞 Emergency Contacts (Rwanda)

**Always keep these updated in your app:**

- 🚨 Emergency: **112**
- 👮 GBV Hotline: **3512**
- 🏥 Caraes Ndera: **+250 788 386 200**
- 🆘 Isange CHUK: **+250 788 386 200**

---

## 🔐 Security Checklist

```
□ HTTPS enabled (green padlock)
□ API keys in environment variables
□ DATABASE_URL not exposed
□ JWT_SECRET is random/secure
□ CORS properly configured
□ No sensitive data in git
□ .env in .gitignore
□ Regular dependency updates
```

---

## 🚀 Launch Announcement Template

```
🎉 Introducing YourVoice AI 🇷🇼

Mental health support, available 24/7:
✓ Anonymous & private
✓ Text & voice chat
✓ English & Kinyarwanda
✓ Crisis detection
✓ Free to use

Try it: [Your URL]

#MentalHealth #Rwanda #AI
```

---

## 📅 Maintenance Schedule

### Daily
- Check uptime status
- Review error logs
- Monitor user feedback

### Weekly
- Update dependencies
- Review analytics
- Test all features

### Monthly
- Security audit
- Database backup check
- Performance review
- Feature planning

---

## 🎓 Useful Resources

### Learning
- Vercel Docs: https://vercel.com/docs
- Railway Guides: https://docs.railway.app
- React Docs: https://react.dev
- Prisma Guide: https://prisma.io/docs

### Community
- Dev.to: https://dev.to
- Stack Overflow: https://stackoverflow.com
- Reddit r/webdev: https://reddit.com/r/webdev

---

## 📊 Success Metrics

Track these after launch:

```
Week 1:
□ 10 users
□ 50 conversations
□ 0 downtime
□ Positive feedback

Month 1:
□ 100 users
□ 500 conversations
□ 1 NGO partnership
□ 99% uptime

Month 3:
□ 500 users
□ 3,000 conversations
□ 3+ NGO partnerships
□ Feature requests collected
```

---

## 🌟 Platform Info

**Project:** YourVoice AI  
**Mission:** Mental health support for Rwanda  
**Tech:** React + Express + PostgreSQL + Groq AI  
**Launch Date:** _______________  
**Version:** 2.0  

---

## ✅ Post-Launch Tasks

```
Immediate:
□ Document all URLs
□ Test on mobile
□ Share with 5 people
□ Monitor for errors

Week 1:
□ Set up monitoring
□ Add custom domain
□ Create social media
□ Contact 2 NGOs

Month 1:
□ Collect feedback
□ Analyze usage
□ Plan improvements
□ Present to partners
```

---

## 🎉 You're Live!

**Deployment Date:** _______________

**Live URLs:**
- Frontend: ___________________________
- Backend: ___________________________

**First User:** _______________

**Team:** _______________

**Impact Goal:** Help 1,000 people in Year 1

---

**Keep this card handy for quick reference!** 💚

**Questions? Check HOSTING_GUIDE.md for detailed instructions.**
