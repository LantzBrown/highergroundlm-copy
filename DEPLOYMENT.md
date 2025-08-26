# Deployment Guide for Higher Ground Lawn Management Website

This is a static website that can be deployed to various hosting platforms. Below are instructions for the most popular options.

## 🚀 Quick Deploy Options

### Option 1: Netlify (Recommended)

1. **Via Netlify CLI:**
   ```bash
   # Install Netlify CLI
   npm install -g netlify-cli
   
   # Login to Netlify
   netlify login
   
   # Deploy from project root
   netlify deploy --prod
   ```

2. **Via Netlify Dashboard:**
   - Go to [netlify.com](https://netlify.com)
   - Click "New site from Git" or drag & drop your project folder
   - The `netlify.toml` file will automatically configure the deployment

### Option 2: Vercel

1. **Via Vercel CLI:**
   ```bash
   # Install Vercel CLI
   npm install -g vercel
   
   # Deploy from project root
   vercel --prod
   ```

2. **Via Vercel Dashboard:**
   - Go to [vercel.com](https://vercel.com)
   - Import your project
   - The `vercel.json` file will handle the configuration

### Option 3: GitHub Pages

1. Push your code to a GitHub repository
2. Go to repository Settings → Pages
3. Select source branch (usually `main` or `master`)
4. Your site will be available at `https://yourusername.github.io/repository-name`

### Option 4: Firebase Hosting

1. **Setup:**
   ```bash
   # Install Firebase CLI
   npm install -g firebase-tools
   
   # Login to Firebase
   firebase login
   
   # Initialize Firebase in your project
   firebase init hosting
   ```

2. **Configure firebase.json:**
   ```json
   {
     "hosting": {
       "public": ".",
       "ignore": [
         "firebase.json",
         "**/.*",
         "**/node_modules/**"
       ],
       "rewrites": [
         {
           "source": "/lawn-aeration-dallas-tx",
           "destination": "/lawn-aeration-dallas-tx/index.html"
         },
         {
           "source": "**",
           "destination": "/index.html"
         }
       ]
     }
   }
   ```

3. **Deploy:**
   ```bash
   firebase deploy
   ```

## 📁 Project Structure

```
.
├── index.html              # Main homepage
├── netlify.toml            # Netlify configuration
├── vercel.json             # Vercel configuration
├── lawn-aeration-dallas-tx/
│   └── index.html          # Service page
├── wp-content/             # WordPress assets
├── wp-includes/            # WordPress includes
├── css/                    # Stylesheets and assets
└── [other directories]     # Additional cached content
```

## ⚙️ Configuration Details

### Netlify Configuration (`netlify.toml`)
- Handles URL redirects for clean URLs
- Sets up security headers
- Configures caching for static assets
- Supports WordPress-style URL structure

### Vercel Configuration (`vercel.json`)
- Routes configuration for SPA-like behavior
- Security headers implementation
- Static asset optimization
- Clean URL support

## 🔧 Local Development

To test locally before deployment:

```bash
# Using Python (if installed)
python3 -m http.server 8000

# Using Node.js (if installed)
npx serve .

# Using PHP (if installed)
php -S localhost:8000
```

Then visit `http://localhost:8000`

## 🌐 Custom Domain Setup

### For Netlify:
1. Go to Site Settings → Domain Management
2. Add your custom domain
3. Update your DNS records as instructed

### For Vercel:
1. Go to Project Settings → Domains
2. Add your custom domain
3. Configure DNS records as shown

## 📝 Notes

- This is a static site with no server-side processing required
- All external dependencies are already included or referenced via CDN
- The site includes WordPress-style structure but is fully static
- Some external resources may not load in local development due to CORS policies

## 🆘 Troubleshooting

**Issue: External fonts/resources not loading**
- This is normal for locally downloaded sites
- Resources will load properly when deployed to a public URL

**Issue: 404 errors on subpages**
- Ensure your hosting platform supports the redirect rules
- Check that configuration files (`netlify.toml` or `vercel.json`) are properly set up

**Issue: Slow loading**
- Enable gzip compression on your hosting platform
- Consider using a CDN for better global performance