# 21 — A Little Something for You

## Preview
Open `index.html` in a browser, or publish the complete folder using GitHub Pages.

## Important
Keep the full folder structure intact:
- `index.html`
- `style.css`
- `script.js`
- `assets/images/`
- `assets/stickers/`
- `assets/birthday-prank.mp3`

Do not upload only `index.html`. The styles, photos, stickers and audio are separate local assets and must be uploaded together.

## GitHub Pages
1. Create a public GitHub repository.
2. Upload every file and folder from this package (not the ZIP itself).
3. Open Settings → Pages.
4. Choose Deploy from a branch → main → / (root) → Save.
5. Open the published URL after GitHub finishes deploying.

The special gift stays inside the page (not fullscreen). The first childhood photo appears after pressing OPEN SESIME. Three extra taps change the prompts, reveal the second special image with a crack animation, and only then attempt audio playback. Audio playback starts from a real tap to comply with mobile browser autoplay rules.

The scroll effects use IntersectionObserver and native smooth anchor scrolling. Fast swipes won't skip the reveal state: cards are marked visible as soon as they intersect the viewport.
