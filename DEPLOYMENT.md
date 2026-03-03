# CreditLens - Railway Deployment Guide

## Prerequisites
- GitHub account with the repository pushed
- Railway account (free tier available at https://railway.app)

## Step-by-Step Deployment

### 1. Create Railway Account
- Go to https://railway.app
- Sign up with GitHub (recommended)
- Authorize Railway to access your repositories

### 2. Create New Project
- Click "New Project" on Railway dashboard
- Select "Deploy from GitHub repo"
- Choose `anjali04853/CreditLens`
- Confirm deployment

### 3. Configure Environment Variables
Railway will automatically detect the project. Add these environment variables:

**In Railway Dashboard → Project Settings → Variables:**

```
NODE_ENV=production
PORT=5001
CORS_ORIGIN=https://your-railway-domain.railway.app
FRONTEND_URL=https://your-railway-domain.railway.app
```

### 4. Build & Deploy
- Railway will automatically:
  - Install dependencies
  - Build the React frontend (`npm run build`)
  - Start the server (`npm run start:prod`)

### 5. Access Your App
- Railway will provide a public URL
- Your app will be live at: `https://your-railway-domain.railway.app`

## What Happens During Deployment

1. **Build Phase:**
   - Installs frontend dependencies
   - Builds React app to `/dist` folder
   - Installs backend dependencies

2. **Deploy Phase:**
   - Starts Node.js server on port 5001
   - Server serves React app from `/dist`
   - API routes available at `/api/*`

3. **Runtime:**
   - Frontend served as static files
   - Backend API handles requests
   - Data stored in JSON files (persistent volume)

## Project Structure for Deployment

```
creditlens/
├── dist/                    # Built React app (created during build)
├── server/                  # Node.js backend
│   ├── index.js            # Main server file
│   ├── routes/             # API routes
│   ├── services/           # Business logic
│   └── data/               # JSON data files
├── src/                    # React source code
├── package.json            # Root dependencies
├── server/package.json     # Server dependencies
├── railway.json            # Railway config
├── Procfile                # Process file
└── vite.config.js          # Vite config
```

## Troubleshooting

### Build Fails
- Check that all dependencies are in `package.json`
- Ensure `npm run build` works locally
- Check Railway logs for specific errors

### App Not Loading
- Verify `NODE_ENV=production` is set
- Check that `dist/` folder is created
- Ensure CORS_ORIGIN is set correctly

### API Not Working
- Check backend logs in Railway dashboard
- Verify environment variables are set
- Ensure port 5001 is not blocked

### Data Not Persisting
- Railway provides persistent volumes by default
- Data in `/server/data/` folder is preserved
- Check file permissions if issues occur

## Monitoring

### View Logs
- Go to Railway Dashboard → Project → Deployments
- Click on active deployment
- View real-time logs

### Check Health
- Visit: `https://your-domain.railway.app/api/health`
- Should return: `{"status":"ok","message":"CreditLens API is running"}`

## Scaling

### Increase Resources
- Railway Dashboard → Project Settings
- Adjust CPU and Memory allocation
- Restart deployment

### Multiple Instances
- Railway can auto-scale based on load
- Configure in project settings

## Custom Domain

1. Go to Railway Dashboard → Project Settings
2. Add custom domain
3. Update DNS records with Railway's nameservers
4. Wait for DNS propagation (5-30 minutes)

## Rollback

If deployment fails:
1. Railway Dashboard → Deployments
2. Select previous successful deployment
3. Click "Redeploy"

## Environment Variables Reference

| Variable | Value | Required |
|----------|-------|----------|
| NODE_ENV | production | Yes |
| PORT | 5001 | Yes |
| CORS_ORIGIN | Your Railway domain | Yes |
| FRONTEND_URL | Your Railway domain | No |

## Performance Tips

1. **Caching:** Railway caches dependencies automatically
2. **Build Optimization:** Vite already optimizes the build
3. **Database:** Consider upgrading to PostgreSQL for production
4. **CDN:** Railway includes CDN for static files

## Security Checklist

- [ ] Set `NODE_ENV=production`
- [ ] Configure CORS_ORIGIN correctly
- [ ] Use HTTPS (Railway provides free SSL)
- [ ] Rotate sensitive data regularly
- [ ] Monitor logs for errors
- [ ] Keep dependencies updated

## Support

- Railway Docs: https://docs.railway.app
- GitHub Issues: https://github.com/anjali04853/CreditLens/issues
- Email: support@creditlens.in

## Next Steps

1. Push this deployment guide to GitHub
2. Create Railway account
3. Connect GitHub repository
4. Set environment variables
5. Deploy and monitor

---

**Deployment Status:** Ready for Railway ✅

**Estimated Deploy Time:** 5-10 minutes

**Estimated Monthly Cost:** $5-10 (Railway free tier + paid as needed)
