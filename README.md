# GAA Live Match Tagger (PWA)

Files: `index.html`, `app.js`, `manifest.webmanifest`, `sw.js`, `icons/`, `netlify.toml`.

## Host on Netlify (easiest)
1. Go to app.netlify.com and sign in (free account).
2. Open **Sites**, then drag the whole `gaa-tagger-pwa` folder (unzipped) onto the "Drag and drop your site folder here" box.
3. Netlify gives you a link like `https://something.netlify.app`. Rename it under Site configuration > Change site name if you like.

## Host on GitHub Pages
1. Create a new public repository and upload all the files in this folder to its root (keep the `icons` folder and the `.nojekyll` file).
2. Repository **Settings > Pages**: set Source to "Deploy from a branch", branch `main`, folder `/ (root)`, then Save.
3. After a minute your link is `https://YOURNAME.github.io/REPONAME/`.

## Install on iPad / iPhone
Open your link in **Safari**, tap Share, then **Add to Home Screen**.

## Install on Android / desktop Chrome
Open the link in Chrome, then menu > **Install app** (or "Add to Home screen").

## Good to know
- Open the app once with internet so it can store its files; after that it opens and tags with no signal.
- Autosaved games are stored on the device and web address you use. Always open the same link on the same device, and use the Home Screen icon (Safari clears ordinary website data after about a week of non-use, but not for installed apps).
- Updating: replace `app.js` / `index.html` with new versions, change `gaa-tagger-v1` to `gaa-tagger-v2` in `sw.js`, and re-upload. Phones pick up the change the next time the app is opened online (sometimes after a second open).
