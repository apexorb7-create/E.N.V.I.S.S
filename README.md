# E.N.V.I.S.S — Environmental Intelligence & Scenario Simulation System

**Pasture Conditions Digital Twin**  
Powered by: Lanetius Industries & team *"helix"*

---

## 1. Team & Challenge
- **Team Name:** team *"helix"* (Lanetius Industries)
- **Selected Challenge:** Pasture Conditions (Rangeland Degradation & Restoration Intelligence)
- **Contact:** Telegram [@vivrelmomento](https://t.me/vivrelmomento) · Email `apexorb7@gmail.com`

### Team Members & Roles *(Update before submission)*
| Name | Role | Contribution |
| :--- | :--- | :--- |
| Member 1 | GIS & Remote Sensing Lead | Satellite index extraction (SAVI, BSI, SAR), shapefile/GeoJSON prep |
| Member 2 | ML & Ecological Modeling | Biomass regression, degradation classification, validation metrics |
| Member 3 | Full-Stack Engineer | React/TypeScript Digital Twin UI, Express/Vercel API integration |
| Member 4 | Research & Presentation | Field transect protocol, documentation, pitch deck |

---

## 2. Project Overview
E.N.V.I.S.S is an interactive **Pasture Conditions Digital Twin** built for Uzbekistan's key grazing rangelands (*Central Kyzylkum*, *Ustyurt Plateau*, *Nurata–Jizzakh Foothills*, *Karshi Steppe*, and *Zaamin Sub-Alpine Pastures*). Instead of displaying only a static present-day snapshot, the platform connects:
1. **Time Capsule (1990–2026):** Multi-spectral historical trajectories (SAVI/NDVI, Bare Soil Index, Sentinel-1 SAR soil moisture, forage biomass `kg DM/ha`, carrying capacity `SU/10ha`) and causal degradation logs.
2. **Spatial GIS Viewport:** Spectral layer switching (`Optical`, `SAVI / NDVI`, `SAR Moisture`, `Bare Soil / LST`), interactive monitoring polygons, coordinate crosshair probe, and a draggable `1995 Baseline ↔ Active State` split-curtain comparison.
3. **AI Scenario Simulator:** Interactive restoration levers (*Native fodder shrub seeding*, *Stocking rate quota alignment*, *Watering-point rotation*, *Rotational paddock rest*) across IPCC climate pathways (`SSP1-2.6`, `SSP2-4.5`, `SSP5-8.5`), paired with scenario matrix comparison and Gemini-synthesized ecological impact & field validation protocols.

---

## 3. Data Sources & Methodology
- **Optical Imagery:** Copernicus Sentinel-2 L2A & Landsat 5/8/9 (SAVI, NDVI, Bare Soil Index)
- **Radar Soil Moisture:** Copernicus Sentinel-1 SAR (VV/VH backscatter)
- **Topography & Climate:** SRTM DEM, MODIS LST, ERA5 / CHIRPS precipitation & temperature
- **Outputs & Validation:** Region-calibrated `R²`, `RMSE (kg DM/ha)`, `Class F1`, plus CSV & JSON scientific exports.

---

## 4. Tech Stack & Dependencies
- **Frontend:** React 19, TypeScript, Vite 8, Tailwind CSS v4, Motion, Lucide React
- **Backend / Serverless:** Express (local dev & Node servers) + Vercel Serverless Functions (`/api/simulate`, `/api/health`)
- **AI SDK:** `@google/genai` (`gemini-4-hydrogen` with structured JSON schema)

---

## 5. Local Installation & Running
Requirements: **Node.js 22+**

```bash
git clone <your-repo-url>
cd <repo-folder>
npm install
cp .env.example .env
# Add your GEMINI_API_KEY inside .env
npm run dev
```

Open `http://localhost:3000`.

### Production Build
```bash
npm run build
npm start
```

---

## 6. Deploying to Vercel
1. Push this repository to GitHub.
2. Import the project in **Vercel** (`Add New Project`).
3. Keep the default Vite/Vercel settings (configured automatically via `vercel.json`).
4. In **Project Settings → Environment Variables**, add:
   - `GEMINI_API_KEY` = your Gemini API key
5. Click **Deploy**.

---

## 7. Team Contribution & AI Disclosure
- **Team Contributions:** Domain selection, Uzbekistan pasture ecological parameters, biophysical scenario equations, GIS/validation workflow design, visual direction, and product architecture.
- **AI-Assisted Components:** UI/TypeScript scaffolding and the runtime scenario synthesis endpoint (`/api/simulate` using `@google/genai`).
