# Deployment Guide

Deploy your ProDev application to the web for free using Vercel or Netlify.

## Option 1: Deploy to Vercel (Recommended)

Vercel is created by the team behind Next.js and Vite. It's perfect for React apps!

### Prerequisites
- GitHub account (free at https://github.com)
- Your code pushed to GitHub

### Steps

1. **Push Your Code to GitHub**
   ```bash
   git init
   git add .
   git commit -m "Initial commit"
   git branch -M main
   git remote add origin https://github.com/YOUR_USERNAME/multipage-react-app.git
   git push -u origin main
   ```

2. **Sign Up for Vercel**
   - Go to https://vercel.com/signup
   - Click "Continue with GitHub"
   - Authorize Vercel to access your GitHub account

3. **Create New Project**
   - Click "New Project"
   - Find and select your `multipage-react-app` repository
   - Click "Import"

4. **Configure Project**
   - Framework: Vite (should be auto-detected)
   - Build Command: `npm run build` (should be pre-filled)
   - Output Directory: `dist` (should be pre-filled)
   - Click "Deploy"

5. **Wait for Deployment**
   - Vercel will build and deploy your app
   - You'll see a progress indicator
   - Once complete, you'll get a live URL (e.g., `https://myapp.vercel.app`)

6. **Your App is Live! 🎉**
   - Visit your URL
   - Share it with friends and family
   - Every push to main branch auto-deploys

### Custom Domain (Optional)
- In Vercel dashboard, go to Settings → Domains
- Add your custom domain (you need to own it)
- Follow DNS setup instructions

---

## Option 2: Deploy to Netlify

Netlify is another great option with an easy drag-and-drop interface.

### Method A: Automatic Deployment with GitHub

1. **Push Your Code to GitHub**
   - Same steps as Vercel above

2. **Sign Up for Netlify**
   - Go to https://netlify.com
   - Click "Sign up"
   - Choose "GitHub"
   - Authorize Netlify

3. **Deploy New Site**
   - Click "New site from Git"
   - Choose GitHub provider
   - Select your repository

4. **Configure Build Settings**
   - Build command: `npm run build`
   - Publish directory: `dist`
   - Click "Deploy site"

5. **Done!**
   - Netlify builds and deploys automatically
   - Your site is live at a Netlify URL

### Method B: Manual Deployment (Drag & Drop)

1. **Create Production Build Locally**
   ```bash
   npm run build
   ```

2. **Go to Netlify**
   - Visit https://netlify.com
   - Sign up or log in

3. **Deploy**
   - Drag and drop the `dist` folder onto Netlify
   - Your site is instantly live!

4. **Update Your Build**
   - Generate new build: `npm run build`
   - Drag the new `dist` folder to update

---

## Deployment Checklist

- [ ] All pages working correctly locally
- [ ] No console errors when running `npm run build`
- [ ] dist folder created successfully
- [ ] GitHub repository created (for Vercel/Netlify auto-deploy)
- [ ] Connected to Vercel or Netlify
- [ ] Deploy successful
- [ ] Live URL working
- [ ] All pages accessible on live site
- [ ] Responsive design works on mobile

## Verifying Your Deployment

1. **Test All Pages**
   - Home page
   - About page
   - Products page
   - Product detail page
   - Contact page
   - Contact form submission

2. **Check Responsiveness**
   - Use browser DevTools (F12)
   - Test mobile device view
   - Try different screen sizes

3. **Check Performance**
   - Visit https://pagespeed.web.dev
   - Enter your live URL
   - Review performance score

## Updating Your Live Site

### Vercel (Auto)
- Just push changes to GitHub main branch
- Vercel automatically rebuilds and deploys

### Netlify with GitHub (Auto)
- Just push changes to GitHub
- Netlify automatically rebuilds and deploys

### Netlify Manual (Drag & Drop)
1. Make local changes
2. Run `npm run build`
3. Drag new `dist` folder to Netlify
4. Site updates within seconds

## Troubleshooting Deployments

### Build Failed
- Check build logs in your dashboard
- Verify `npm run build` works locally
- Ensure all dependencies are in package.json

### Page Not Found on Subpages
- Verify `vercel.json` or `netlify.toml` exists
- Check routing configuration
- These files ensure React Router works correctly

### Styling Issues on Live Site
- Check that all CSS files are imported
- Verify relative paths in imports
- Check browser console for CSS load errors

### API Calls Failing
- If using external APIs, check CORS settings
- Consider environment variables for API keys
- Use `.env` files for sensitive data (don't commit to GitHub)

## Environment Variables (Optional)

If you need to store sensitive data like API keys:

1. **Create .env file locally**
   ```
   VITE_API_KEY=your_key_here
   ```

2. **Access in code**
   ```javascript
   const apiKey = import.meta.env.VITE_API_KEY;
   ```

3. **Add to Vercel/Netlify**
   - In dashboard, go to Settings → Environment Variables
   - Add each variable
   - Redeploy

## Performance Tips

1. **Image Optimization**
   - Compress images before adding
   - Use next-gen formats (WebP)

2. **Code Splitting**
   - Already handled by Vite
   - Large apps might split routes

3. **Caching**
   - Vercel/Netlify handle this automatically
   - Browser caches assets by default

## Custom Domain Setup

### Vercel
1. Go to project Settings
2. Click Domains
3. Add domain
4. Follow DNS instructions from your domain registrar

### Netlify
1. Go to Site Settings
2. Domain management
3. Add domain
4. Update DNS records

---

## Popular Domain Registrars

- Namecheap
- GoDaddy
- Google Domains
- Route53 (AWS)

## Keep Your Site Secure

- Use HTTPS (automatic on both services)
- Don't commit `.env` files to GitHub
- Update dependencies regularly
- Review access permissions

## Support Resources

- **Vercel Docs**: https://vercel.com/docs
- **Netlify Docs**: https://docs.netlify.com
- **GitHub Help**: https://docs.github.com

---

## Congratulations! 🚀

Your app is now live on the internet! 

Share your URL with friends, add it to your portfolio, and keep building amazing things!

---

**Questions?** Check the troubleshooting section or consult the documentation links above.
