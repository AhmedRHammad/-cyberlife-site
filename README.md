# CYBERLIFE — Group 2 Final Project Website

Single-page promotional website for the CyberLife industrial robotics pitch.

## Files

```
cyberlife-site/
├── index.html      ← the page
├── styles.css      ← all styling (~1100 lines)
├── script.js       ← boot sequence, scroll reveals, counter, tilt, terminal typing
└── README.md       ← this file
```

No build step. No external dependencies except Google Fonts (loaded by CDN). Drop and run.

---

## Step 1 — Add the presentation video

Find this block in `index.html` (search for `video-placeholder`) and replace it.

**Easiest — YouTube embed.** Upload the video to YouTube (unlisted is fine — only people with the link can see it). Copy the video ID from the URL (e.g. `https://www.youtube.com/watch?v=XXXXXXXXXXX` → the ID is `XXXXXXXXXXX`). Then replace the entire `<div class="video-placeholder">…</div>` block with:

```html
<iframe
  src="https://www.youtube.com/embed/XXXXXXXXXXX"
  title="CyberLife Presentation"
  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
  allowfullscreen></iframe>
```

**Alternative — local MP4.** Drop the video file into the site folder, then replace the placeholder with:

```html
<video controls>
  <source src="presentation.mp4" type="video/mp4" />
  Your browser does not support video.
</video>
```

(YouTube is recommended — the prof clicks one link and watches.)

---

## Step 2 — Publish the site (get a public URL)

You need a real https URL to submit to Brightspace. Pick one of these — **Netlify Drop is the fastest, takes 60 seconds, no account required for an initial deploy.**

### Option A: Netlify Drop (recommended)

1. Go to https://app.netlify.com/drop
2. Drag the **entire `cyberlife-site` folder** onto the drop zone
3. Netlify gives you a URL like `https://random-name-12345.netlify.app`
4. Optional: sign up free to rename it to something cleaner like `https://cyberlife-group2.netlify.app`
5. **Test the link in an incognito window** before submitting

### Option B: GitHub Pages

1. Create a new public repo on GitHub
2. Upload all four files to the repo root
3. Repo Settings → Pages → Source = `main` branch, folder = `/ (root)`
4. Your site goes live at `https://<your-username>.github.io/<repo-name>/` in about 1 minute

### Option C: Vercel

1. https://vercel.com → New Project → upload folder
2. Deploy. URL appears in seconds.

---

## Step 3 — Submit

Submit the public URL in the Brightspace text submission box. Re-test the link from an incognito window first — if your browser is logged into Netlify/GitHub it may load even when the public URL doesn't.

---

## Editing things later

| Want to change... | Edit... |
|---|---|
| Headline text, robot specs, copy | `index.html` |
| Colors, fonts, spacing | Top of `styles.css` (CSS variables in `:root`) |
| Boot sequence messages | `script.js` → `bootMessages` array |
| Terminal typing demo commands | `script.js` → `termPhrases` array |

The color palette lives at the top of `styles.css`:

```css
:root {
  --cyan:  #00D4FF;
  --warn:  #FF6B35;
  --bg-deep: #0A0E1A;
  ...
}
```

Change any of these and the whole site re-themes.

---

## Browser support

Tested on Chrome, Edge, Safari, Firefox (modern versions). No IE11. Designed for desktop first; the layout collapses cleanly on mobile but the HUD corner badges and full ticker are desktop-only.

---

## Credits

- All graphics, logos, illustrations, and copy created by Group 2 (ENG 2575 HD48, Spring 2026).
- Robot illustrations are hand-drawn inline SVG.
- Fonts: Orbitron, Rajdhani, Share Tech Mono (Google Fonts, SIL Open Font License).
