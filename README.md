<!-- cinematic-vfx-2026:begin -->
<p align="center"><img src="./readme-vfx/cinematic-2026.svg" width="100%" alt="Project-specific animated artwork" /></p>

## A portfolio in motion

| 01 — Scan | 02 — Rebuild | 03 — Explore |
| :--- | :--- | :--- |
| Cursor agents inspect the layout | Wireframes and content assemble | The finished interactive experience is revealed |

The artwork is a stylized storyboard of the existing animation, not a live screenshot.

<!-- cinematic-vfx-2026:end -->


<div align="center">

<img src="https://readme-typing-svg.demolab.com?font=Fira+Code&weight=900&size=32&duration=2200&pause=700&color=00F7FF&center=true&vCenter=true&width=1000&lines=%3E+DIVYABHARATHI+V;%3E+INTERACTIVE+DEVELOPER+PORTFOLIO;%3E+REBUILT+BY+48+AI+AGENTS;%3E+MOTION.+DESIGN.+ENGINEERING." alt="Animated portfolio title"/>

<br/>

<img src="https://capsule-render.vercel.app/api?type=rect&color=0:020617,50:0F172A,100:003B49&height=5" width="100%"/>

<br/>

<img src="https://readme-typing-svg.demolab.com?font=Fira+Code&weight=600&size=16&duration=2300&pause=700&color=00FF9C&center=true&vCenter=true&width=850&lines=%5BSYSTEM+INITIALIZED%5D;%5BAGENT+SWARM+READY%5D;%5BINTERACTIVE+ANIMATIONS+ENABLED%5D;%5BPORTFOLIO+EXPERIENCE+ONLINE%5D" alt="Animated system status"/>

### `// AN INTERACTIVE PORTFOLIO EXPERIENCE`

<img src="https://img.shields.io/badge/PORTFOLIO-INTERACTIVE-00F7FF?style=for-the-badge&labelColor=020617"/>
<img src="https://img.shields.io/badge/ANIMATION-AGENT_SWARM-8A2BE2?style=for-the-badge&labelColor=020617"/>
<img src="https://img.shields.io/badge/DESIGN-MOTION_DRIVEN-00FF9C?style=for-the-badge&labelColor=020617"/>

<br/><br/>

**A motion-rich personal portfolio featuring collaborative cursor agents, interactive visual effects, and browser-side encrypted portrait rendering.**

<br/>

[Portfolio](#-portfolio-overview) •
[Agent Swarm](#-agent-swarm-animation) •
[Visual Effects](#-visual-effects-engine) •
[Encrypted Portrait](#-encrypted-portrait-system) •
[Configuration](#-configuration) •
[Troubleshooting](#-troubleshooting)

<br/>

<img src="https://capsule-render.vercel.app/api?type=rect&color=0:003B49,50:0F172A,100:020617&height=5" width="100%"/>

</div>

---

<div align="center">

<img src="https://readme-typing-svg.demolab.com?font=Fira+Code&weight=800&size=23&duration=2200&pause=700&color=00F7FF&center=true&vCenter=true&width=850&lines=%5B01%5D+PORTFOLIO+OVERVIEW;%3E+LOADING+INTERACTIVE+EXPERIENCE..." alt="Portfolio overview animation"/>

</div>

# `01` // PORTFOLIO OVERVIEW

## Divyabharathi V — Personal Portfolio

An interactive personal portfolio experience built around animated visual storytelling, collaborative cursor agents, and advanced browser effects.

The project combines:

- Multi-agent cursor animations.
- Animated page reconstruction.
- Interactive scroll effects.
- Motion-driven interface elements.
- Browser-side encrypted portrait rendering.
- Reduced-motion accessibility support.

### `> PROJECT HIGHLIGHTS`

| Feature | Description |
|---|---|
| Agent Swarm | Multiple animated cursors reconstruct page elements |
| Camera Follow | Camera follows the active animation |
| Wireframe Rendering | Agents draw blue and red interface outlines |
| Text Animation | Typing, scrambling and animated text effects |
| Motion Effects | Tilt, ripple, spotlight and parallax |
| Portrait Protection | AES-256-GCM encrypted portrait data |
| Accessibility | Motion disabled for reduced-motion preference |

---

<div align="center">

<img src="https://readme-typing-svg.demolab.com?font=Fira+Code&weight=800&size=23&duration=2200&pause=700&color=00F7FF&center=true&vCenter=true&width=850&lines=%5B02%5D+AGENT+SWARM+ANIMATION;%3E+INITIALIZING+48+AGENTS..." alt="Agent swarm animation"/>

</div>

# `02` // AGENT SWARM ANIMATION

<badge>CORE INTERACTION</badge>

**File:** `shared/swarm.js`

The cursor animation recreates the **"Rebuilt by N agents"** effect from the referenced videos.

It visually represents multiple agents collaborating to reconstruct a webpage.

### `> PHASE 01 — SCAN`

<details>
<summary><strong>01 / Scanning page...</strong></summary>

- A flock of tiny cursors circles a loading tile.
- The HUD displays `Scanning page…`.
- Agents move around the loading area before construction begins.

</details>

### `> PHASE 02 — BUILD`

<details>
<summary><strong>02 / Collaborative page reconstruction</strong></summary>

Agents claim page layers from top to bottom.

The visual construction includes:

- Blue wireframe boxes.
- Drag-out animations.
- Resize handles.
- Plus marks.
- Dimension chips.
- Typing text with a caret.
- Grey image placeholders.
- Flickering red numbers.
- Occasionally overlapping agents.
- Stacked red boxes.
- Flashing red snap guides.
- Automatic scrolling to follow construction.

</details>

### `> PHASE 03 — COMPLETE`

<details>
<summary><strong>03 / Reconstruction completed</strong></summary>

The completion screen displays a message similar to:

`Rebuilt by 48 agents in 19.2s`

Available actions:

- **Continue** — continue beyond the completion screen.
- **Replay** — replay the reconstruction.
- **Close** — close the completion interface.

</details>

### Agent Animation Visual Language

| Visual | Meaning |
|---|---|
| Blue outlines | Page-layer construction |
| Resize handles | Element sizing |
| Plus mark | Agent interaction marker |
| Size chip | Element dimensions |
| Grey placeholder | Image element representation |
| Red numbers | Animated numeric content |
| Red boxes | Secondary agent activity |
| Red snap guides | Alignment feedback |
| Moving cursors | Active reconstruction agents |

---

<div align="center">

<img src="https://readme-typing-svg.demolab.com?font=Fira+Code&weight=800&size=23&duration=2200&pause=700&color=00F7FF&center=true&vCenter=true&width=850&lines=%5B03%5D+HUD+CONTROLS;%3E+AGENT+CONTROL+PANEL+READY..." alt="HUD controls animation"/>

</div>

# `03` // SWARM HUD CONTROLS

The swarm interface provides controls for managing the animation.

| Control | Function |
|---|---|
| Tour | Toggle camera-follow mode |
| 1x | Normal animation speed |
| 2x | Double animation speed |
| 4x | Four-times animation speed |
| X | Skip animation |
| Esc | Skip animation |

### Replay From JavaScript

```javascript
Swarm.replay();
```

### Listen for Completion

```javascript
addEventListener('sw:done', () => {
    console.log('Swarm reconstruction completed.');
});
```

---

<div align="center">

<img src="https://readme-typing-svg.demolab.com?font=Fira+Code&weight=800&size=23&duration=2200&pause=700&color=00F7FF&center=true&vCenter=true&width=850&lines=%5B04%5D+VISUAL+EFFECTS+ENGINE;%3E+LOADING+MOTION+MODULES..." alt="Effects engine animation"/>

</div>

# `04` // VISUAL EFFECTS ENGINE

**Files:**
- `shared/effects.js`
- `shared/effects.css`

The shared effects engine provides reusable visual interactions throughout the portfolio.

### `> AVAILABLE EFFECTS`

| Effect | Description |
|---|---|
| Scroll Progress | Tracks page scrolling |
| Staggered Reveal | Reveals elements in sequence |
| Count-Up | Animated numeric counters |
| Scramble | Character scrambling animation |
| Typewriter | Animated text typing |
| Magnetic Buttons | Interactive magnetic button movement |
| 3D Tilt | Perspective-based element movement |
| Ripple | Click-triggered ripple effect |
| Spotlight | Interactive spotlight effect |
| Parallax | Layered scrolling movement |
| Marquee | Continuous scrolling content |
| Glitch | Distorted visual text effect |
| Nav Hide | Navigation hide behavior |

### `> EFFECTS EXECUTION LOGIC`

When the swarm is present:

- Reveal animations are skipped.
- Count-up animations are skipped.
- Scramble animations are skipped.
- Typewriter animations are skipped.

This prevents the normal effects engine from competing with the swarm reconstruction animation.

### Accessibility — Reduced Motion

All motion is disabled for visitors who enable the operating-system `prefers-reduced-motion` setting.

This helps make the experience more accessible to users who prefer reduced animation.

---

<div align="center">

<img src="https://readme-typing-svg.demolab.com?font=Fira+Code&weight=800&size=23&duration=2200&pause=700&color=00F7FF&center=true&vCenter=true&width=850&lines=%5B05%5D+ENCRYPTED+PORTRAIT;%3E+AES-256-GCM+RENDERING..." alt="Encrypted portrait animation"/>

</div>

# `05` // ENCRYPTED PORTRAIT SYSTEM

**Files:**
- `shared/portrait.enc.js`
- `shared/portrait.js`

The portrait is not stored in the project as a normal image file.

Instead, `shared/portrait.enc.js` contains AES-256-GCM ciphertext.

`shared/portrait.js` decrypts the portrait in the browser and renders it onto a canvas.

### `> PORTRAIT RENDERING`

The implementation uses:

- AES-256-GCM ciphertext.
- Browser-side decryption.
- Canvas-based rendering.
- No normal `<img>` element.
- No direct image file URL.
- Disabled right-click and drag interactions.

### `> INCLUDED BUILD — ALLOWED ENVIRONMENTS`

The included build supports decryption on:

- `*.github.io` sites.
- `file://` when opening `index.html`.
- `localhost`.

For a custom domain, regenerate the encrypted portrait with the domain included.

### `> PRODUCTION ENCRYPTION`

```bash
python3 tools/encrypt_image.py your-photo.jpg --hosts yourdomain.com www.yourdomain.com
```

Deploy the generated files after encryption.

Only the configured domains can decrypt the portrait. The same files on another host display the placeholder.

### `> SECURITY LIMITATIONS`

This approach:

- Hides the original image from the deployed source folder.
- Avoids providing a normal image URL.
- Makes direct copy-paste reuse less convenient.

However, anything displayed in a browser can still potentially be screenshotted or extracted from browser developer-tools memory.

**Important:** Keep the original portrait outside the deployed folder.

---

<div align="center">

<img src="https://readme-typing-svg.demolab.com?font=Fira+Code&weight=800&size=23&duration=2200&pause=700&color=00F7FF&center=true&vCenter=true&width=850&lines=%5B06%5D+SWARM+CONFIGURATION;%3E+CUSTOMIZING+AGENT+BEHAVIOR..." alt="Configuration animation"/>

</div>

# `06` // CONFIGURATION

Configure the swarm before loading its script.

### `> SWARM CONFIGURATION OBJECT`

```javascript
window.SWARM_CONFIG = {
    maxAgents,
    maxActive,
    scan,
    camera,
    blue,
    red,
    colors
};
```

| Configuration | Purpose |
|---|---|
| `maxAgents` | Maximum configured agent count |
| `maxActive` | Maximum active agents |
| `scan` | Scan-phase configuration |
| `camera` | Camera behavior configuration |
| `blue` | Blue construction styling |
| `red` | Red construction styling |
| `colors` | Color configuration |

Set the configuration before loading the swarm script so it can read the settings during initialization.

---

<div align="center">

<img src="https://readme-typing-svg.demolab.com?font=Fira+Code&weight=800&size=23&duration=2200&pause=700&color=00F7FF&center=true&vCenter=true&width=850&lines=%5B07%5D+INTEGRATION;%3E+CONNECTING+ANIMATION+MODULES..." alt="Integration animation"/>

</div>

# `07` // ADD SWARM TO ANOTHER WEBSITE

The swarm animation can be integrated into another website.

### Integration Steps

1. Copy the three head lines from the site's `index.html`:
   - Inline script.
   - Style.
   - Meta swarm.

2. Load `swarm.js` using the `defer` attribute.

3. Configure `window.SWARM_CONFIG` before loading the script.

### Example Script Loading

```html
<script src="shared/swarm.js" defer></script>
```

Use the original initialization and configuration lines from the portfolio's `index.html` when integrating into another project.

---

<div align="center">

<img src="https://readme-typing-svg.demolab.com?font=Fira+Code&weight=800&size=23&duration=2200&pause=700&color=00F7FF&center=true&vCenter=true&width=850&lines=%5B08%5D+PROJECT+STRUCTURE;%3E+SCANNING+FILE+SYSTEM..." alt="Project structure animation"/>

</div>

# `08` // PROJECT STRUCTURE

```text
portfolio/
│
├── index.html
│
├── divyabharathi-portfolio/
│   └── index.html
│
├── shared/
│   ├── swarm.js
│   ├── effects.js
│   ├── effects.css
│   ├── portrait.js
│   └── portrait.enc.js
│
└── tools/
    └── encrypt_image.py
```

**Note:** This is a simplified structure based on the files and paths described in the project documentation.

---

<div align="center">

<img src="https://readme-typing-svg.demolab.com?font=Fira+Code&weight=800&size=23&duration=2200&pause=700&color=00F7FF&center=true&vCenter=true&width=850&lines=%5B09%5D+LAUNCH+PORTFOLIO;%3E+OPENING+INTERACTIVE+EXPERIENCE..." alt="Launch animation"/>

</div>

# `09` // LAUNCH PORTFOLIO

Open:

```text
index.html
```

The entry file opens:

```text
divyabharathi-portfolio/index.html
```

Internet access is required only for Google Fonts.

---

<div align="center">

<img src="https://readme-typing-svg.demolab.com?font=Fira+Code&weight=800&size=23&duration=2200&pause=700&color=FFB000&center=true&vCenter=true&width=850&lines=%5B10%5D+TROUBLESHOOTING;%3E+DIAGNOSTIC+MODE+ACTIVE..." alt="Troubleshooting animation"/>

</div>

# `10` // TROUBLESHOOTING

## Portrait Not Appearing?

Open the browser developer console:

```text
F12 → Console
```

Look for a message beginning with:

```text
[portrait]
```

The message identifies the reason for the failure.

| Possible Issue | What to Check |
|---|---|
| Missing shared folder | Verify the `shared/` directory exists |
| HTTPS required | Check whether the current environment supports the required context |
| Hostname not allowed | Verify the hostname is included in the encryption configuration |

For custom domains, regenerate the encrypted portrait using the appropriate `--hosts` arguments.

---

<div align="center">

<img src="https://capsule-render.vercel.app/api?type=rect&color=0:020617,50:0F172A,100:003B49&height=5" width="100%"/>

<br/>

<img src="https://readme-typing-svg.demolab.com?font=Fira+Code&weight=900&size=27&duration=2200&pause=700&color=00F7FF&center=true&vCenter=true&width=950&lines;%3E+48+AGENTS.+ONE+PORTFOLIO.;%3E+DESIGN+IN+MOTION.;%3E+ENGINEERED+TO+INTERACT.;%3E+DIVYABHARATHI+V." alt="Animated portfolio ending"/>

<br/>

<img src="https://readme-typing-svg.demolab.com?font=Fira+Code&weight=600&size=15&duration=2400&pause=800&color=00FF9C&center=true&vCenter=true&width=800&lines=%5BAGENTS+COMPLETED%5D;%5BVISUAL+EFFECTS+LOADED%5D;%5BPORTRAIT+MODULE+READY%5D;%5BPORTFOLIO+EXPERIENCE+ONLINE%5D" alt="Final system status"/>

### `END OF TRANSMISSION // DIVYABHARATHI V`

**CREATIVITY • ENGINEERING • INTERACTION • MOTION**

<br/>

<img src="https://img.shields.io/badge/PROJECT-PERSONAL_PORTFOLIO-00F7FF?style=for-the-badge&labelColor=020617"/>
<img src="https://img.shields.io/badge/EXPERIENCE-AGENT_POWERED-8A2BE2?style=for-the-badge&labelColor=020617"/>

<br/><br/>

<img src="https://capsule-render.vercel.app/api?type=rect&color=0:003B49,50:0F172A,100:020617&height=5" width="100%"/>

</div>
