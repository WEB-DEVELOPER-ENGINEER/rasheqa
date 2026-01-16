### 1. **Choose a Unique Port**
The configuration uses port `3001` for Rasheqa. Verify your other app's port:
```bash
# Check what's using port 3000
sudo lsof -i :3000
sudo lsof -i :3001

# Or check PM2 processes
pm2 list
```

If port 3001 is also in use, update the upstream block in `rasheqa.conf`:
```nginx
upstream rasheqa_upstream {
    server 127.0.0.1:3002;  # Use an available port
    ...
}
```

And update your PM2 start command accordingly:
```bash
PORT=3002 pm2 start npm --name "rasheqa" -- start
```

### Step 3: Add Rate Limiting (Optional but Recommended)
Add this to `/etc/nginx/nginx.conf` inside the `http {}` block:
```nginx
# Rate limiting zone for rasheqa
limit_req_zone $binary_remote_addr zone=rasheqa_limit:10m rate=10r/s;
```

### Step 4: Test Configuration
```bash
sudo nginx -t
```

If you see errors about SSL certificates (they don't exist yet), that's expected!

### Step 5: Temporary HTTP-Only Config for SSL Setup
Before getting SSL certificates, temporarily comment out the HTTPS server block and modify the HTTP block:
```nginx
server {
    listen 80;
    listen [::]:80;
    server_name rasheqa.com www.rasheqa.com;
    
    # Temporary: proxy directly for initial setup
    location / {
        proxy_pass http://rasheqa_upstream;
        # ... (all proxy headers)
    }
    
    location /.well-known/acme-challenge/ {
        root /var/www/certbot;
        allow all;
    }
}
```

### Step 6: Create Certbot Directory
```bash
sudo mkdir -p /var/www/certbot
```

### Step 7: Reload Nginx
```bash
sudo systemctl reload nginx
```

### Step 8: Obtain SSL Certificate
```bash
sudo certbot --nginx -d rasheqa.com -d www.rasheqa.com
```

### Step 9: Restore Full Configuration
Uncomment the HTTPS block and ensure HTTP redirects to HTTPS.

### Step 10: Final Reload
```bash
sudo nginx -t && sudo systemctl reload nginx
```

---

## 📋 Verify Deployment Checklist

```bash
# 1. Check nginx is running
sudo systemctl status nginx

# 2. Check configuration is valid
sudo nginx -t

# 3. Check enabled sites
ls -la /etc/nginx/sites-enabled/

# 4. Check PM2 processes
pm2 list

# 5. Check logs for errors
sudo tail -f /var/log/nginx/rasheqa.error.log

# 6. Test the site
curl -I https://rasheqa.com
```

---

## 🔧 PM2 Setup for Rasheqa

```bash
# Navigate to app directory
cd /var/www/rasheqa

# Build the production bundle
npm run build

# Start with PM2 (using port 3001 to avoid conflict)
PORT=3001 pm2 start npm --name "rasheqa" -- start

# Save PM2 configuration
pm2 save

# Setup startup script (if not already done)
pm2 startup
```

---

## 🛡️ Security Considerations

1. **Firewall**: Ensure only ports 80, 443, and 22 are open:
   ```bash
   sudo ufw allow 80
   sudo ufw allow 443
   sudo ufw allow 22
   sudo ufw enable
   ```

2. **Block Direct IP Access**: Your internal ports (3000, 3001, etc.) should NOT be accessible from outside:
   ```bash
   sudo ufw deny 3001
   ```

3. **SSL Auto-Renewal**: Verify certbot timer is active:
   ```bash
   sudo systemctl status certbot.timer
   ```

---

## 🔄 Working with Multiple Apps

Your nginx setup should look like:
```
/etc/nginx/sites-enabled/
├── default (or remove this)
├── other-app    → /etc/nginx/sites-available/other-app
└── rasheqa      → /etc/nginx/sites-available/rasheqa
```

Each app should:
- Use a **different domain** (or subdomain)
- Use a **different internal port**
- Have its **own log files**

---

## 📊 Useful Commands

```bash
# View nginx error log
sudo tail -100 /var/log/nginx/rasheqa.error.log

# View nginx access log
sudo tail -100 /var/log/nginx/rasheqa.access.log

# Reload nginx without downtime
sudo systemctl reload nginx

# Restart nginx (if reload doesn't work)
sudo systemctl restart nginx

# Check what's listening on ports
sudo netstat -tlnp | grep nginx
```
