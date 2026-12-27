# Full Stack Deployment Guide
## React Frontend + Express Backend + Nginx + PM2

---

## Table of Contents
1. [Backend Setup](#backend-setup)
2. [Frontend Setup](#frontend-setup)
3. [Nginx Configuration](#nginx-configuration)
4. [Enable & Reload Nginx](#enable--reload-nginx)
5. [PM2 Auto-Restart](#pm2-auto-restart)
6. [Testing & Debugging](#testing--debugging)

---

## Backend Setup

### Step 1: Start Backend on Local Port (Port 3000)

On your EC2 server, navigate to your backend project and start it with PM2:

```bash
pm2 start dist/server.js --name api
```

**Note:** Replace `dist/server.js` with your actual entry file. Common alternatives:
- `src/index.js` (if using plain JavaScript)
- `src/server.ts` (if compiled TypeScript)
- Any compiled output file

### Step 2: Ensure Backend Runs on Reboot

PM2 needs to be configured to auto-restart your app after server reboot:

```bash
pm2 startup
pm2 save
```

**What this does:**
- `pm2 startup` generates a systemd service that starts PM2 on boot
- `pm2 save` saves the current list of PM2 processes so they restart automatically

**Why this matters:** If your server restarts, your backend will come back online without manual intervention.

---

## Frontend Setup

### Step 3: Build React Frontend

Navigate to your frontend folder and install dependencies, then build:

```bash
npm ci
npm run build
```

**What this does:**
- `npm ci` (clean install) installs dependencies from `package-lock.json`, ensuring reproducible installs
- `npm run build` compiles your React code into a production-ready `dist/` folder (or `build/` depending on your bundler)

### Step 4: Copy Built Frontend to Server

Copy the entire `dist/` folder to a stable location on the server:

```bash
sudo mkdir -p /var/www/myapp
sudo rsync -a --delete dist/ /var/www/myapp/dist/
```

**What this does:**
- Creates the directory structure if it doesn't exist
- Uses `rsync` with `-a` to preserve file attributes and `--delete` to remove old files that are no longer in your build
- Places your React build where Nginx can serve it

---

## Nginx Configuration

### Step 5: Create Nginx Site Config

Create a new Nginx site configuration file:

```bash
sudo nano /etc/nginx/sites-available/myapp
```

Paste the following configuration (adjust `server_name` to your domain):

```nginx
server {
  listen 80;
  server_name brainly.codingthecode.in;

  root /var/www/myapp/dist;
  index index.html;

  location / {
    try_files $uri $uri/ /index.html;
  }

  location /api/ {
    proxy_pass http://127.0.0.1:3000/;
    proxy_http_version 1.1;
    proxy_set_header Host $host;
  }
}
```

**Configuration Explanation:**

| Directive | Purpose |
|-----------|---------|
| `listen 80;` | Nginx listens for HTTP traffic on port 80 |
| `server_name brainly.codingthecode.in;` | Respond to this domain name |
| `root /var/www/myapp/dist;` | Serve static files from the React build folder |
| `index index.html;` | Default file to serve when a folder is requested |
| `location / { try_files ... }` | For React SPA routing: if file doesn't exist, serve `index.html` |
| `location /api/ { proxy_pass ... }` | Forward all `/api/*` requests to Express on localhost:3000 |

---

## Enable & Reload Nginx

### Step 6: Create Symlink to Enable Site

Enable this configuration by creating a symlink:

```bash
sudo ln -s /etc/nginx/sites-available/myapp /etc/nginx/sites-enabled/myapp
```

If you get "File exists" error, remove the old one first:

```bash
sudo rm -f /etc/nginx/sites-enabled/myapp
sudo ln -s /etc/nginx/sites-available/myapp /etc/nginx/sites-enabled/myapp
```

**Why symlinks?** On Debian/Ubuntu, `sites-enabled/` contains symlinks to active configs in `sites-available/`. This lets you easily enable/disable sites without deleting config files.

### Step 7: Validate & Reload Configuration

Test your Nginx syntax:

```bash
sudo nginx -t
```

Expected output: `nginx: configuration file test is successful`

If errors, fix them in `/etc/nginx/sites-available/myapp` and test again.

Reload Nginx to apply changes:

```bash
sudo systemctl reload nginx
```

---

## PM2 Auto-Restart

### Step 8: Verify PM2 Status

Check that your backend is running:

```bash
pm2 status
```

You should see your process (e.g., `brainly-backend`) with `online` status.

Monitor logs:

```bash
pm2 logs brainly-backend --lines 50
```

Look for messages like "Server started and listening at http://localhost:3000".

---

## Testing & Debugging

### Step 9: Test API Route from Server

On the server, test the backend directly:

```bash
curl -i http://127.0.0.1:3000/v1/health-check
```

This bypasses Nginx to confirm Express is listening.

### Step 10: Test Via Nginx Proxy

Test the proxy path:

```bash
curl -i http://localhost/api/v1/health-check
```

This simulates a browser request through Nginx.

### Step 11: Test from Browser

Visit your domain in a browser (from your laptop, not the server):

```
https://brainly.codingthecode.in/
```

Open DevTools â†’ Network tab and try making a request to `/api/v1/health-check`. You should see a successful response.

---

## Path Routing: Critical Detail

**Frontend â†’ Nginx â†’ Express path flow:**

```
Browser Request: /api/v1/health-check
    â†“
Nginx location /api/ { proxy_pass http://127.0.0.1:3000/; }
(Strips /api/, forwards /v1/health-check)
    â†“
Express Route: GET /v1/health-check
(Must match the path AFTER /api/ is stripped)
```

**If routes don't align:**
- Express has `/api/v1/health-check` but Nginx strips `/api/` â†’ Express sees `/v1/health-check` â†’ 404 error
- Fix: Either remove `/api` from Express routes OR change Nginx to `proxy_pass http://127.0.0.1:3000/api/;`

---

## Common Issues & Fixes

### Issue: `ERR_CONNECTION_REFUSED` on `/api` calls

**Cause:** Nginx can't reach Express backend.

**Check:**
```bash
pm2 status                                    # Is backend running?
sudo ss -lntp | grep :3000                   # Is something listening on 3000?
curl http://127.0.0.1:3000/v1/health-check   # Can server reach backend?
```

**Fix:** Restart backend or check the port in your Nginx config.

### Issue: Nginx test fails with `[emerg] ... No such file or directory`

**Cause:** Symlink points to non-existent config file.

**Check:**
```bash
ls -l /etc/nginx/sites-available/myapp        # Does the real file exist?
sudo nginx -t                                  # What's the exact error?
```

**Fix:** Ensure `/etc/nginx/sites-available/myapp` exists and contains valid config.

### Issue: Static React routes return 404

**Cause:** Nginx not falling back to `index.html` for SPA routes.

**Check:** Nginx config has `try_files $uri $uri/ /index.html;`

### Issue: Nginx reloads but changes don't apply

**Cause:** Config has syntax errors, reload silently fails.

**Fix:** Always run `sudo nginx -t` before reload.

---

## Quick Reference: Command Checklist

```bash
# Backend
pm2 start dist/server.js --name api
pm2 startup
pm2 save
pm2 status
pm2 logs api

# Frontend Build & Deploy
npm ci
npm run build
sudo mkdir -p /var/www/myapp
sudo rsync -a --delete dist/ /var/www/myapp/dist/

# Nginx Config
sudo nano /etc/nginx/sites-available/myapp
sudo ln -s /etc/nginx/sites-available/myapp /etc/nginx/sites-enabled/myapp
sudo nginx -t
sudo systemctl reload nginx
sudo systemctl status nginx

# Testing
curl http://127.0.0.1:3000/v1/health-check      # Direct backend test
curl http://localhost/api/v1/health-check        # Via Nginx
curl -i https://brainly.codingthecode.in/api/v1/health-check  # From internet
```

---

## File Locations Summary

| File/Directory | Purpose |
|----------------|---------|
| `/etc/nginx/sites-available/myapp` | Actual Nginx config file |
| `/etc/nginx/sites-enabled/myapp` | Symlink to enable the site |
| `/var/www/myapp/dist/` | React build files served by Nginx |
| `dist/server.js` (on server) | Compiled Express backend (started by PM2) |

---

## Next Steps

1. **SSL/HTTPS:** Use Certbot to get a free SSL certificate from Let's Encrypt
2. **Auto-deploy:** Set up GitHub Actions or CI/CD to rebuild and redeploy on push
3. **Monitoring:** Use PM2+ or other tools to monitor uptime and performance
4. **Environment:** Keep sensitive values in `.env` files, never hardcoded

---

**Document Version:** 1.0  
**Last Updated:** December 29, 2025  
**Author:** Full Stack Deployment 