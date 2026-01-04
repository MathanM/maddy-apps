# Deployment Guide - Hostinger

This guide will walk you through deploying your Angular application to Hostinger hosting.

## Step-by-Step Guide

### Step 1: Build for Production
```bash
npm run build:prod
```
This creates optimized production files in the `dist/maddy-apps/browser` directory and automatically copies the `.htaccess` file to the output folder.

**Note:** The `build:prod` script runs the production build and copies `.htaccess` in one command. Alternatively, you can use `npm run build` and manually copy the `.htaccess` file.

### Step 2: Access Hostinger File Manager
1. Log in to your Hostinger account
2. Go to **hPanel** (Hostinger Control Panel)
3. Navigate to **Files** → **File Manager**
4. Open your domain's `public_html` folder (or `www` folder if you're using a subdomain)

### Step 3: Upload Files
1. **Delete existing files** in `public_html` (if any) - be careful not to delete important files
2. Navigate to your local project: `dist/maddy-apps/browser/`
3. **Select all files and folders** inside `dist/maddy-apps/browser/`
4. Upload them to `public_html` using one of these methods:
   - **File Manager**: Click "Upload" button and drag & drop files
   - **FTP Client** (FileZilla, WinSCP): Connect via FTP and upload files

### Step 4: Configure .htaccess for Angular Routing
Since Angular is a Single Page Application (SPA), you need to configure URL rewriting so all routes work correctly.

1. In Hostinger File Manager, go to `public_html`
2. Create a new file named `.htaccess` (note the dot at the beginning)
3. Add the following content:

```apache
<IfModule mod_rewrite.c>
  RewriteEngine On
  RewriteBase /
  RewriteRule ^index\.html$ - [L]
  RewriteCond %{REQUEST_FILENAME} !-f
  RewriteCond %{REQUEST_FILENAME} !-d
  RewriteRule . /index.html [L]
</IfModule>
```

4. Save the file

**Note:** The `.htaccess` file is automatically copied to `dist/maddy-apps/browser/.htaccess` when you run `npm run build:prod`, so you don't need to create it manually if you upload all files.

### Step 5: Verify Deployment
1. Visit your domain in a browser (e.g., `https://yourdomain.com`)
2. Test all routes:
   - Home: `https://yourdomain.com/`
   - Apps: `https://yourdomain.com/apps`
   - Info: `https://yourdomain.com/info`
   - Contact: `https://yourdomain.com/contact`

### Step 6: Enable HTTPS (Recommended)
1. In Hostinger hPanel, go to **SSL** section
2. Enable **Free SSL** (Let's Encrypt) for your domain
3. Wait a few minutes for SSL to activate
4. Your site will be accessible via `https://`

## Troubleshooting

**Issue: 404 errors on direct route access**
- Solution: Make sure `.htaccess` file is created and contains the rewrite rules

**Issue: Files not showing up**
- Solution: Clear browser cache and check file permissions in File Manager

**Issue: Styles not loading**
- Solution: Verify all files from `dist/maddy-apps/browser/` are uploaded, including the `styles-*.css` file

**Issue: Need to update the site**
- Solution: Rebuild with `npm run build:prod` and re-upload files from `dist/maddy-apps/browser/` to `public_html`

## Alternative: Using FTP Client

If you prefer using an FTP client:

1. **Get FTP credentials** from Hostinger hPanel → **FTP Accounts**
2. **Connect** using FileZilla or similar:
   - Host: `ftp.yourdomain.com` or IP address
   - Username: Your FTP username
   - Password: Your FTP password
   - Port: 21 (or 22 for SFTP)
3. **Navigate** to `public_html` folder
4. **Upload** all files from `dist/maddy-apps/browser/` to `public_html/`
5. The `.htaccess` file should already be included if you used `npm run build:prod`

## File Structure After Deployment

Your `public_html` should contain:
```
public_html/
├── .htaccess
├── index.html
├── main-*.js
├── styles-*.css
└── (other Angular build files)
```

## Quick Deployment Checklist

- [ ] Build production files (`npm run build:prod`)
- [ ] Access Hostinger File Manager
- [ ] Upload all files from `dist/maddy-apps/` to `public_html/`
- [ ] Verify `.htaccess` file is uploaded
- [ ] Test website and all routes
- [ ] Enable SSL certificate
- [ ] Clear browser cache if needed

