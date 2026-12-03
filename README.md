# Al Murtaza Engineering & Co. — Corporate Portfolio Website

Official static website for **Al Murtaza Engineering & Co.** (Karachi, Pakistan) — specializing in Iron & Steel Fabrication, Fiberglass (FRP) Tanks & Industrial Solutions, CNC Laser Metalwork, Architectural Stairs/Grills/Doors, Wall Art, Sculptures, and Skilled Manpower Supply.

## Features

- **Responsive Corporate Landing Page**: Hero section, plant capacity counters, CEO message, Mission/Vision, and Core Values.
- **Interactive Service Tabs**: Fiberglass & FRP, Steel & Fabrication, Architectural Metal & Art, and Manpower Supply.
- **Filterable Project Gallery (82 Projects)**:
  - Stair, Grill & Door (62 projects)
  - Wall Art (16 projects)
  - Show Piece / Sculpture (4 projects)
  - Includes "Load More" pagination and a keyboard-accessible Lightbox viewer (`Esc`, `←`, `→`).
- **Milestones Timeline & Valued Clients**: 2000–2025 company milestones and 36+ client showcase.
- **Direct WhatsApp Quotation Form**: Pre-fills project inquiry details and opens WhatsApp directly.

## Project Structure

```text
├── index.html                  # Main HTML page
├── style.css                   # Responsive styling & animations
├── script.js                   # Gallery data, filters, lightbox, counters & form
├── Portfuliow/                 # Brand assets, logo, banners & watermark
├── Stair, Grill & Door/        # 62 project photos (1.jpeg - 62.jpeg)
├── wall art/                   # 16 project photos (1.jpeg - 16.jpeg)
├── Show Piece (Sculpture)/     # 4 project photos (1.jpeg - 4.jpeg)
├── PDF/                        # Reference PDF documents
├── .gitignore                  # Git ignore rules
├── .nojekyll                   # Bypass Jekyll processing on GitHub Pages
└── README.md                   # Project documentation
```

## Deploying to GitHub Pages

1. Push this repository to GitHub (`main` branch).
2. Go to **Settings → Pages** in your GitHub repository.
3. Under **Build and deployment**, set **Source** to `Deploy from a branch`.
4. Select branch `main` and folder `/ (root)`, then click **Save**.
5. Your site will be live at `https://<username>.github.io/<repo-name>/`.
