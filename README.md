# Rookie2Pro · R2P 入门派

**English** · [简体中文](README.cn.md)

*Every hobby deserves a good start.*

Rookie2Pro helps beginners try a hobby, decide what gear they actually need, and keep track of their first session. The Chinese brand is **入门派**, abbreviated **R2P**.

[Open the prototype](rookie2pro.html) · [Quick start](#quick-start) · [Maintainer notes](#maintainer-notes)

The prototype is a single HTML file with a Simplified Chinese interface. The documentation is available in English and Chinese.

## Quick start

Download `rookie2pro.html` and open it in a modern browser. The page includes its styles, scripts, catalog, and images. No build step, account, or backend is required. External references and retailer pages require internet access.

For a stable browser storage origin, run this command from the folder containing the HTML file using Python 3.

```sh
python -m http.server 8000 --bind 127.0.0.1
```

Visit [Rookie2Pro on localhost](http://127.0.0.1:8000/rookie2pro.html). On Windows, use `py` in place of `python` if needed. Press `Ctrl+C` to stop the server. A repository viewer may show the HTML source. Download the file to run it locally.

## Try a first ride

1. Open **探索活动** (Explore) and choose **骑行** (Cycling). Read the pre-ride checks and the guidance for starting, braking, and riding in traffic.
2. Open **骑前清单** (Pre-ride checklist) and select **加入我的手册** (Add to my guide). Check off each step as you complete it.
3. In **装备库** (Gear), select **自行车** (Bikes). Add the TILT 120 and RC100 V3 to **对比** (Compare). Toggle **只看差异** (Differences only) to compare their intended surfaces and storage needs.
4. Save an item with the heart button. Open **我的收藏** (Saved) to revisit your guide and gear.

## What you can explore

The current catalog covers **4 activities, 14 categories, and 38 products**. Compare up to four items in the same category.

| Activity | First decision | Gear categories | Items |
| --- | --- | --- | ---: |
| Table tennis | Choose a racket by grip, playing habits, and budget | Rackets, balls, shoes | 11 |
| Cycling | Prepare for a first ride and check equipment | Bikes, helmets, front lights, bottles, bags | 12 |
| Pour-over coffee | Pick a flavor profile and calculate water from a coffee dose | Beans, drippers, kettles | 6 |
| Photography | Pair a camera and lens by subject, cost, and weight | Camera bodies, prime lenses, zoom lenses | 9 |

## Data and limitations

- **Prices** are snapshots. Some reflect promotions or entry prices for a product series. Coffee prices are in USD. The other three catalogs use CNY. Check the linked source for the exact variant, availability, and current price.
- **Progress** stays in the current browser. Activity bookmarks and checklist entries use `r2p-v1`. Product favorites and comparisons use `r2p-store`. There is no account sync. Clearing site data removes these records. A local file and a localhost URL may have separate saved lists.
- **Scope** includes introductory guidance and product comparison. Checkout, live inventory, and live price updates are outside the prototype.

## Maintainer notes

Keep [rookie2pro.html](rookie2pro.html), [README.md](README.md), and [README.cn.md](README.cn.md) together. The HTML file contains the application and its data.

| Area | Code to inspect |
| --- | --- |
| Activity guides and checklists | `activities`, `guide()`, `tick()` |
| URL fragments and navigation | `syncPage()`, `render()` |
| Product cards and filtering | `goodsData`, `buildCatalog()`, `productCard()` |
| Product details and comparisons | `traitSets`, `productPage()`, `comparePage()` |

Saved items and links depend on numeric array positions. Preserve existing positions or migrate saved references when reordering items. When adding products, check the saved-ID bounds, comparison URL parser, category shortcuts, and matching image and stage entries.

After an edit, test one complete flow on both mobile and desktop widths. Open a guide, save progress, filter gear, compare two products, and reload to verify the saved state.
