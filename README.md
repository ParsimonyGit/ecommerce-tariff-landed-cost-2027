# 2027 US Ecommerce Tariff & Landed-Cost Dataset (58 Categories)

Open-source JSON/CSV dataset and zero-dependency JavaScript landed-cost calculator comparing **China (MFN + Section 301)** vs. **Vietnam** US import duties and per-unit landed costs across **58 high-volume Amazon FBA & DTC product categories**.

- **Interactive Calculator (Free, Zero Signup):** [Sourcing Goat Landed-Cost & Tariff Calculator](https://sourcinggoat.com/landed-cost-calculator/)
- **Full 2027 Web Benchmark:** [2027 China vs. Vietnam Ecommerce Tariff Index](https://sourcinggoat.com/2027-tariff-index/)
- **China+1 Country Guides:** [China vs. Mexico (USMCA)](https://sourcinggoat.com/china-vs-mexico-tariffs/) · [China vs. India](https://sourcinggoat.com/china-vs-india-tariffs/)
- **Related 2027 Operator Benchmark:** [Parsimony 2027 Mid-Market ERP Pricing & Implementation Cost Benchmark](https://parsimony.com/blog/2027-mid-market-erp-pricing-and-implementation-cost-benchmark)

## Key 2027 Findings

- **Categories modeled:** 58 high-volume consumer import categories (2,000 units/PO ocean shipment + $950 customs brokerage/MPF/HMF/drayage)
- **Average China Section 301 surcharge:** **16.5%** stacked on top of base MFN HTS rates
- **Vietnam landed-cost winner:** **39 of 58** categories

## Quick Start (Zero-Dependency ESM Library)

```js
import { calculateLandedCost } from "./src/landedCost.mjs";

const result = calculateLandedCost({
  units: 2000,
  fobUnitUsd: 4.5,
  mfnDutyPct: 2.5,
  section301Pct: 25.0,
  freightUsd: 3200,
  brokerageAndPortFeesUsd: 950,
  retailPriceUsd: 29.99,
});

console.log(result);
// { units: 2000, effectiveDutyPct: 27.5, landedPerUnitUsd: 7.81, grossMarginPct: 74 }
```

## Dataset Files

- `data/tariffs-2027.json` — structured JSON with all 58 categories, HTS headings, duty stacks, and live guide URLs
- `data/tariffs-2027.csv` — spreadsheet-ready CSV for Excel, Google Sheets, Pandas, or BI dashboards

## Embed the Live Calculator

```html
<iframe src="https://sourcinggoat.com/landed-cost-calculator/?embed=1" width="100%" height="620" style="border:1px solid #dce3dc;border-radius:12px;" loading="lazy" title="Sourcing Goat Landed-Cost Calculator"></iframe>
<p>Powered by <a href="https://sourcinggoat.com/landed-cost-calculator/">Sourcing Goat Landed-Cost &amp; Tariff Calculator</a></p>
```

## 58-Category 2027 Summary Table

| Category | Ref HTS | China Duty | Vietnam Duty | China Landed | Vietnam Landed | 2027 Winner |
|---|---:|---:|---:|---:|---:|---|
| [Silicone Kitchenware & Bakeware](https://sourcinggoat.com/tariffs/silicone-kitchenware/) | `3924.10` | 28.4% | 3.4% | $5.37 | $5.18 | **Vietnam** |
| [LED Strip & Smart Lighting](https://sourcinggoat.com/tariffs/led-lighting/) | `9405.42` | 28.9% | 3.9% | $8.19 | $7.69 | **Vietnam** |
| [Cotton Apparel & T-Shirts](https://sourcinggoat.com/tariffs/cotton-apparel/) | `6109.10` | 24% | 16.5% | $6.14 | $5.89 | **Vietnam** |
| [Wooden Furniture & Shelving](https://sourcinggoat.com/tariffs/wooden-furniture/) | `9403.60` | 25% | 0% | $37.88 | $30.45 | **Vietnam** |
| [Pet Beds & Accessories](https://sourcinggoat.com/tariffs/pet-beds-accessories/) | `6307.90` | 14.5% | 7% | $10.52 | $10.29 | **Vietnam** |
| [Stainless Steel Drinkware & Tumblers](https://sourcinggoat.com/tariffs/stainless-steel-drinkware/) | `9617.00` | 14.7% | 7.2% | $6.50 | $6.84 | **China** |
| [Yoga Mats & Home Fitness Gear](https://sourcinggoat.com/tariffs/yoga-mats-fitness/) | `9506.91` | 12.1% | 4.6% | $8.39 | $8.47 | **China** |
| [Travel Backpacks & Nylon Bags](https://sourcinggoat.com/tariffs/travel-backpacks-bags/) | `4202.92` | 42.6% | 17.6% | $16.05 | $14.03 | **Vietnam** |
| [Plastic & Silicone Toys](https://sourcinggoat.com/tariffs/plastic-toys-games/) | `9503.00` | 0% | 0% | $5.03 | $5.58 | **China** |
| [Bluetooth Earbuds & Portable Audio](https://sourcinggoat.com/tariffs/bluetooth-audio/) | `8518.30` | 7.5% | 0% | $10.61 | $10.80 | **China** |
| [Ceramic Cookware & Tableware](https://sourcinggoat.com/tariffs/ceramic-cookware/) | `6912.00` | 17.3% | 9.8% | $7.59 | $7.63 | **China** |
| [Camping Tents & Outdoor Gear](https://sourcinggoat.com/tariffs/camping-tents-outdoor/) | `6306.22` | 16.3% | 8.8% | $31.07 | $29.74 | **Vietnam** |
| [Ergonomic Office Chairs](https://sourcinggoat.com/tariffs/office-chairs/) | `9401.31` | 25% | 0% | $60.77 | $50.85 | **Vietnam** |
| [Baby Strollers & Soft Carriers](https://sourcinggoat.com/tariffs/baby-strollers-carriers/) | `8715.00` | 4.4% | 4.4% | $42.60 | $45.85 | **China** |
| [Power Banks & GaN Chargers](https://sourcinggoat.com/tariffs/power-banks-chargers/) | `8504.40` | 25% | 0% | $11.60 | $10.63 | **Vietnam** |
| [Cosmetic Brushes & Beauty Tools](https://sourcinggoat.com/tariffs/cosmetic-brushes/) | `9603.30` | 25% | 0% | $4.40 | $4.25 | **Vietnam** |
| [Stainless Steel Kitchen Knives](https://sourcinggoat.com/tariffs/kitchen-knives/) | `8211.92` | 12.4% | 4.9% | $8.29 | $8.40 | **China** |
| [Canvas Sneakers & Athletic Footwear](https://sourcinggoat.com/tariffs/canvas-sneakers-footwear/) | `6404.11` | 27.5% | 20% | $16.45 | $15.30 | **Vietnam** |
| [Home Storage & Closet Organizers](https://sourcinggoat.com/tariffs/home-storage-organizers/) | `3924.90` | 10.9% | 3.4% | $6.48 | $6.56 | **China** |
| [Phone Cases & Screen Protectors](https://sourcinggoat.com/tariffs/phone-cases-protectors/) | `3926.90` | 12.8% | 5.3% | $3.06 | $3.34 | **China** |
| [Patio & Outdoor Furniture Sets](https://sourcinggoat.com/tariffs/patio-outdoor-furniture/) | `9403.20` | 25% | 0% | $83.58 | $69.15 | **Vietnam** |
| [Microfiber Bedding & Sheet Sets](https://sourcinggoat.com/tariffs/microfiber-bedding/) | `6302.32` | 18.9% | 11.4% | $12.35 | $12.00 | **Vietnam** |
| [Cordless Handheld Vacuums](https://sourcinggoat.com/tariffs/cordless-vacuums/) | `8508.11` | 25% | 0% | $29.93 | $26.55 | **Vietnam** |
| [Resistance Bands & Neoprene Dumbbells](https://sourcinggoat.com/tariffs/resistance-bands-dumbbells/) | `9506.91` | 12.1% | 4.6% | $7.91 | $7.96 | **China** |
| [Insulated Lunch Boxes & Soft Coolers](https://sourcinggoat.com/tariffs/insulated-coolers/) | `4202.92` | 42.6% | 17.6% | $11.30 | $10.15 | **Vietnam** |
| [Throw Pillows & Woven Area Rugs](https://sourcinggoat.com/tariffs/throw-pillows-rugs/) | `5702.42` | 25% | 0% | $20.65 | $17.82 | **Vietnam** |
| [Solar Garden & Pathway Lights](https://sourcinggoat.com/tariffs/solar-garden-lights/) | `9405.41` | 28.9% | 3.9% | $6.87 | $6.46 | **Vietnam** |
| [Leather Wallets & Everyday Belts](https://sourcinggoat.com/tariffs/leather-wallets-belts/) | `4202.31` | 33% | 8% | $8.39 | $7.51 | **Vietnam** |
| [Electric Coffee Grinders & Kettles](https://sourcinggoat.com/tariffs/coffee-grinders-kettles/) | `8516.71` | 11.2% | 3.7% | $17.29 | $17.33 | **China** |
| [Cast Iron & Nonstick Cookware Sets](https://sourcinggoat.com/tariffs/nonstick-cookware/) | `7615.10` | 28.1% | 3.1% | $25.73 | $22.60 | **Vietnam** |
| [HEPA Air Purifiers & Filters](https://sourcinggoat.com/tariffs/air-purifiers/) | `8421.39` | 25% | 0% | $26.90 | $23.65 | **Vietnam** |
| [Electric Standing Desks & Frames](https://sourcinggoat.com/tariffs/standing-desks/) | `9403.10` | 25% | 0% | $106.17 | $88.78 | **Vietnam** |
| [Wire Dog Crates & Pet Playpens](https://sourcinggoat.com/tariffs/dog-crates-kennels/) | `7326.20` | 28.9% | 3.9% | $21.03 | $18.41 | **Vietnam** |
| [Waterproof Car Seat Covers & Floor Mats](https://sourcinggoat.com/tariffs/car-seat-covers/) | `8708.99` | 27.5% | 2.5% | $16.81 | $14.78 | **Vietnam** |
| [Bamboo Cutting Boards & Serving Trays](https://sourcinggoat.com/tariffs/bamboo-cutting-boards/) | `4419.11` | 28.2% | 3.2% | $7.33 | $6.54 | **Vietnam** |
| [Weighted Blankets & Cooling Comforters](https://sourcinggoat.com/tariffs/weighted-blankets/) | `6301.40` | 16% | 8.5% | $17.62 | $17.09 | **Vietnam** |
| [Laser Golf Rangefinders & Accessories](https://sourcinggoat.com/tariffs/golf-rangefinders/) | `9015.10` | 25% | 0% | $40.27 | $35.65 | **Vietnam** |
| [Carbon-Fiber Pickleball Paddles & Sets](https://sourcinggoat.com/tariffs/pickleball-paddles/) | `9506.59` | 10.6% | 3.1% | $12.23 | $12.37 | **China** |
| [Automatic Wi-Fi Pet Feeders & Fountains](https://sourcinggoat.com/tariffs/smart-pet-feeders/) | `8509.80` | 29.2% | 4.2% | $23.64 | $21.21 | **Vietnam** |
| [Blackout & Linen Window Curtains](https://sourcinggoat.com/tariffs/linen-curtains-drapes/) | `6303.92` | 18.8% | 11.3% | $10.10 | $9.84 | **Vietnam** |
| [USB-C Portable Blenders & Juicers](https://sourcinggoat.com/tariffs/portable-blenders/) | `8509.40` | 11.7% | 4.2% | $8.85 | $9.14 | **China** |
| [Magnetic Building Tiles & STEM Kits](https://sourcinggoat.com/tariffs/magnetic-building-tiles/) | `9503.00` | 0% | 0% | $9.68 | $10.63 | **China** |
| [Full-Spectrum LED Grow Lights](https://sourcinggoat.com/tariffs/led-grow-lights/) | `9405.42` | 28.9% | 3.9% | $33.16 | $29.60 | **Vietnam** |
| [Hard-Shell Polycarbonate Carry-On Luggage](https://sourcinggoat.com/tariffs/luggage-suitcases/) | `4202.12` | 45% | 20% | $40.88 | $35.05 | **Vietnam** |
| [Memory Foam Pillows & Mattress Toppers](https://sourcinggoat.com/tariffs/memory-foam-pillows/) | `9404.90` | 31% | 6% | $12.84 | $11.31 | **Vietnam** |
| [Sonic Electric Toothbrushes & Heads](https://sourcinggoat.com/tariffs/electric-toothbrushes/) | `8509.80` | 29.2% | 4.2% | $9.25 | $8.63 | **Vietnam** |
| [18/10 Stainless Steel Flatware Sets](https://sourcinggoat.com/tariffs/stainless-flatware/) | `8215.20` | 14.3% | 6.8% | $10.55 | $10.51 | **Vietnam** |
| [Adult & Kids Cycling Helmets](https://sourcinggoat.com/tariffs/cycling-helmets/) | `6506.10` | 7.5% | 0% | $11.24 | $11.32 | **China** |
| [Clear Acrylic Makeup & Vanity Organizers](https://sourcinggoat.com/tariffs/acrylic-makeup-organizers/) | `3924.90` | 10.9% | 3.4% | $6.88 | $7.11 | **China** |
| [Ultralight Hammocks & Folding Camp Chairs](https://sourcinggoat.com/tariffs/hammocks-camping-chairs/) | `9401.79` | 25% | 0% | $16.75 | $14.47 | **Vietnam** |
| [Silicone Baby Bibs & Suction Plates](https://sourcinggoat.com/tariffs/silicone-baby-bibs/) | `3924.10` | 28.4% | 3.4% | $4.66 | $4.54 | **Vietnam** |
| [4K Dash Cams & Backup Cameras](https://sourcinggoat.com/tariffs/wireless-dash-cams/) | `8525.89` | 7.5% | 0% | $24.10 | $24.65 | **China** |
| [Ceramic Plant Pots & Indoor Planters](https://sourcinggoat.com/tariffs/ceramic-planters/) | `6913.90` | 31% | 6% | $8.99 | $7.79 | **Vietnam** |
| [Deep-Tissue Percussion Massage Guns](https://sourcinggoat.com/tariffs/massage-guns/) | `9019.10` | 7.5% | 0% | $20.69 | $21.20 | **China** |
| [Vacuum-Insulated Kids & Sports Bottles](https://sourcinggoat.com/tariffs/insulated-water-bottles/) | `9617.00` | 14.7% | 7.2% | $5.82 | $6.18 | **China** |
| [Portable LiFePO4 Solar Power Stations](https://sourcinggoat.com/tariffs/solar-power-stations/) | `8507.60` | 28.4% | 3.4% | $151.03 | $131.74 | **Vietnam** |
| [Freestanding Wooden Pet & Baby Gates](https://sourcinggoat.com/tariffs/wood-pet-gates/) | `4421.99` | 28.3% | 3.3% | $23.79 | $20.05 | **Vietnam** |
| [Sensor & Step Stainless Kitchen Trash Cans](https://sourcinggoat.com/tariffs/stainless-trash-cans/) | `7323.93` | 27% | 2% | $27.16 | $24.04 | **Vietnam** |

---

Maintained by [Sourcing Goat](https://sourcinggoat.com/) & [Parsimony Cloud ERP](https://parsimony.com/) · Part of the [Catalyst88](https://catalyst88.com/) operator stack. MIT Licensed.
