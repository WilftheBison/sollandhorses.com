# sollandhorses.com

Static website for Solland Retirement Livery. Plain HTML/CSS/JS — no build step, nothing to install.

```
index.html      the main one-page site
privacy.html    privacy notice
404.html        "page not found"
styles.css      all styling (colours are at the top under :root)
main.js         gallery list, lightbox, mobile menu
images/         horse-NN.jpg (2000px) + horse-NN-sm.jpg (900px)
fonts/          self-hosted Fraunces + Inter (no Google tracking)
_redirects      sends old Wix addresses to the new pages
_headers        caching + security headers for Cloudflare
```

## Going live (one-off, ~30 minutes)

### 1. Put it on GitHub
1. Sign in at github.com → **New repository** → name it `sollandhorses` → Private is fine → **Create**.
2. On the empty repo page click **uploading an existing file**, drag in everything from this folder (including the `images` and `fonts` folders), then **Commit changes**.
   (Or use GitHub Desktop: *Add existing repository* → choose this folder → *Publish*.)

### 2. Connect Cloudflare Pages
1. Sign up / sign in at dash.cloudflare.com → **Workers & Pages** → **Create** → **Pages** → **Connect to Git**.
2. Pick the `sollandhorses` repo.
3. Build settings: Framework preset **None**, build command **blank**, output directory **/** → **Save and Deploy**.
4. You'll get a test address like `sollandhorses.pages.dev` — check it looks right.

### 3. Move the domain (it's registered with Wix, expires 15 Jan 2027)
Wix won't let you change nameservers, and Cloudflare Registrar only accepts domains already on Cloudflare
nameservers — so it can't go straight from Wix to Cloudflare. Go via an ordinary registrar instead.

1. Wix → Domains → sollandhorses.com → **Transfer away from Wix** → Wix emails an authorisation (EPP) code.
2. At **Porkbun** or **Namecheap**: *Transfer* → enter `sollandhorses.com` and the code → pay (~£8–11, includes a year's renewal). Approve the confirmation email. Takes up to ~5 days.
3. In Cloudflare: **Add a site** → `sollandhorses.com` → Free plan. Cloudflare gives you two nameservers.
4. At the new registrar, replace the nameservers with Cloudflare's two.
5. In your Pages project → **Custom domains** → add `sollandhorses.com` and `www.sollandhorses.com`.
6. Once the site loads on your own domain, **cancel the Wix premium plan**.

Start before mid-December so Wix doesn't auto-renew first.

## Making changes later
Edit the file on GitHub (pencil icon) → Commit. Cloudflare republishes automatically in about 30 seconds.

- **Text:** edit `index.html`.
- **Add a gallery photo:** upload `horse-20.jpg` (around 2000px wide) and `horse-20-sm.jpg` (around 900px) to `images/`, then add a line to the `PHOTOS` list at the top of `main.js`.
