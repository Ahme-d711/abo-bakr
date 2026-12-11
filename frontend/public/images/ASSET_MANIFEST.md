# Abo Bakr Souq — Visual Asset Manifest

All images are stored locally under `frontend/public/images/` and rendered via `next/image`. No external image URLs are requested at runtime.

## 1. Original AI-Generated Brand Photography (Nano Banana / `generate_image`)

| Asset Path | Category | Aspect |
| --- | --- | --- |
| `/images/hero/hero-main.jpg` | Homepage Hero | 16:9 |
| `/images/branches/al-souq.jpg` | Al Souq Branch Showcase | 4:3 |
| `/images/branches/al-atara.jpg` | Al Atara Branch Showcase | 4:3 |
| `/images/promotions/ramadan-seasonal-box.jpg` | Seasonal Promo Banner | 16:9 |
| `/images/promotions/spices-heritage-banner.jpg` | Heritage Spices Banner | 16:9 |
| `/images/about/brand-story-market.jpg` | About / Brand Story | 4:3 |
| `/images/categories/rice-grains.jpg` | Category: Rice & Grains | 1:1 |
| `/images/categories/oils-essentials.jpg` | Category: Oils & Essentials | 1:1 |
| `/images/categories/pasta-legumes.jpg` | Category: Pasta & Legumes | 1:1 |
| `/images/categories/spices-seasonings.jpg` | Category: Spices & Seasonings | 1:1 |

## 2. Licensed Local Fallback Photography (Unsplash Free License, Stored Locally)

During asset generation, the image generation model (`gemini-nano-banana-3`) returned `HTTP 503 UNAVAILABLE` capacity errors on subsequent batches. Per project instructions, properly licensed local photographs were saved directly to `public/images/` for the remaining 4 categories and 20 product photographs:

- Categories: `nuts-dried-fruits.jpg`, `herbs-natural.jpg`, `tea-beverages.jpg`, `household-essentials.jpg`
- Products: `egyptian-white-rice.jpg`, `basmati-gold-rice.jpg`, `extra-virgin-olive-oil.jpg`, `pure-sunflower-oil.jpg`, `natural-baladi-ghee.jpg`, `artisan-penne-pasta.jpg`, `red-lentils-pack.jpg`, `fava-beans-baladi.jpg`, `smoked-paprika-jar.jpg`, `ground-turmeric-jar.jpg`, `egyptian-cumin-jar.jpg`, `seven-spices-blend.jpg`, `roasted-almonds-bowl.jpg`, `premium-medjool-dates.jpg`, `chamomile-hibiscus-herbs.jpg`, `clover-raw-honey-jar.jpg`, `ceylon-black-tea.jpg`, `turkish-cardamom-coffee.jpg`, `green-cardamom-pods.jpg`, `pistachios-roasted.jpg`

## 3. Official Brand Logo (Preserved Untouched)

- `/logo.png` — Official Abo Bakr Souq logo (preserved unmodified).
