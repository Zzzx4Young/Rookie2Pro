# Rookie2Pro · R2P 入门派

**English** · [简体中文](README.cn.md)

*Every hobby deserves a good start.*

Rookie2Pro helps beginners plan a first session, decide what to borrow or buy, and ask other players a specific question. The Chinese name is **入门派**, abbreviated **R2P**.

[Single-file demo](rookie2pro.html) · [Product requirements](docs/PRD.md) · [中文需求文档](docs/PRD.cn.md)

## Verifying the two prototypes

- **Single-file demo** ships with this repository. The walkthrough and sample counts below apply only to the root HTML file. In a Git checkout, run `git show 79db238:rookie2pro.html | sha256sum` and compare the baseline digest with the [change log in Chinese](docs/PROTOTYPE-V1-CHANGES.cn.md).
- **Multi-file V1.0 interactive prototype** illustrates flows across pages. Neither historical archive compared on 2026-12-15 ships in that commit. Request the archives from the publisher by SHA256 in the change log, verify them, extract each and open its `index.html`. The repository alone cannot reproduce those interactions. Neither demo establishes product acceptance.

## Quick start

Extract the project archive and open `rookie2pro.html` in a modern browser. The Simplified Chinese prototype includes its catalog, images and example discussions. No installation or account is required. External sources and retailer links require internet access.

1. Open **探索活动** (Explore), select table tennis and set the bat budget to zero. Try the borrowing path, save the guide and check one task.
2. In **装备库** (Gear), open a bat, inspect its historical quotes and select two bats. In **对比** (Compare), toggle differences and save a favorite.
3. Start a discussion from a product. Check its preselected activity and gear. Open **社区** (Community) to filter unanswered questions and try replying.
4. Return to **我的** (My space) to resume the guide, reopen favorites and review your posts.

## What is in the prototype

**4 activities · 14 categories · 38 products · 12 example threads** as of 2026-12-13. Each activity has a three-task guide and three example threads.

| Activity | Categories | Products | Decision aid |
| --- | --- | --- | --- |
| Table tennis | Bats and blades, balls, shoes | 11 | Match purpose, grip and budget. Inspect historical price ranges and unit costs. |
| Cycling | Bikes, helmets, front lights, bottles, bags | 12 | Review pre-ride checks, low-speed practice and safety questions. |
| Pour-over coffee | Beans, drippers, kettles | 6 | Plan the full brew. Choose a dose to calculate the first pour and total water. |
| Photography | Bodies, prime lenses, zoom lenses | 9 | Choose a subject and budget, then check kit cost, weight and field of view. |

## How the modules work together

- **Explore and guides** let users try an activity before buying. Saving a guide and completing its tasks are independent.
- **Gear and comparison** share product details. Filter by activity, category, stage and keyword. Compare up to four items in one category. Only table tennis currently aggregates historical quotes into ranges. Coffee uses US dollar references. Other activities use yuan. Prices can change.
- **Community** groups help requests, experiences, reviews and tutorials by activity. A post may include one image and up to three products from the same activity. Users can reply, like, save, hide and restore threads.
- **My space** brings together saved guides, gear, threads and personal posts. Data stays in the current browser. Changing the address, switching browsers or clearing browsing data can make records unavailable. Posts are visible locally only.

## Reading the requirements

[English](docs/PRD.md) and [Simplified Chinese](docs/PRD.cn.md) follow the same structure. Sections 1–4 cover discovery, safety and gear decisions. Sections 5–7 cover AI, community, accounts and operations. Sections 8–9 define V1.0 scope, proposed acceptance scenarios and product metrics. The walkthrough above describes the prototype only.
