# 🌿 Second Stitch — Circular Fashion Platform

> **"A New Life for Every Thread."**  
> A circular-fashion web application developed as an academic college project to combat textile waste through community resale, bidding, doorstep collection, and industrial recycling.

---

## 📌 Project Overview

**Second Stitch** is a closed-loop fashion prototype designed to keep wearable clothes in circulation and divert unwearable textiles away from landfills. The platform provides:
1. **Doorstep Intake**: Community members schedule free pickups for unworn garments.
2. **Dynamic Intake Routing**: Automatically separates wearable pieces (routed to community resale) from damaged fabrics (routed to industrial textile recycling).
3. **Pre-Loved Marketplace**: Transparent auction bidding with real-time increment calculations and bid history.
4. **Textile Recycling Directory**: Connects unwearable garments with regional recycling facilities for mechanical yarn re-spinning, thermal insulation, and felt production.
5. **Interactive Dashboard**: Real-time tracking of simulated pickups, active bids (*Winning* vs. *Outbid*), and estimated landfill diversion (kg).

---

## 🎨 Color Palette & Design System

The design uses an earthy, warm organic palette tailored for sustainable fashion:

| Color Role | Hex Code | Visual Tone |
| :--- | :--- | :--- |
| **Warm Cream** | `#FAF6EF` / `#F3ECE1` | Soft, natural backgrounds and surfaces |
| **Pistachio** | `#DCE7CF` / `#EEF4E6` | Accent tags, badges, and status chips |
| **Sage Green** | `#B8C7A5` / `#8F9F7D` | Secondary buttons, highlights, borders |
| **Earthy Beige** | `#D9C8AE` / `#EFE7DA` | Structural panels and material dividers |
| **Warm Earth Brown** | `#8A765E` / `#B29F86` | Stitched thread line, secondary text |
| **Deep Coffee Brown** | `#4A3E31` | High-contrast headings and primary buttons |

* **Typography**: Classic serif headlines via **Cormorant Garamond** paired with clean, accessible sans-serif body text via **Jost**.
* **Art & Graphics**: 100% lightweight inline SVG vectors for garment illustrations—ensuring zero broken image links and instant loading.

---

## 🚀 Features & Pages

- **1. Home Page (`#home`)**: Tagline banner, circular mission introduction, dual CTA buttons (*"Give Clothes a New Life"* and *"Explore Marketplace"*), 3-pillar overview, and projected community impact counters.
- **2. About Us (`#about`)**: Educational breakdown of the global textile crisis (92 million tonnes of annual fabric waste, 7–10 wears per garment, synthetic microplastics), Second Stitch's zero-landfill mission, and a 4-step circular flow diagram.
- **3. Give Clothes (`#give`)**: Doorstep pickup request form featuring **dynamic route advisory** (instantly displays whether the selected condition routes to resale or recycling), date picker, and simulated request confirmation card.
- **4. Marketplace (`#market` & `#item/:id`)**: Pre-loved clothing listings with category filter chips (*Tops*, *Dresses*, *Outerwear*, *Bottoms*, *Traditional*) and search. Complete with individual garment details, minimum bid rules (`+₹50`), quick increment chips (`+₹50`, `+₹100`, `+₹250`), and real-time bid history.
- **5. Recycling (`#recycle`)**: Comprehensive guide on the 4-stage textile breakdown journey, an interactive filterable recycling partners directory (*Cotton*, *Denim*, *Wool*, *Polyester*, *Traditional*), a material transformation table, and a direct button to schedule a recycling pickup.
- **6. Contact & FAQ (`#contact`)**: Simple inquiry form with simulated feedback, college project secretariat details (JECRC University), and an expandable accordion FAQ.
- **7. Activity Dashboard (`#dash`)**: Real-time counter of total pickups, active bids (*Winning* vs. *Outbid*), and a **Reset Demo Data** button to quickly restore clean presentation seed data anytime.

---

## 📂 Project Structure (Repository Files)

Everything is self-contained with **zero dependencies** or build steps required:

```
secondstitch/
│
├── index.html        # Main HTML entry point, navigation header, SPA viewport, and footer
├── style.css         # Complete responsive styles, CSS variables, and layout system
├── script.js         # Single-Page Application router, state management, & bidding engine
├── favicon.svg       # Brand needle-and-thread vector favicon
├── .gitignore        # Standard Git ignore rules
└── README.md         # Project documentation and presentation guide
```

---

## 💻 How to Run Locally

You do not need Node.js, npm, or any external build tools.

### Option 1: Direct Browser Launch
Simply double-click `index.html` or drag it into any modern web browser (Chrome, Edge, Firefox, Safari).

### Option 2: Live Server (VS Code)
1. Open the project folder in **Visual Studio Code**.
2. Install the **Live Server** extension.
3. Right-click `index.html` and click **"Open with Live Server"**.

### Option 3: Python Local Server
Run in PowerShell / Terminal:
```bash
python -m http.server 8000
```
Then visit `http://localhost:8000` in your browser.

---

## 🌐 How to Deploy to GitHub Pages (Free Hosting)

1. **Create a GitHub Repository**: Create a new public repository on [GitHub](https://github.com/) named `second-stitch`.
2. **Push the Files**: Push all files in this directory to your repository.
3. **Enable GitHub Pages**:
   - Go to your repository on GitHub.
   - Click **Settings** (⚙️) → **Pages** (in the left sidebar).
   - Under **Build and deployment** → **Branch**, select `main` (or `master`) and folder `/(root)`.
   - Click **Save**.
4. In about 30 seconds, your site will be live at `https://<your-username>.github.io/second-stitch/`.

---

## 🎓 Academic Presentation Disclaimer

> [!NOTE]  
> **Second Stitch** is an academic concept prototype developed for a college design and engineering presentation. All pickups, item listings, bidding transactions, and partner operations are simulated using browser `localStorage` mock data. No real payments, banking transactions, or physical courier pickups take place.
