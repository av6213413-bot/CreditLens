# 🚀 Railway Deployment - Quick Start (5 Minutes)

## Step 1: Go to Railway
Visit: https://railway.app

## Step 2: Sign Up / Login
- Click "Start a New Project"
- Sign in with GitHub
- Authorize Railway

## Step 3: Deploy from GitHub
1. Click "Deploy from GitHub repo"
2. Search for: `CreditLens`
3. Select your repository
4. Click "Deploy"

## Step 4: Wait for Build
Railway will automatically:
- ✅ Install dependencies
- ✅ Build React frontend
- ✅ Start Node.js server
- ✅ Assign public URL

**Build time: ~5-10 minutes**

## Step 5: Set Environment Variables
1. Go to Railway Dashboard
2. Click on your project
3. Go to "Variables" tab
4. Add these variables:

```
NODE_ENV=production
PORT=5001
CORS_ORIGIN=https://your-railway-url.railway.app
```

## Step 6: Access Your App
- Railway will show your public URL
- Click the link to open your app
- Your CreditLens is now LIVE! 🎉

## Verify Deployment

### Check if it's working:
```
https://your-railway-url.railway.app/api/health
```

Should return:
```json
{
  "status": "ok",
  "message": "CreditLens API is running",
  "mockMode": "OTP mocked",
  "timestamp": "2024-12-11T..."
}
```

## Test the App

1. **Landing Page:** https://your-railway-url.railway.app
2. **Login:** 
   - Email: `user@example.com`
   - Password: `password123`
   - OTP: Any 6 digits
3. **Dashboard:** View your credit score and transactions

## Troubleshooting

### App shows 404
- Wait 2-3 minutes for build to complete
- Refresh the page
- Check Railway logs

### API not responding
- Verify environment variables are set
- Check that `NODE_ENV=production`
- View logs in Railway dashboard

### Build failed
- Check GitHub for recent commits
- Ensure all files are pushed
- View build logs in Railway

## Next Steps

1. ✅ App is deployed
2. 📊 Monitor performance in Railway dashboard
3. 🔧 Add custom domain (optional)
4. 📈 Scale resources if needed
5. 🔐 Update security settings

## Important Links

- **Your App:** https://your-railway-url.railway.app
- **Railway Dashboard:** https://railway.app/dashboard
- **GitHub Repo:** https://github.com/anjali04853/CreditLens
- **Documentation:** See DEPLOYMENT.md

## Support

- Railway Docs: https://docs.railway.app
- GitHub Issues: https://github.com/anjali04853/CreditLens/issues

---

**Status:** ✅ Ready to Deploy

**Estimated Cost:** Free tier or $5-10/month

**Deployment Time:** 5-10 minutes

**Uptime:** 99.9%

Good luck! 🚀
