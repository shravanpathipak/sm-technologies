# S&M Technologies

Portfolio for Shravan Pathipaka. Next.js 14, React 18, and TypeScript — the same frontend stack as the Radha Collections storefront — so this site can run on the same Ubuntu VPS.

Radha Collections keeps ports **3000** (Next.js) and **3001** (API). This app uses **3010**.

## Local

```bash
npm install
npm run dev
```

Open http://localhost:3010.

## Production on the VPS

Node 18 or newer, same as Radha Collections.

```bash
cd /var/www/sm-technologies
npm ci
# Set the public URL before building so the sitemap and Open Graph tags are correct.
echo 'NEXT_PUBLIC_SITE_URL=https://your-domain.com' > .env.local
npm run build
npm start
```

`npm start` runs `next start -p 3010`.

With PM2:

```bash
pm2 start deploy/ecosystem.config.cjs
pm2 save
```

Edit `cwd` in `deploy/ecosystem.config.cjs` if the app does not live in `/var/www/sm-technologies`.

### Nginx

Copy `deploy/nginx.conf.example`, change `server_name`, then enable the site and reload Nginx. Add TLS with Certbot the same way the Radha domain was issued. Do not replace the existing Radha server block.

### Docker

If you would rather use the VPS Docker manager:

```bash
NEXT_PUBLIC_SITE_URL=https://your-domain.com docker compose up -d --build
```

The container publishes host port **3010**. Point Nginx at `127.0.0.1:3010` as above.

## Pages

- `/` — studio shops, platform work, experience, contact
- `/work` and `/work/[slug]` — case studies
- `/contact`
- `/shravan-pathipaka-resume.pdf`
