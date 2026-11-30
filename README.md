# WANDY – A Cinematic Animated Sorry Website 💗

A premium, romantic, fully responsive apology experience made for **WANDY**.

## Pages
- `index.html` — Cinematic introduction: floating anime girl, floating hearts, petals & sparkles. Tap the big 3D heart → heart-particle explosion + soft melody starts → goes to the memory page.
- `memory.html` — **Our Special Memory**: your original couple video (`assets/our-memory.mp4`, original audio preserved) in a glowing pink frame, with custom Play/Pause + Sound controls.
- `letter.html` — Animated envelope (tap to open) with the full apology letter, then the final **“Can You Forgive Me, WANDY?”** screen with the WhatsApp button.

## WhatsApp button
Opens: `https://wa.me/94741958508?text=I%20accept%20your%20apology%20%F0%9F%92%97`
(Number provided: 0741958508 → international format 94741958508)

## Music
No external music file is needed. A soft romantic melody is generated in-browser with the Web Audio API in `script.js`, and it only starts **after** the visitor taps the heart (browser autoplay rules). Use the 🎵/🔇 button (bottom-right) on any page to toggle it. You can also drop your own file into `assets/music/` and add an `<audio>` tag if you prefer.

## Assets note — please read
- `assets/our-memory.mp4` — **your exact uploaded couple video, included unchanged (4.3 MB, with audio).** ✅
- `assets/wandy-girl.png` / `assets/wandy-photo.jpg` — **WANDY's real photo, as sent on 2026-11-30, shown on Page 1.** The original JPEG is kept as `wandy-photo.jpg`; `wandy-girl.png` is the same photo for the site's image path.

## Run locally
Just open `index.html` in a browser. For best video behaviour, serve the folder:
```
npx serve .
# or: python -m http.server 8000
```
Then open http://localhost:8000

## Deploy to GitHub Pages
1. Create a new repository on GitHub (e.g. `wandy-sorry-website`).
2. Upload / push **all** files and folders from inside `WANDY-SORRY-WEBSITE/` (keep `assets/` structure exactly).
   - Git: `git init && git add . && git commit -m "WANDY sorry website" && git branch -M main && git remote add origin https://github.com/YOUR-USERNAME/wandy-sorry-website.git && git push -u origin main`
   - Or drag-and-drop via GitHub → Upload files (include the `assets` folder).
3. In the repo: **Settings → Pages → Build and deployment → Source: Deploy from a branch → Branch: main / (root) → Save**.
4. Wait ~1 minute. Your site will be live at `https://YOUR-USERNAME.github.io/wandy-sorry-website/`
5. Send that link to WANDY 💗

## Tested before delivery
Navigation (3 pages), heart interaction + particle burst, envelope open/close, video file presence + audio stream, WhatsApp link, asset paths, responsive layout (mobile-first CSS).
