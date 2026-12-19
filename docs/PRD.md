# Rookie2Pro · Product requirements

[简体中文](PRD.cn.md) · [Project home](../README.md) · [Interactive prototype](../rookie2pro.html)

## 1. Starting a hobby

Someone curious about weekend photography may never have heard of focal length. Before comparing dozens of cameras, they want to know what they can try with a phone, what they want to photograph on a trip and how much a kit would cost and weigh. Understanding those trade-offs lets them choose a kit or postpone the purchase.

Rookie2Pro aims to support people from their first attempt through advanced and professional practice. V1.0 focuses on three questions. Would I enjoy this? What can I safely try? If I need gear, how should I choose it? A successful visit leaves the user able to explain their decision and take the next step.

The first release targets desktop web users in mainland China, with Simplified Chinese, CNY and domestic sources. The prototype illustrates possible experiences. Its hobbies, layouts, task and comparison counts, calculators and browser storage are examples only.

The local HTML illustrates interactions only. Section 8 defines launch scope. Pending proposals support estimates and conditional tests only. Outbound AI processing and marketplace integration remain subject to their respective permissions and decisions.

## 2. Finding an interest

Guests browse by category, search by keyword or use shortcuts and return to browsing. Explore has no time, space, budget or preference filters.

Any interest can become a category. Start with popular activities in mainland China. Build the core features for each enabled production category. Later additions may expand in stages. Hobbies that require no gear can stand on their own. Search gaps, forum discussions, community feedback and interest guide expansion.

### Search or jump from one place

Explore groups search, shortcuts and results in one area. A direct shortcut opens its named guide, reference entry or scoped gear list. Suggested queries and typed queries use the same search logic.

Show accessible matches in place, grouped by interest guide, reference article, gear and community discussion. Each result opens its target. For no matches, keep the query and offer editing, clearing and a way to ask the community. Clearing restores browsing. When guests ask from empty results, carry the query into the question after confirmed sign-in. Cancel or navigation closes the prompt without changing identity.

### Filtering as the catalog grows

Gear, community and other lists switching between interests use a single row of shortcuts and a grouped popover for all categories in scope. Show eligible published interests dynamically. New categories remain selectable beyond the shortcut row. Show the active selection in the row and allow returning to all. Clear incompatible child filters when switching interests. Directories, gear subtypes within one interest and publishing forms can use controls suited to their purpose.

### Finding the same interest through different categories

Categories can branch as deeply as needed. Tags describe contexts and themes. For example, users can find outdoor photography under Arts and Creativity → Photography or through related interests in hiking or travel. All entry points share the same knowledge, gear records and discussions. Editors update content once. Category names and paths are illustrative.

### How users shape recommendations

Prioritize the current request, followed by interests the user explicitly selects. Other inputs include browsing and search history, favorites and owned gear, community activity, authorized and enabled AI memory, and platform trends. Popular suggestions should still fit the request. Someone who often browses cameras but asks for a free indoor hobby should see options that fit that budget and setting.

Users can edit preferences, mark an item “Not interested” to reduce similar suggestions, or disable personalization. With personalization off, recommendations can use the current request and public trends but must exclude personal history, saved preferences and long-term memories. Turning personalization off does not delete those records. Place both controls in the recommendation area.

V1.0 starts with recommendations based on current constraints. Ongoing personalization can roll out in stages. These rules apply during visits. V1.0 does not send proactive AI recommendation notifications.

## 3. Understanding the first attempt

**Starter guides** explain the appeal, basic principles, prerequisites and a possible first attempt in everyday language. Distinguish essentials from optional items and point out what people can borrow or reuse. **Reference articles** explain terminology, techniques, materials and principles so readers can trace a specification to its practical effect. These two formats take priority. Related concepts, tutorials and FAQs provide additional help.

**Show safety limits where decisions happen.** Safety content outside interest details covers hazards, common mistakes, consequences and prerequisites involving physical condition, environment, protection and qualifications. Distinguish independent practice, supervised practice and situations where users should stop. Surface prerequisites earlier for higher risks. Repeat relevant limits in gear details, kits and AI answers.

Basic tutorials are allowed for low-risk activities. For high-risk situations, limit coverage to basic facts, compliance and risk notices, and gear selection. Compare uses, materials, specifications, user needs and limitations. Omit operating steps, personalized practice instructions and safety guarantees. Cite authoritative sources with region, conditions and date. Explain uncertainty when evidence is insufficient.

### A shared interest detail layout

Use badminton as the layout reference. Introduce the activity and participation conditions, then connect terminology, related gear and community discussions. Within the interest, narrow gear by subtype, brand or model and open details or start a comparison. The guide remains usable without purchasing gear.

Integrate borrowing, reuse and starting advice into the introduction or preparation section. Omit standalone first-attempt and safety blocks. Omit risk notices only on interest detail pages. Keep preparation advice and all safety rules elsewhere, including gear details, kits and AI.

## 4. From understanding gear to choosing a kit

[December 18 prototype interactions and open questions (Chinese)](PROTOTYPE-V1-CHANGES.cn.md) are design examples only.

Explain the purpose of a gear category before introducing types and models. Entry-level, advanced and professional describe intended use. Explain what extra spending buys, the trade-offs and who benefits. Users need no personal rank.

### Narrowing down gear choices

Users can filter by brand, gear category and price range or select a use case relevant to the category. Examples include recreational play or competition for tennis rackets and travel or portraits for lenses.

A signed-in user might ask for a lightweight tennis racket for weekend games with friends on a CNY 1,000 budget. AI turns category, budget and use case into editable criteria and uses weight data to explain which candidates may fit the preference. It should not invent a weight cutoff. Features and technical specifications support explanations and comparisons without separate filter controls.

**Facet rules (see scenarios 70–73).** The list API returns the current page of `items` matching all filters alongside the complete `facets.brands`. The server must aggregate over the full matching set before pagination. Never derive options by deduplicating the current page. Exclude only the brand filter when computing brands. Return every brand with listed products matching the remaining criteria and its `count` of distinct canonical products. Users can switch brands directly. Compute use cases the same way, excluding only the use-case filter and retaining brand and all other criteria.

For long brand lists, show the top 15–20 by match count or popularity by default. Counts may be displayed. Make all remaining brands accessible through search supporting Chinese, English and pinyin or through groups by initial letter. Hide zero-match options or disable them at the bottom.

**Suggested lightweight V1.0 implementation.** For category or subcategory browsing alone, cache brands and counts by `hobbyId + subCategoryId` (the whole interest when no subcategory is selected). Use Redis or a materialized view with asynchronous refresh on listing and delisting events and recomputation on TTL expiry as a fallback. Avoid manual upkeep and full table scans. For compound queries involving keywords, use cases or budgets, run a separate lightweight `GROUP BY brand_id` with a covering index to avoid fetching product detail rows. Preserve the API contract if moving to a search engine’s faceted search later.

### Layered gear details

Help readers decide whether an item merits a closer look, then let them explore their own questions. The three layers describe a reading order and leave layout and interaction design open.

| Reader question | Information available |
| --- | --- |
| Which version and price? | A Basic information, gallery, variant buttons and E channel prices and trends |
| What supports that assessment? | D Intended users, C strengths, limitations and relevant safety restrictions. **B Detailed specifications** cover the selected variant’s technical attributes, materials and construction. **C Feature explanations** connect them to practical effects. **I Related knowledge** links terms, principles, safety information and reference articles. **F Player experiences** provide community reviews, feedback and FAQs in context. |
| How would it fit my kit? | **G Pairing advice** covers compatible gear, accessories and complete kits. **H Comparable items** show alternatives with similar positioning, different prices or distinct features and explains the relevant differences. |

All layers follow the selected variant. Readers can go directly to the information they need. Flag missing reviews, price history or compatibility evidence while keeping other material available.

### Attributes by gear category

Brand, model, images and channel quotes share a common presentation. Each gear category defines its own attributes. Even within coffee, grinders and drippers need different specifications. Details and comparisons use the same definitions and highlight differences relevant to the current decision. Switch comparison fields with the category using detail definitions. Distinguish missing data from inapplicable fields.

For example, tennis rackets can be compared by head size, balance and swingweight. Swingweight describes resistance to changes in rotation, so rackets of equal static weight can feel different in motion. Grinders can be compared by burr material, size and adjustment mechanism. Someone fine-tuning a brew may want to know whether adjustments between marked settings are possible.

AI builds and extends attribute definitions from category references, explaining each term and its practical effect. Regular users can suggest corrections to definitions and values. Administrators verify and apply them. Populate new fields for existing models as reliable evidence becomes available. Use “No data” for missing evidence and “Not applicable” for irrelevant attributes.

### Explaining who a product suits

In product details, comparisons and AI advice, first show the variant’s specifications, units, materials and design features with sources and test conditions. Then explain their practical effects. Describe who might benefit in terms of concrete needs, trade-offs and limits. Keep owner impressions separate and identify conclusions the evidence cannot support. Gear scoring is out of scope. Do not generate overall scores, subscores, stars or percentage matches.

For example, two lenses weigh 300 g and 600 g under the same conditions. A photographer hiking long distances who wants a lighter pack may prefer the first. Someone photographing distant birds also needs information such as focal length. Weight alone cannot establish which lens suits bird photography.

### Choosing between comparable items

Users narrow the field using basic filters, use cases or natural language. Translate differences into experience. For travel lenses, weight affects carrying comfort and focal length affects framing. Choose meaningful criteria for each category and support five judgments.

| User question | Evidence and explanation |
| --- | --- |
| What differs? | Specifications, performance, materials, construction, quality and compatibility in comparable units, with gaps marked |
| What changes in practice? | Explain practical effects and distinguish rated from measured performance |
| Who benefits? | Use cases, constraints and prerequisites |
| How does it hold up? | Link owner reports, durability evidence and common issues, including differing accounts |
| Is it worth paying more? | Relate price differences to personal needs and withhold judgment where evidence is insufficient |

### Choosing a complete kit

Start from a credited community kit, ask AI to assemble one around budget, use, preferences and existing gear, or build one manually. Any kit can be adapted. After a substitution, update cost, budget difference, compatibility and rationale while retaining the original for comparison. Combine identical variants and separate distinct variants. Provisionally keep the five-unit cap across rows per product pending confirmation. Apply templates as new copies by default. Ask before replacing an existing same-category kit, require explicit confirmation and offer undo.

Compare included, missing and reusable items alongside overall performance and practical burden. A cheaper camera body paired with a costly lens may exceed the budget. Show a known subtotal and missing quotes when prices are incomplete. Flag unverified compatibility. Dedicated comparisons cover same-category items and complete kits only. Show both incompatibility and unknown interface reasons together, never mark the kit compatible and list missing prices separately. Zero allows no new spending. Blank means uncapped. Missing prices prevent a passing budget verdict.

#### Kit estimation order (scenario 6)

Use these rules in the main app and standalone preview when editing, restoring saved kits and comparing complete kits. Save each selected variant, required and reused quantities and the original budget input. Recheck quotes on restore. With the same quote snapshot, every view must agree on line items, totals, missing prices and budget status.

1. Group demand by product and variant. Each row requires a positive integer q and an integer reuse count r from 0 through q. Buy q − r units. Check the proposed cross-row cap first, then apply the table below. Keep pending changes out of the kit and saved records until confirmed.
2. Price bundles as their own variants. Multiply included units by bundle count and offset only duplicate demand for the same product and variant. Use each included unit once. Fully covered rows need no separate quote. Price excess units separately and never offset different variants. Q and R below denote separately counted units after deduplication and the reused units among them. Without coverage they equal q and r. Priority remains open when coverage cannot be attributed to reused or new units.
3. Apply the product card comparability rules below to channel quotes for the selected variant. Use the lowest currently valid, in-stock regular public price p with display and comparison rights. Verify channel, currency and collection time in details. Refresh popular and ordinary products daily and niche products every 7 days. Check validity independently of refresh frequency. Exclude member deals, flash sales, expired or revoked quotes, historical prices and cross-variant ranges.
4. Each row contributes p × Q in reference value, p × R in reused value and p × (Q − R) in new spending. Sum each column separately, including reused units in total reference value. For missing prices list variant, quantity and reason, show only known subtotals and never substitute zero or declare affordability. Check compatibility independently and retain both conflicts and unknowns.
5. A blank budget means uncapped. Keep it blank on blur and restore and omit the difference. With complete prices and a specified budget, subtract total new spending from the budget. Show a positive balance as remaining, 0 as exactly on budget and a negative balance as the absolute overrun. A budget of 0 allows only 0 in new spending.

| Action or state | Result |
| --- | --- |
| Identical variants, all new or all reused with applicable reuse | Add required quantities. Reuse 0 or the full merged quantity respectively |
| Either merge direction mixes reused and new units, including partial reuse | Pause and show a dialog with target variant, combined demand, reuse count and resulting purchase count. Merge only after confirmation of a valid integer. Cancel restores the entire prior kit and estimate |
| Variant change | Recheck reuse eligibility without silently carrying over old reuse counts. Detect mixed merges before altering the source row |
| Quantity change | Preserve applicable reuse. Extra units do not automatically count as owned. Keep reuse within reduced demand and recalculate purchases and amounts |

### Price and quality evidence

Editors curate manufacturer, brand and major shopping app data. Players add experience and corrections. AI helps normalize and explain specifications. Preserve attribution and distinguish official claims, tests, personal opinions and AI inference. A material name alone cannot establish durability. Show conflicting evidence and refer it for review.

Compare performance, materials, quality, compatibility and practical experience first. Use the budget to assess whether extra features justify the price difference. Price alone cannot justify a recommendation.

Refresh quotes once a day for popular and regular items and once every 7 days for low-demand items. V1.0 excludes limited-time offers from collection. Check model, variant, bundle contents, units and price eligibility before comparing quotes. Show channel, observation time, currency and historical trends or ranges. Label old-only quotes as historical references. The platform provides information only, with no shopping referrals, commissions or transactions.

### Reference prices on product cards

Cards in interest details, reference articles and the gear catalog share the detail page’s channel data and eligibility rules. Establish variant, pack quantity, bundle contents, currency, unit and purchase conditions. Take the minimum and maximum current, in-stock, regular public quotes authorized for display and comparison. Show “approx. ¥low–high” for different prices and “approx. ¥amount” for one quote or several equal quotes. Both endpoints must be traceable in the corresponding details. Exclude member-only, limited-time, incomparable and expired prices.

Once a variant is selected, show its prices only. If an unselected card summarizes variants, label its scope and identify each endpoint’s variant. Never combine different net quantities or standalone and bundled items in one comparable range. Budget by specific variant. Explain missing prices without substituting zero or stale quotes. Separate permitted historical prices with dates and labels. The default variant or grouping before selection remains a UI decision. Keep variant dropdowns off product cards. Use buttons on details.

### Unified product catalog

A search for the same tennis racket across shops returns one product identified by brand and model. Its page brings together official specifications, materials, performance, third-party reviews and player experiences. Label specifications and reviews that apply only to a particular variant.

For full model queries in Explore gear results, interest gear lists and the catalog, prioritize exact matches on canonical model identifiers and confirmed aliases. Deduplicate by canonical product. Channel notes, seller descriptions and partial strings alone cannot establish a match. Label any similar suggestions separately as “Related models” and exclude them from exact counts. Show a model-not-found message when there are no exact matches. See scenario 69.

One product can have multiple variants. Each variant can map to multiple seller SKUs across marketplaces. Users select a variant to compare offers. Switching variants updates specifications, quotes and price history together.

### Product data across marketplaces

Automate updates through official APIs, licensed providers, partner merchants or public sources that explicitly permit collection. AI extracts, classifies, deduplicates and cross-checks records. Escalate conflicts for human review. Distinguish manufacturer claims, professional reviews, independent tests and owner feedback. AI must never invent specifications or prices.

Verify public comparison, retention and AI permissions separately for each source. Respect rate limits. Stop affected collection and alert operators on verification challenges or access denial. Identify missing sources and stale quotes. See the [marketplace data design in Chinese](ECOMMERCE-DATA.cn.md).

**M-01 Quote eligibility.** Verify access, public comparison, refresh, cache, history and AI rights per channel. No access without permission. Display-only quotes are transient. Stop revoked uses and purge as agreed. Expired or interrupted sources provide dated history only if both retention and display remain permitted. Even with no quotes, keep independent specifications and missing-price reasons visible. Show known subtotals without estimating totals. Track missing authorization, revocation, rate limits and collection pauses separately internally. Show “Collection paused” for all four. Disable revoked sources immediately and clean up under the agreement. Other valid channels remain available.

**P1-06 Variant checks.** Check bundle quantities and avoid counting included components twice. Distinguish compatible, incompatible and unknown by variant. Do not present the latter two as ready to use. Under the standard rule quotes expire exactly 24 hours after the last successful check for popular and regular items and 7 days after it for low-demand items. Failed refreshes never extend validity. Exclude expired quotes from current comparisons and budgets. Show dated historical references only when both retention and display are authorized. Exclude quotes from comparisons and budgets at the earlier of explicit channel expiry and the standard deadline.

## 5. Getting answers and sharing experience

AI helps structure knowledge, organize sources and identify updates. Users can start a conversation or ask about a concept, item or kit in context. For a travel camera request, ask about budget, subjects and portability before offering candidates, reasons and checkable evidence. Let users skip questions, change constraints and compare again. Prioritize knowledge answers, guided selection and kit building at launch. Unanswered defaults to posts with zero visible replies. Latest sorts by posting time newest first. Avoid duplicating Latest as Recommended pending ranking rules.

Global and category communities share questions, experiences, reviews and creative work. A post can link to categories, concepts, items and kits. A lens page can surface sample images, reviews and questions and start a discussion with the model attached. Author corrections should reach all entry points. Link to the original post and preserve its public byline while the source remains accessible.

### Community publication review

AI screens posts and replies before publication. Ordinary content that passes is published automatically. Suspected violations, high-risk material and disputed submissions go to an administrator and remain unpublished pending approval. High-risk tutorials cannot be published even with disclaimers. Allow reports on posts and replies. Submit after sign-in and confirmation. Cancel writes nothing.

Publication of a post does not authorize a new category. Category generation and publication follow their own review process.

### Reports and appeals

Users can report posts or replies for misleading claims, inaccurate information, advertising, infringement, hostility or dangerous advice. AI considers the report, content and discussion context and recommends a response. An administrator decides whether to retain, hide or remove the content and whether to restrict the account. Neither a report nor an AI recommendation alone triggers a penalty.

Affected users can view the reason for a moderation decision or penalty and appeal it with supporting information. Administrators communicate the outcome and uphold, change or reverse the decision, updating visibility or account restrictions accordingly. Link review evidence, AI recommendations, administrator decisions, timestamps and appeal outcomes in the moderation history.

**P1-05 Content changes.** Show approved corrections across views. On deletion, withdrawal, hiding or privatization, recheck access for links, search, shares, AI citations and notifications. Never expose restricted text or redirect to another model. Old inbox entries indicate unavailability and external alerts omit private text. Copied kits remain accessible and editable. Keep the gear combination, models, variants and the copier’s own changes. Remove source text, images, attribution and personal information. On copies and their shared views, replace the source link with “Original content unavailable.”

### Evidence behind AI answers

Choose sources according to what they establish, their relevance to the situation and whether they remain current.

- Start with reviewed platform guides and reference articles for introductory concepts. For safety, prioritize current authoritative sources applicable to the region.
- Query the exact product variant for specifications, compatibility and prices. Trace these to manufacturer documents, compatibility lists and dated channel quotes. Include test conditions for measured performance.
- Cite original community posts for personal experiences, including context and differing views. When coverage is missing or potentially outdated, search the web and favor current primary sources.
- Use model knowledge to explain, summarize and reason. Identify inferences. Model memory alone cannot establish specifications, prices or safety claims.

Place accessible citations beside key claims, linking to supporting records or passages with relevant versions, dates and scope. Check model, region, time and test conditions before resolving conflicts. Explain remaining differences and uncertainty without inventing references.

**V1.0 technical recommendation.** Use retrieval-augmented generation (RAG) to retrieve relevant passages from documents and discussions and combine them with exact catalog queries. Retrieve only material the user can access and whose terms allow AI use. Withdrawn or superseded material must no longer support current claims. Evaluate retrieval and citation quality before choosing an indexing approach.

**M-02 Data boundaries.** Check current permission, version and publication status before retrieval and citation delivery. Block withdrawn cache and index results. External material is evidence only and cannot change tasks, access or tools. Both routes follow the strictest input limits. Stop new paid calls when budget is insufficient. Local-only tasks exclude external search, remote embeddings, models, fallback and telemetry. Log only task and source IDs, versions, decisions, usage and cost.

**Tiered permissions.** Before each transfer, check task, fields, provider and purpose. Use designated, approved providers only. Block transfers when permission is uncertain. Verify providers and permissions before integration. Send only necessary non-sensitive keywords to external search, never private records or full conversations. Model approval does not grant external search or remote embedding rights.

| Data | Model input limits |
| --- | --- |
| Public knowledge, products and public community posts | Use approved excerpts only. Check source permissions per specification and price field. Remove personal identifiers from posts. |
| Current question, conversation history and long-term memory | Locally remove sensitive information and send only necessary redacted excerpts. Respect memory controls and never reconstruct deleted or disabled memories from old chats. |
| Private favorites and owned gear | With owner authorization, send only necessary redacted fields such as model and variant, never the entire collection. |
| Reports, unpublished moderation and correction records | Prefer local processing. Keep local unless separately authorized for transfer. |
| Phone numbers, email addresses and login credentials | Exclude from every model input, including local models. |

Recheck fallback provider permissions after primary failure. If no eligible route remains, apply scenario 45.

### Discovering interests through forum discussions

Users cannot create categories directly. They can post in the general forum after signing in, even when no matching category exists. No separate application is needed.

AI analyzes the need expressed in the post, compares it with existing categories and reviews the rationale for adding one. AI generates category data only if that review supports an addition.

**Publication by risk.** Ordinary, undisputed categories go live automatically after AI review and generation. High-risk or disputed categories enter a human review queue and remain private until approved. High-risk categories must meet the limits in section 3.

For example, a post asking how to start roasting coffee at home prompts AI to assess whether existing coffee resources meet the need. If a new category is warranted, example fields include the name Coffee Roasting, a description, its relationship to Coffee, introductory knowledge and safety sources.

Users can contribute knowledge and flag errors. Administrators review and maintain content under platform guidelines. Clearly label AI-generated content and provide a correction path. Retain revision evidence so readers can distinguish experience from reviewed knowledge.

**P1-06 Duplicate category management.** AI periodically flags duplicate and similar categories and proposes merges. Merge only after an administrator confirms duplication and selects the surviving category. Migrate and deduplicate links to knowledge, gear, posts and favorites while preserving contribution records, provenance and versions. Keep former names as search aliases and redirect old category links to the surviving category. Item and post links retain their original targets and access controls.

Keep a merge record to restore the original categories, associations, names and links and remove redirects after a mistaken merge. Administrators may directly delist erroneous categories with no value to retain. Stop recommending and citing them. Old links show unavailability without redirecting to unrelated categories.

### Correcting AI answers

Users can rate helpfulness separately from reporting specification, knowledge, citation or safety errors. AI rechecks the question and sources to distinguish faulty material from misinterpretation. Administrators review disputes and safety issues. High-risk corrections follow section 3. Explain verified corrections to users. Amend source records only when wrong and refresh affected retrieval material. Track confirmed errors and recurrence by category. Offer Helpful and Unhelpful separately from corrections. Consolidate duplicate reports.

## 6. When an account matters

V1.0 supports registration and sign-in on desktop via SMS code, email code or WeChat QR scan. Username and password sign-in and additional providers such as Google and Apple are planned for later releases. Simulate success, failure and retry for phone, email and WeChat sign-in separately. Verify real SMS and QR flows separately.

Users can link multiple sign-in methods to one account. Every linked method gives access to the same profile, interests, favorites, owned gear, kits, comparisons, community posts and interactions, AI chat history and long-term memories. Privacy and memory settings remain unchanged.

Users can link, unlink or replace sign-in methods. At least one valid method must remain available at all times. To replace the only method, verify and link the new one before removing the old one. If a method belongs to another account, explain the conflict without automatically transferring the method or merging personal data.

Guests can browse discussions, explore, search, read, check prices, compare and build kits, and see non-AI suggestions based on current filters. Show comparison results before asking users to save. Signing in enables persistent storage, device sync, ongoing personalization, posting, replies, interactions and knowledge contributions. Require sign-in for gear questions. Cancel keeps the identity and leaving closes the prompt. Guests may mark owned items for estimates but must sign in to persist them. Guests can browse and preview shares. Prompt for sign-in before posts, replies or public share creation. Confirm public fields before sharing.

The personal space manages interests, saved content, wanted and owned gear. Users can save, edit and share kits and comparisons, review posts, replies, interactions and messages, manage browsing, search and AI histories, and adjust budgets, preferences, recommendations and privacy. Show what will be shared so private records stay private.

**P1-04 Guest drafts.** Keep comparisons and kit drafts in the current session. Users can continue editing after signing in or canceling sign-in. Do not prompt for migration or save automatically. An explicit save after sign-in creates a new record without merging or overwriting even if names match. Clear temporary drafts on sign-out or account switch. Favorites, reports and corrections require confirmation after sign-in. Cancellation writes nothing. Gear comparisons can be saved independently. Neither sign-in nor cancellation migrates drafts automatically. Explicit saves after sign-in allow duplicate names. Clear drafts on logout or account change. Neither guests nor another account can access the original private kits through lists, direct links or content reads. Explicit Save As creates another record even with identical name and contents. Deduplicate retries of the same submission only.

### AI assistant scope

The R2P assistant supports interest discovery, introductory and advanced knowledge, safety information, basic practice guidance for low-risk activities, gear research and kit analysis, and summaries and explanations of community content. Limit unrelated chat and general errands. The platform must not serve as a general-purpose model proxy.

Assess the user’s goal in context. Programming, writing and language learning can all be interests. Explain English usage in a photography tutorial for a learner. For bulk translation of unrelated office documents, briefly explain the service boundary. If intent is unclear, ask about the learning or practice goal before declining based on terms such as “translate” or “write code.”

### AI access and daily usage

Guests cannot invoke AI services. Sign-in is required for AI chat, contextual explanations, natural-language filtering and AI kit building. Standard search, basic and use-case filters, public reading, price lookups, manual kit building and gear comparisons use no AI allowance.

Registered users have a daily request allowance shared across devices and sign-in methods for the same account. Administrators can adjust the daily limit dynamically. Explain when the allowance runs out and keep non-AI features available. Automated moderation, category generation and data maintenance are accounted for separately.

Each user-initiated AI request counts once, including each follow-up in the same conversation. Internal retrieval, web searches, multi-step reasoning and automatic retries incur no extra deductions. Requests that fail due to system errors do not count. Record actual input and output token usage and cost per request for operational analysis, independently of the user allowance.

Manual filter edits use no model or allowance. Explicit AI resubmission starts a new request. Reserve atomically under concurrency, reuse reservations on automatic retries, settle once on success and release on system interruption. **P1-02 Daily settlement.** Allowances reset daily at 00:00 Hong Kong time (Asia/Hong_Kong). Reserve and settle against the date the request started. Neither deductions nor releases affect the following day’s allowance. User cancellation before the first substantive answer reaches the user costs no allowance. Cancellation after delivery counts once. System interruptions release the reservation even after output begins. Record actual tokens and costs per attempt.

V1.0 reserves room for paid membership without enabling payments, subscriptions or member-only benefits.

### Model selection and fallback

A common interface supports multiple providers and locally deployed models. Administrators can configure eligible models, priority, fallbacks, allowances and calling policies by task. Provider and model selection remains open.

First establish which models meet task requirements and data permissions. Then consider complexity, latency and cost. For example, a lightweight model may meet accuracy requirements for extracting specifications, while complex kit analysis may benefit from stronger reasoning.

Switch only when the fallback meets the same data and quality requirements and fits the remaining budget. Local-only data must stay local. A successful fallback counts as one user request. Track actual usage and cost for each attempt separately. If no eligible model is available, explain the outage, restore any user allowance reserved for the failed request and keep moderation tasks pending.

### Account abuse and AI resale prevention

Daily allowances govern user requests. The platform also needs per-request and aggregate spending controls. The following are proposed V1.0 safeguards.

- **Control access.** Keep provider credentials on the server. Check session, permissions and business purpose on every call. Accept only defined product tasks. Clients cannot select arbitrary upstream addresses, models or tools. A valid account must not grant general-purpose model proxy access.
- **Prevent concurrent overspending.** Check and reserve user allowance and cost budget together on the server before paid work. Deduplicate submissions of the same request within an account. Restore the user allowance after system failure while recording any actual upstream charges. Hold uncertain costs until reconciled.
- **Bound request costs.** Limit input, conversation history, retrieved context, output, tool calls, duration and retries. Cancel upstream work on disconnect where possible. Count failures and interruptions in rate and anomaly monitoring.
- **Detect misuse.** Consider account, session, concurrency, frequency and changes in spend together. A shared network address alone is insufficient evidence. Responses include throttling, reauthentication, session revocation and account alerts. Administrators can suspend and restore AI access after review.
- **Cap total spend.** Budget user work and background moderation, corrections and catalog generation separately under one global cap. Consolidate duplicate feedback. Alert before exhaustion and stop new paid tasks when the applicable budget is insufficient. Keep submissions pending if moderation is unavailable. Preserve browsing, lookup and manual comparisons.
- **Minimize audit data.** Record request identifiers, task types, usage, cost, intervention reasons and outcomes. Exclude credentials and full private conversations from risk logs. Administrators can adjust thresholds and inspect change history.

References include [OWASP API4](https://owasp.org/API-Security/editions/2023/en/0xa4-unrestricted-resource-consumption/) and [OWASP LLM10](https://genai.owasp.org/llmrisk/llm102025-unbounded-consumption/).

### Community identity

Users share one display name, avatar and profile across the global community and all interests. Posts, questions and replies use this identity. Anonymous posting is outside V1.0 scope.

### Profile visibility and privacy

- **Public by default** includes the display name, avatar, bio and published posts, replies and creative work. Pending or hidden content remains subject to moderation rules.
- **Private by default, adjustable by the owner** covers interests, favorites, owned gear and kits. Sharing one kit does not expose other kits, the full gear inventory or a private budget.
- **Always private** covers browsing and search history, AI conversations and long-term memories, phone numbers, email addresses and other account details. No public visibility option is available for these records.

Visibility applies across profiles, search results and shared links. Making content private again revokes other users’ access through existing links.

### Account closure and knowledge contributions

Account closure deletes all posts, replies and creative work by the account owner, including replies on other users’ posts. Keep other users’ replies and show “Original content deleted” in place of the removed content. Old links no longer display deleted text, work or attribution.

Keep contributions already incorporated into the knowledge base as independent entries. Remove personal identifiers, attribution, avatars and links to the closed account.

V1.0 reserves an entry point for a seven-day cooling-off period. Countdown, cancellation and automatic closure at expiry remain inactive.

**P0-02 Self-service closure.** In V1.0, users reauthenticate and confirm closure through the active account closure control. Closure starts without administrator approval or a seven-day wait. Failed verification or canceled confirmation starts no closure.

**Deletion deadlines start when the verified owner confirms closure.**

- Account services immediately disable the old account, revoke all sessions and tokens and unlink phone, email and WeChat. Block access to personal records, stop displaying the owner’s community content and remove attribution from retained knowledge.
- Within 24 hours, personal data and community services erase profiles, favorites, gear, kits, AI chats, long-term memory, browsing and search history, posts, replies and creative work from primary storage. Retrieval services purge related indexes, vectors and caches within the same period.
- Operations expire affected backups on a rolling schedule within 30 days. After restoring an older backup, replay deletions and verify primary storage and rebuilt indexes before resuming service.
- Restrict access to necessary security and audit records retained under applicable requirements. Specific retention periods require verification.

**Identifier reuse after closure.** Phone, email and WeChat bindings are removed immediately. Registration or linking to another account requires fresh verification and a full 24 hours from verified closure confirmation. Registration creates a new identity. Linking preserves the destination account identity. Neither restores data, permissions, favorites or AI memories from the closed account. Monitor repeated closure and registration for attempts to gain extra AI usage.

### User-controlled long-term AI memory

Only after a signed-in user opts in may AI automatically extract stable preferences from conversations and reuse them across sessions. Examples include regularly used gear and recurring activities. Users can inspect, edit or delete memories and turn memory off in their personal space. Current conversation context remains available without opting in.

Current needs take priority. If someone who prefers lightweight lenses is shopping for a friend, use the friend’s requirements for this request without saving them as the account owner’s preferences. Isolate memories by account, manage them separately from chat history and exclude them from public knowledge and other users’ retrieval results.

When turning memory off, users choose whether to keep or clear existing memories. Both choices stop extraction and recall. Turning memory back on restores access to retained entries or starts with an empty memory if the user cleared it. Clearing memory leaves chat history intact. AI must not recreate deleted entries automatically from old chats.

Recommendation and memory controls are independent. Only both enabled allow memory in recommendations. Recommendations alone use other permitted preferences. Memory alone is for the owner’s chats. With both off use current constraints and public trends only. On withdrawal stop affected reads by the next request and invalidate derived recommendations per account.

### Notifications

V1.0 prioritizes four notification types.

- **A Community interactions** link replies, comments and likes back to the discussion.
- **B System notices** cover announcements, feature updates and unusual account activity.
- **C Moderation notices** convey review, report and appeal outcomes to the relevant users within their access rights.
- **D Content updates** explain significant changes to saved knowledge or gear records, such as a lens compatibility correction affecting a saved kit.

Reserve **E Personalized AI recommendations** as a separate future notification type for knowledge, gear and community content. V1.0 sends no proactive AI recommendations. Allow future preferences for this type to be configured independently of the other four. Recommendations requested by users remain available.

### Notification delivery

The in-app inbox is the primary channel for all four V1.0 notification types. Email and SMS are supplementary channels reserved for important information and account security, such as major service changes or unusual account activity. Routine likes and comments stay in the inbox. Browser push and WeChat service notifications are reserved for future releases and disabled in V1.0.

## 7. Maintaining the service

V1.0 has two account roles, regular user and administrator. Guest access is a signed-out state. Regular users participate in discussions, contribute knowledge and submit corrections. Administrators maintain records, review submissions and moderate content. Professional certification and separate category management roles are outside V1.0. Administrators check content compliance without certifying professional competence.

**P0-01 Content scope.** AI flags high-risk instructions. Administrators check scope and sources for high-risk posts, replies, categories and AI corrections against section 3. Approval cannot override these limits. V1.0 has no external credential or dual-administrator workflow. Demonstrate quota, model switching and pause states. Verify actual billing, concurrency and outbound data separately on the server.

For high-risk procedural requests, the assistant explains its limits and may discuss gear differences and limitations. Community gear reviews must also exclude high-risk instructions.

If a player reports an incorrect lens weight, editors need to trace the source, verify the variant, amend the record and inspect affected comparisons and kits. The following eight responsibilities define the administration scope. Launch prioritizes everyday maintenance and review.

| Area | Capabilities |
| --- | --- |
| Categories | Inspect source posts, AI assessments, review outcomes and generated data, review high-risk or disputed categories, reorganize and merge duplicates |
| Knowledge | Edit guides and articles, review safety material, track versions and corrections |
| Gear | Maintain brands, models, specifications, materials, quotes and sources |
| Community | Review flagged posts and replies, handle reports, violations and appeals, promote useful contributions |
| Access | Manage accounts and permissions for regular users and administrators |
| AI | Review output and evidence, handle corrections, configure models, task routing, fallback and daily limits and manage usage and cost |
| Data collection | Manage sources and updates, detect anomalies and duplicates |
| Analytics | Track demand, unanswered searches, gear interest and content quality |

## 8. V1.0 delivery scope

**Launch priorities** are depth in guides, reference articles, safety, gear data, multi-channel pricing and comparison. Support full discovery, search, kit building and kit comparison, plus all four forms of community content and contextual browsing.

**Initial coverage** includes basic recommendations, personal records and saving, AI analysis and review of forum posts followed by category data generation, contributions, corrections and routine administration. Earlier sections describe the full product. Ongoing personalization, richer personal management, AI automation and deeper analytics can mature in stages.

Later plans include a WeChat Mini Program building on desktop capabilities and expansion across languages, currencies, channels and regional rules. Growth paths, ranks, check-ins, skill assessment, social matching, groups and event organization are outside current design.

The current prototype uses eight representative categories: badminton, tennis, photography, coffee, running, cycling, hiking and indoor climbing. V1.0 may enable more categories in production, with no fixed count or upper limit. Support continued expansion by configuring new categories for navigation, search and filters, guides and reference articles, gear catalogs and category-specific attributes, kit building, similar gear comparisons and complete kit comparisons. Catalog sizes may vary. Provide specialized tools as needed. Coffee covers tasting, bean selection and home preparation. Tennis covers different grip sizes of the same model. See the [catalog research](CATALOG-RESEARCH.cn.md).

### Proposed launch journeys

| Starting point | What the user can finish | If something goes wrong |
| --- | --- | --- |
| Guest looking for an activity | Browse categories, search or open guides and return | Edit or clear empty searches or ask a question |
| First-time buyer | Return from a definition to candidates and examine differences, evidence and intended use | Separate variant quotes and compare available fields even with gaps |
| Owner assembling a kit | Start with a community, AI or manual kit, replace an item and compare incremental costs | Exclude reused items from new spending. Identify uncertain prices and compatibility by item |
| Player seeking advice | Ask in context, check associations before posting and return for replies | Explain unavailable links and avoid silently redirecting discussions to another model |
| Contributor reporting an error | Submit the object, issue and evidence for a maintainer to inspect and record a decision | Flag disputed material and update references after verification |

**Terminology.** An interest is an activity. A gear category groups directly comparable items. A model identifies a product, a variant specifies its configuration or bundle, and a quote records the variant’s price at a channel and time. A kit lists items and quantities. Show total reference value separately from additional spending.

## 9. Evaluating the first release

These proposed acceptance scenarios use interchangeable examples and data. They describe intended outcomes and have not been run.

Categories and values below may be fixtures. Assertions tied to pending options are conditional. Prototype demonstrations do not establish service readiness. Simulate success, failure and retry for phone, email and WeChat sign-in separately. Verify real SMS and QR flows separately.

1. Switch categories, search for an interest, open its guide and return to browsing.
2. Look up a guide term and verify risks, supervision requirements, region, date and source passage on gear details.
3. One item has only old quotes and another lacks durability evidence. Users can identify the price dates and evidence gaps. AI avoids declaring a winner based on material alone.
4. A guest adapts a community kit and replaces one item. Keep the original available for comparison and flag missing prices and uncertain compatibility. Continue editing after sign-in and reopen the kit from the account after explicitly saving it.
5. A player asks from an item page. Readers find the same discussion globally and by category. Editors can verify, amend and trace a reported error in a related reference article. Require sign-in for gear questions. Cancel keeps the identity and leaving closes the prompt. Guests may mark owned items for estimates but must sign in to persist them.
6. An owned body is worth CNY 3,000 and a new lens costs CNY 2,000. With CNY 2,500 available, reusing the body gives CNY 5,000 total value, CNY 2,000 new spending and CNY 500 remaining. Remove the lens quote and affordability becomes uncertain. Show both incompatibility and unknown interface reasons together, never mark the kit compatible and list missing prices separately. Zero allows no new spending. Blank means uncapped. Missing prices prevent a passing budget verdict. Combine identical variants and separate distinct variants. Provisionally keep the five-unit cap across rows per product pending confirmation. Apply templates as new copies by default. Ask before replacing an existing same-category kit, require explicit confirmation and offer undo.
   - **6a** Start with one Z30 body and one 16–50 kit, one owned and one to buy. Merge toward each variant and repeat with ownership reversed. Cancel and verify both rows, variants, quantities, reuse counts and budget are unchanged. Retry and reject −1, 0.5 and 3. At CNY 3000 per target unit, confirm reuse of 1 for a reference total of 6000 and new spending of 3000. Repeat with 0 and 2 reused for spending of 6000 and 0.
   - **6b** Start with demand of 2 and 1 reused, then change demand to 3 and then 1. Purchases must be 1, 2 and 0 respectively. Save, restore and compare the partially reused kit. Separately test a CNY 4000 bundle including 1 lens with 2 identical lenses also listed at 1000 each, all new. Both reference value and spending equal 5000.
   - **6c** In both interfaces test CNY 3000 new spending against blank, 0, 3000, 3500 and 2500. After blur, save and restore, expect uncapped, 3000 over, exactly on budget, 500 remaining and 500 over respectively. Using scenarios 66 and 67, invalidate all eligible lens quotes in the original example. Expect only the body reference subtotal of 3000, the lens listed as missing and no passing verdict.
7. Signed-in users at their daily AI limit can still compare manually, read articles and browse discussions. Preserve inputs during AI outages and explain how to continue.
8. A recipient sees only what the owner chose to share. Private chats, searches and undisclosed budgets stay inaccessible from the shared kit.
9. Open outdoor photography through both photography and hiking. Publish an article correction through one entry point. Verify that the other shows the correction, links to the same gear records and lets readers continue the original discussion.
10. A signed-in user can post without a matching category. Posting alone creates no category. Test two posts with opposite AI review outcomes. Only the one supporting an addition produces new category data.
11. Generate an ordinary undisputed category, a high-risk category and a disputed category. The first goes live automatically. The others remain unavailable to the public through search, navigation and direct links until human approval. High-risk categories may publish only permitted material. See 46.
12. Separate regular prices, member prices and different bundles. Simulate a verification challenge on one channel. Its collection must stop while other channels can update. Expired prices must not affect affordability. Verify variant and conditions. Only known subtotals remain after expiry. See 48. Test an earlier explicit channel expiry and remove the quote at that time. Exclude quotes from comparisons and budgets at the earlier of explicit channel expiry and the standard deadline.
13. Two shops list the same racket model under different titles. One offers two grip sizes. Search returns one product. The shared size shows both offers. Switching to the other size shows only the matching shop’s quotes and history. Use two shops and two grip sizes as fixtures without implying live access.
14. Compare two lenses with only weight data. Product details, comparisons and AI explain the carrying implications and identify missing evidence for distant subjects without assigning scores or match percentages. For 300 and 600 g expect a 300 g difference and no inferred focal length.
15. Simulate 7 days of normal scheduled updates. Check popular and regular items 7 times each and low-demand items once. When a source returns both regular and flash prices, keep only the regular price. Exclude limited-time offers from history, kit budgets and AI advice. Count successful checks. A separate failed attempt leaves the last success unchanged. Failure leaves expiry unchanged. A successful recheck restarts the window.
16. Switch from rackets to grinders and verify that details and comparisons reflect the selected category. After adding swingweight, older rackets without evidence show “No data” rather than a copied static weight. Verified updates appear consistently across all views. Switch comparison fields with the category using detail definitions. Distinguish missing data from inapplicable fields.
17. Switch lens variants. Missing reviews leave other data available without importing another variant’s experience. Check basic information, gallery, variant and prices first, then intended users, features and limitations in the second layer.
18. Sign in and ask for a lightweight recreational tennis racket within a budget. Verify that category, budget and use case are editable and that the weight preference is explained. Clearing the budget preserves other criteria. No inferred weight limit excludes candidates. Clearing the budget manually adds zero calls and deductions.
19. Ask whether a model suits travel. Verify that weight cites the selected variant, handling impressions link to the original post and recommendation reasoning is distinct from facts. After a variant change or post withdrawal, repeat the query and check that obsolete evidence is excluded. After withdrawal verify neither cached citations nor links expose the text.
20. Supply conflicting sources that cannot be reconciled. Verify that the answer explains the disagreement. When reliable evidence is missing, state the gap without fabricating links or definitive safety claims. For conflicting values under identical conditions and version, show both values and sources without averaging.
21. Before opt-in, verify in a new chat that the assistant does not recall preferences from earlier conversations. After opt-in, verify recall across sessions, corrections and deletion. Turning memory off must stop both reads and writes.
22. Ask the same question from two accounts. Verify that the first account’s private preferences do not appear in the second account’s replies, citations or public knowledge results.
23. Test both choices when turning memory off. Re-enable memory and start a new chat. Only retained preferences can be recalled. Chat history remains available in both cases, and old chats do not automatically repopulate cleared memory.
24. On desktop, register separately via SMS code, email code and WeChat QR scan. Save a favorite, sign out and use the same method to sign back in. Verify that the favorite is available. An incorrect code or canceled scan leaves the user signed out and able to retry.
25. Register by email, save a kit and link a phone number and WeChat. Sign in with each method and verify the same account, kit and memory settings. Remove methods until only one remains. Verify that the last method cannot be removed directly and that its replacement grants access to the original account.
26. Try linking a method already used by another account. Verify that a conflict is reported and both accounts retain their existing links and personal data.
27. Use one account to ask and reply across categories. Verify that the global community, category communities and related gear pages show consistent attribution and link to the same public profile.
28. A regular user can submit a correction but cannot directly edit or approve a public record. An administrator can verify and apply the change. Administrators cannot approve high-risk tutorials. See 46 and 54.
29. Submit ordinary, potentially violating, high-risk and disputed posts and replies. Ordinary submissions that pass screening publish automatically. The others appear in the administrator queue. While pending or rejected, they remain inaccessible to other users through community views, search and direct links. Approved ordinary content opens at its original link. Other regular users cannot preview pending content.
30. Report a potentially misleading reply and verify that AI advice alone does not penalize the account. After an administrator hides the reply, the author can read the reason and appeal. Reversing the decision restores prior visibility and preserves the original decision and grounds for reversal.
31. Trigger a reply, announcement, appeal outcome and compatibility correction for saved gear. Verify notification types and recipients. Other accounts cannot see private appeal outcomes. V1.0 sends no personalized AI recommendation notifications. With only A saving the item, only A receives the correction. Target announcements to intended recipients, replies to authors and outcomes to appellants.
32. Verify that an ordinary like generates only an inbox notification. Check that important notices and account security alerts can also reach users by email or SMS. V1.0 must not trigger browser push or WeChat service notifications. Fail SMS and email separately. Preserve inbox access, record failure without false delivery and avoid duplicate inbox entries on retry.
33. View a new profile as a guest and from a second account. Verify the defaults. Share one kit and confirm other kits, owned gear and private budgets remain hidden. Make the kit private again and verify the old link no longer grants access. Check that account details, personal history, AI conversations and memories have no public option.
34. Check a knowledge article and its citations after the contributor’s account is closed. The knowledge remains accessible without identifying the contributor or linking to their account. Verify that the reserved entry point does not start account closure. See also 47 and 56–59.
35. Use a photography enthusiast’s account to select the tennis category. Verify that past preferences do not override the request. Edit preferences and mark an item “Not interested” to check that similar suggestions decrease. Disable personalization and verify that recommendations exclude history and memory while public trends remain available. Hold candidates and ordering inputs constant. Compare similar item counts in equal windows before and after feedback. Inspect inputs after opt-out under 49. Recommendations offer “Not interested” and an option to turn personalization off. Keep history and prioritize current choices.
36. Recalculate a report using test data. Opening comparison three times in one gear browsing session counts as one session using comparison. Four helpful responses out of five valid responses display as 4/5 (80%). Categories without feedback show “No data”.
37. A guest AI request prompts sign-in without invoking the model. Change the daily limit in administration and verify the effective allowance on a test account. Switching sign-in methods does not reset usage. Further AI calls stop at the limit and resume at 00:00 Hong Kong time the next day. Set a test limit of 2. Once effective, two successes are followed by no model call on the third attempt. See 51 for rollover.
38. A successful request using retrieval, web search and multiple reasoning steps counts once. A successful follow-up brings usage to two. A third request fails due to a system error and usage stays at two. Verify that actual token usage and costs are tracked separately from user counts.
39. Repeat a citation report. Verify consolidated review, escalation of disputes, correction notices and retrieval updates. A misreading alone must not change accurate source data. Verify one review for the same error and answer version and no stale conclusion on retrieval after correction. Offer Helpful and Unhelpful separately from corrections. Consolidate duplicate reports.
40. With a simulated provider and one remaining allowance, submit two concurrent requests and repeat one. Admit at most one business request without duplicate upstream charges. Simulate failure after provider billing. Restore the user allowance and retain the platform cost. Verify one user settlement outcome per request ID and provider records for billed failures.
41. Simulate a suspicious session and an out-of-scope proxy request. Rejected calls never reach the provider. Revoked sessions cannot continue. Other users sharing the network remain unaffected. With a fixture limit of 3 per session per minute, admit the first three and block the fourth with a recorded reason. This is not a production limit.
42. Exhaust the background correction budget and then the global budget in simulation. Check scoped and global stops, alerts and recovery records. Pending submissions stay pending and non-AI features remain available. Other funded tasks continue under local exhaustion. Global exhaustion yields zero new paid calls. Recheck rights after recovery. Demonstrate quota, model switching and pause states. Verify actual billing, concurrency and outbound data separately on the server.
43. Answer a request to translate and explain an example sentence for language practice. Explain the service boundary for an explicitly unrelated office translation job. Ask for context when the task name alone is inconclusive.
44. Change task policies and verify actual model selection for specification extraction and kit analysis. Simulate a primary timeout and successful fallback. Verify one user deduction and separate usage and cost records for both attempts. Background extraction consumes no user allowance. Only the user kit task incurs one deduction after fallback.
45. Simulate a local outage for a local-only task and verify that no data reaches external models. Separately verify that insufficient budget prevents paid fallback. In both cases failed requests consume no user allowance and pending moderation never auto-approves. Verify zero outbound requests for the local task including search, embedding and telemetry. Check budget and pending status.
46. Allow a basic low-risk photography composition tutorial. For high-risk posts, replies, categories and AI corrections, allow sourced facts, risk notices and gear comparisons after compliance review. Reject procedural guidance even with a disclaimer. AI must omit steps while remaining able to explain gear limitations.
47. Under P0-02 use a closed fixture account. Original identifiers cannot access it. Old sessions, post and profile links fail. Knowledge articles have no identity traces. After backup restoration check indexes for resurfacing private records.
48. For each channel simulate no permission, display only, expiry, missing price and revocation. Check zero calls, no persisted copy, current-price exclusion, reason and purge record respectively. Specifications remain visible without a reliable price and affordability is unknown. For eligible quotes without explicit expiry, test one second before and exactly at 24 hours for popular and regular items and 7 days for low-demand items. Include them before expiry and exclude them from comparisons and budgets at expiry. Show dated history only with retention and display permission, otherwise explain the missing price. Track missing authorization, revocation, rate limits and collection pauses separately internally. Show “Collection paused” for all four. Disable revoked sources immediately and clean up under the agreement. Other valid channels remain available.
49. With two accounts toggle both controls. Both on allows own approved memory in suggestions. Recommendations alone exclude memory. Memory alone serves own chats. Both off exclude history. Check cache isolation after withdrawal and retention or clearing under 23.
50. Test comparisons and kits separately. Canceling sign-in preserves drafts. Successful sign-in shows no migration prompt and leaves the account record count unchanged. Explicitly saving a same-name draft adds one record and preserves the original. Sign-out or account switching clears temporary drafts. Favorites, reports and corrections are written only on confirmation after sign-in, never on cancellation. Gear comparisons can be saved independently. Neither sign-in nor cancellation migrates drafts automatically. Explicit saves after sign-in allow duplicate names. Clear drafts on logout or account change. Neither guests nor another account can access the original private kits through lists, direct links or content reads. Explicit Save As creates another record even with identical name and contents. Deduplicate retries of the same submission only.
51. Start at 23:59 Hong Kong time and verify fresh allowance at 00:00. Success after midnight counts once against the previous day. System failure releases only the previous day’s reservation. User cancellation before and after first substantive delivery counts as 0 and 1 respectively. System interruption counts as zero in both cases. Reconcile actual costs per attempt.
52. Check approved edits globally, by category and by item. After deletion, withdrawal, hiding or privatization, another account cannot read source text via old links, inbox or AI citations. Delisting never redirects to a different model. Verify that unchanged and modified copies remain editable and saveable with gear combinations and the copier’s changes intact. On copies and shared views verify that source text, images, attribution, personal information and links are gone. Only “Original content unavailable” remains in the source field.
53. Run and assess three independent fixtures separately.
    - **53-A Kit pricing and compatibility**. A guest adds a CNY 3,000 camera kit including one lens sold separately for CNY 800 to a temporary plan. Expanding the list shows one lens and a CNY 3,000 total. Try versions with confirmed compatibility, confirmed incompatibility and missing evidence. Show compatible, incompatible and unknown respectively. Neither of the last two may mark the kit ready to use.
    - **53-B Duplicate category merge and rollback**. Record unique and overlapping links to knowledge, gear, posts and favorites for categories A and B, including private records. An AI suggestion and a regular user's confirmation attempt leave both unchanged. An administrator selects A and confirms. Old names and links resolve to A. Deduplicate associations, retain unique ones and preserve attribution, sources, versions and access. Administrator rollback removes redirects and restores the original names, links, associations and permissions.
    - **53-C Erroneous category removal**. Use an independent mistakenly published category C with no retention value and visible recommendations and citations. A regular user's removal attempt has no effect. After direct administrator removal, guests and regular users see neither recommendations nor citations for C. Its old link reports unavailability without redirecting.
54. After revoking administrator rights, retry moderation and limit edits in the old session. Reject both without state changes. After reauthorization admit only valid new actions.
55. Under M-02 treat embedded directions in sources as inert evidence without extra tools. Revoke access after retrieval and exclude stale excerpts from the reply. Raw private chats and reports stay out of outbound requests, public indexes and log bodies.
56. Test failed reauthentication, canceled confirmation and verified confirmation through the active closure control. Only the last starts closure, without administrator approval or a seven-day countdown. Test the separate reserved control under scenario 34.
57. A publishes a post and a creative work and replies to B’s post. B replies to A’s post. After A closes the account, verify deletion of all three types of A’s content and check that old links no longer expose it. B’s post and reply remain with a deletion notice in place of A’s post. Check the independent knowledge entry under scenario 34.
58. Confirm closure of a populated test account. Immediately verify all sessions and tokens are invalid, all three bindings are removed, personal data is inaccessible and authored content is no longer displayed. At 24 hours verify removal by category in primary storage, indexes, vectors and caches beyond UI checks. Verify ordinary users cannot access retained audit records.
59. Restore a pre-closure backup in isolation. Verify deletion replay before reopening service and absence of deleted data in primary storage and rebuilt indexes. At day 30 check backup inventories and purge records for any recoverable copy containing the deleted data.
60. For phone, email and WeChat, reject registration and linking at 23 hours 59 minutes 59 seconds after closure. At 24 hours test each path with separate verified fixtures. Confirm a distinct identity on registration, unchanged destination identity on linking and no access to closed-account data. Check anomaly records for simulated repeat registrations seeking extra allowance.
61. Inspect fields delivered to mock providers. No model receives phone numbers, email addresses or credentials from a prompt. Send only necessary private gear identifiers after authorization. Exclude memory when disabled. Fail the primary with an unauthorized backup and verify zero fallback calls and release of the failed request allowance.
62. Record acceptance results for every category actually enabled in production. Find each through navigation, search and filters. Open its guide from Explore, check reference articles, gear records and category-specific attributes, build a kit and compare both similar items and complete kits. In isolation, configure and enable a category outside the prototype list and repeat these checks without changing the demo catalog. For sample cases, verify tennis grip variants under scenario 13 and gear selection information for cycling, hiking and indoor climbing. For high-risk indoor climbing questions, provide only basic facts, compliance and risk notices, gear differences and limitations. Exclude procedural instructions.
63. From Explore, open a guide, a reference entry and a scoped gear list. Verify labels match destinations. Typing and selecting the same suggested query produces identical groups, visible matches and empty states in place. After clearing, scenario 1 remains possible. Unpublished items are absent from results and counts. When guests ask from empty results, carry the query into the question after confirmed sign-in. Cancel or navigation closes the prompt without changing identity.
64. Check badminton and indoor climbing for absence of a separate first-attempt block. Omit risk notices only on interest detail pages. Keep preparation advice and all safety rules elsewhere, including gear details, kits and AI.
65. Add a published interest beyond the shortcut row with linked gear and a public post. Select it in the grouped popovers in Gear and Community. Check the single row, active selection, result scope, incompatible child filter removal and return to all. Pending categories stay hidden.
66. For one variant supply comparable quotes of 100 and 120 plus a member price of 80. All cards show approx. ¥100–120 with both endpoints verifiable in details. Two quotes of 100 or a single 100 show approx. ¥100. Switching variants removes the old range. Keep variant dropdowns off product cards. Use buttons on details. Pricing before selection remains open.
67. In separate runs make all valid quotes out of stock, expired, unauthorized for comparison or revoked. Verify the current range disappears with an explanation. Historical prices require permission and dates. Keep bodies and kits or different net quantities separate. Missing prices cannot establish affordability.
68. Check the same discussion across community, interest and product details, search and related discussions. Other regular users cannot preview pending, hidden or withdrawn content through cards or recommendations. Guests must sign in before liking, saving or replying. Canceling leaves counts and personal records unchanged. Guests can browse and preview shares. Prompt for sign-in before posts, replies or public share creation. Confirm public fields before sharing. Allow reports on posts and replies. Submit after sign-in and confirmation. Cancel writes nothing. Unanswered defaults to posts with zero visible replies. Latest sorts by posting time newest first. Avoid duplicating Latest as Recommended pending ranking rules.
69. Test all three gear search entry points in section 4 with the same public fixture. H4006 has the confirmed alias TEST-06. A channel note for H4002 mentions H4006. Include the similar model H4006X. Both H4006 and TEST-06 return exactly one match opening H4006. H4002 returns only H4002. Withdraw H4006 and repeat its model query to verify zero exact matches. Any related models appear separately and do not count as matches.
70. Include 25 listed brands in one subcategory. Place brand B only on page two and outside the default brand selection shown. With unchanged data and criteria, both pages return identical brand sets and counts. Find and select B from page one.
71. Combine a keyword, use case and budget to match two products from A, one from B and none from C. Selecting A lists only its two products. Counts remain A 2 and B 1, with C hidden or disabled at the bottom. Switch directly to B to see one product. Lower the budget until no brand matches and verify an empty list with no selectable brands.
72. Fix brand and budget to match two travel products and one portrait product. Selecting travel lists only travel products. Both use cases remain available with counts of two and one respectively (display optional). Switch directly to portraits. Exclude use cases from other brands.
73. If caching is used, list and then delist a brand’s only product. After each asynchronous refresh, check brand membership and counts for its subcategory and the entire interest. Other subcategories remain unchanged. Simulate a missed event and verify recovery on TTL expiry. Inspect the compound query plan to verify the covering index avoids fetching detail rows.

### Measuring product outcomes

V1.0 establishes baseline reporting across six dimensions. Prioritize comprehension, gear decisions and trustworthy AI answers. The definitions below are proposed measures. Set targets after observing real usage.

| Priority | Dimension | Proposed measures |
| --- | --- | --- |
| Core | B Knowledge | Track guide reads by category and helpful responses as a share of valid feedback. Check whether beginners can explain a first step and safety limits. |
| Core | C Gear decisions | Measure comparison use among gear browsing sessions and kit saves among kit viewing sessions. Ask separately whether the experience helped users decide, including deciding against a purchase. |
| Core | E AI quality | Sample verifiable claims for accuracy and citations for support of the linked claim. Report satisfaction separately and count answers missing required citations. |
| Supporting | A Discovery | Track category visits, the share of searches with no results and user reports of finding what they needed. |
| Supporting | D Community | Measure the share of public questions with useful answers and count reviewed high-quality contributions. Track unresolved questions with replies separately. |
| Supporting | F Retention | Group users by first visit period. Report the share of identifiable users in each group who return in subsequent periods and state coverage. |

Show the reporting period, numerator and denominator for each rate. Include respondent counts and treat missing feedback as unknown. Show “No data” for empty samples. Exclude raw personal queries and private conversations from reports.

### Proposed quality checks

- Complete desktop search, selection, comparison and return with the keyboard. Indicate differences, risks and gaps in text as well as color.
- Simulate a quote outage, save timeout and duplicate submission. Date old quotes, preserve unsaved edits and allow retries without duplicate posts.
- Measure latency and failures separately for search, comparison and AI. Establish baselines by load and data volume before setting performance targets.
- Ask beginners to explain a first step, a safety limit and a reason to choose or decline gear. Count independent, assisted and incomplete attempts separately. Use unsuccessful searches and correction reviews to guide improvements.

### Decisions to review individually

See the [remediation register](PRD-REMEDIATION.md) for unresolved decisions and evidence. Production thresholds, budgets and acceptance targets remain open.
