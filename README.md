# Imran Hossain – B2B Lead Generation Portfolio

React + Vite + Tailwind CSS single-page portfolio. Your uploaded photo is at `public/images/imran-hossain.jpeg` (plus a 640px copy for mobile). It is used unedited.

## Run locally
```bash
npm install
npm run dev        # http://localhost:5173
npm run build      # production build in /dist
```
Requires Node 18+.

## Edit content
- All text, services, tools, projects: `src/data/site.js`
- Add portfolio work: put images/Excel/CSV files in `public/portfolio/`, then fill `image` and `file` for a project in `src/data/site.js` (file names only, e.g. `image: 'leads.png'`).
- Photo: replace `public/images/imran-hossain.jpeg` and `imran-hossain-640.jpg`, keep the names.

## Contact form (Formspree, free tier)
1. Sign up at https://formspree.io and create a form using `imran.bizbulbing@gmail.com`.
2. Copy the form ID (the part after `/f/` in the endpoint, e.g. `xyzabcde`).
3. Locally: copy `.env.example` to `.env` and set `VITE_FORMSPREE_ID=xyzabcde`.
4. On Vercel: Project → Settings → Environment Variables → add `VITE_FORMSPREE_ID`, then redeploy.
Until set, the form shows a message and points visitors to email.

## Deploy
### 1. GitHub
```bash
git init && git add . && git commit -m "Initial portfolio"
git branch -M main
git remote add origin https://github.com/YOUR-USERNAME/imran-portfolio.git
git push -u origin main
```
### 2. Vercel
1. https://vercel.com → Add New → Project → import the GitHub repo.
2. Framework: Vite (auto-detected). Build: `npm run build`, Output: `dist`.
3. Add `VITE_FORMSPREE_ID` under Environment Variables, then Deploy.

### 3. Custom domain (imranhossain.com)
1. Vercel project → Settings → Domains → add `imranhossain.com` and `www.imranhossain.com`.
2. At your domain registrar's DNS, add what Vercel shows (typically):
   - `A` record, host `@`, value `76.76.21.21`
   - `CNAME` record, host `www`, value `cname.vercel-dns.com`
3. Wait for DNS (minutes to a few hours). Vercel issues HTTPS automatically.
If Vercel shows different values, use those.

## SEO
Metadata, Open Graph, JSON-LD, `robots.txt` and `sitemap.xml` are set for https://imranhossain.com/. After launch, submit the sitemap in Google Search Console.
