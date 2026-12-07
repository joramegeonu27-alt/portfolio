# Joram Egeonu — Portfolio

A responsive, single-page developer portfolio with a midnight-blue / emerald visual system, liquid-glass panels, continuous blue ambient lighting, a Three.js technology-inspired background and GSAP motion.

## Project structure

```text
joram-egeonu-portfolio/
├── index.html
├── README.md
├── css/
│   └── style.css
├── js/
│   ├── three-scene.js
│   ├── site.js
└── assets/
    └── images/
        ├── joram-profile.jpg
        └── velocity-supercar.jpg
```

## Run locally

### Option 1 — VS Code Live Server

1. Extract the ZIP file.
2. Open the extracted `joram-egeonu-portfolio` folder in VS Code.
3. Install the **Live Server** extension if it is not already installed.
4. Open `index.html`.
5. Right-click the editor and select **Open with Live Server**.

### Option 2 — Python's local server

Open a terminal inside the project folder and run:

```bash
python3 -m http.server 5500
```

Then open `http://localhost:5500` in your browser.

Do not open the HTML as a `file://` URL. Use a local web server for the best results with browser features and animations.

## Personalise before publishing

1. **Contact details:** Your navbar Contact Me button links to the contact section. The contact section includes clickable phone links for `09064687622` and `08054898272`, plus `joramegeonu27@gmail.com`.
2. **LinkedIn:** Replace the generic LinkedIn destination with your actual profile URL.
3. **Profile photo:** Your portrait is already included at `assets/images/joram-profile.jpg`. To use another photo later, replace that file while keeping the same filename.
4. **Bio and skills:** Edit the profile bio and the About / Expertise sections in `index.html` so the wording always reflects your current experience.
5. **Projects:** VÉLOCITY is featured with links to its live page and source repository. The separate “Other builds & experiments” repository feed has been removed.

## Technologies

- HTML5
- CSS3 (responsive layout, glassmorphism, lighting and motion)
- Vanilla JavaScript
- Three.js (animated particles, connected nodes and DNA-style strands)
- GSAP + ScrollTrigger (entrance and scroll animations)

## Notes

- No npm install, build step, backend or GitHub token is required.
- Three.js, GSAP, ScrollTrigger and Google Fonts are loaded from CDNs, so an internet connection is needed for those extras.
- The page includes reduced-motion handling and responsive layouts.

## Latest visual update

- Replaced the hero portrait with the latest image supplied by Joram.
- Removed the “Other builds & experiments” repository cards and the automatic GitHub repository feed.
- Added continuous, visible blue ambient light movement across the full page, including CSS light beams and Three.js drifting glow volumes.
- Kept the VÉLOCITY project source/live links and the GitHub profile link in the contact area.
