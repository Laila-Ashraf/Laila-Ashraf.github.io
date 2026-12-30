# Laila Ashraf — Engineering Portfolio & Interactive CV

Clean, responsive, zero-dependency static portfolio website tailored for **Laila Ashraf** — **Electrical & Automation Control Engineer | Computers & Control Engineering**.

Built with pure **HTML, CSS, and Vanilla JavaScript**, so it deploys directly on **GitHub Pages** with no build tools or dependencies.

## Features

- Responsive Swiss/Minimalist engineering layout (mobile, tablet, desktop)
- Light & Dark theme toggle with `prefers-color-scheme` and `localStorage` persistence
- Interactive Technical Skills filter (`All`, `Electrical & Control`, `Hardware & Tools`, `Programming`, `Additional`)
- Direct **Download CV (PDF)** button (`assets/Laila_Ashraf_CV.pdf`)
- Print-ready ATS-friendly `@media print` stylesheet (`Print Page`)
- One-click Copy buttons for email and phone
- Accessible semantic HTML, keyboard focus states, skip link, and `prefers-reduced-motion` support

## Project Structure

```text
.
├── assets/
│   ├── Laila_Ashraf_CV.pdf
│   └── favicon.svg
├── index.html
├── styles.css
├── script.js
└── README.md
```

## Deploy on GitHub Pages

1. Create a new **public** repository on GitHub (for example: `laila-ashraf-portfolio`, or `laila-ashraf01.github.io` for a root portfolio URL).
2. Upload all files in this folder to the repository root (preserving the `assets/` folder).
3. Go to **Settings → Pages**.
4. Under **Build and deployment**, set **Source** to **Deploy from a branch**, select **`main`** and **`/ (root)`**, then click **Save**.
5. After ~1 minute, GitHub Pages will publish the live link:
   - `https://<username>.github.io/<repo-name>/` (or `https://<username>.github.io/` if named `<username>.github.io`).

## Run Locally

Open `index.html` directly in any browser, or run a lightweight local server:

```bash
python -m http.server 8000
```

Then visit `http://localhost:8000`.
