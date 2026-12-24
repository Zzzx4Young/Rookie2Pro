# Fields and Examples

Prioritize existing project schemas. For new Excel workbooks, split sheets per the table below; for JSON, deliver collections with the same names. Link records using stable IDs rather than product titles. Generate only the collections needed for the task.

| Collection | Recommended Fields |
|---|---|
| Product Variants | `variant_id`, brand, model, MPN, generation, region, subcategory, configuration, pack_qty, aliases |
| Spec Templates | `field_id`, subcategory, name, data_type, standard_unit, enum_or_range, applicable_conditions, comparability_conditions, explanation, template_version |
| Spec Observations | `variant_id`, `field_id`, raw_value, operator, numeric_value_or_range, unit, normalized_value, conditions, `evidence_id`, verification_status |
| Evidence | `evidence_id`, source_type, url_or_file, location, publish_date, accessed_at_tz, target_model, allowed_uses |
| Channel Quotes | `quote_id`, `variant_id`, platform, store, sku, region, currency, price, price_type, qty, shipping, stock, conditions, verified_at, expires_at, `evidence_id` |
| Compatibility | `variant_id_a`, `variant_id_b`, relation_type, condition_checks, required_accessories, conclusion, `evidence_id` |
| Display Summary | product_summary, key_differences, limitations, qualifying_quote_ids, range_endpoint_ids, gap_reasons |

Distinguish missing values, evidence, and comparability. Use `null` for unknown numeric values and separately mark `no_data` or `not_applicable`. Verification status can be `candidate`, `verified`, or `conflict`. Two verified values may still be non-comparable if test methods differ. Preserve `>=`, approximate, and range semantics.

## Cross-Category Modeling Examples

The examples below illustrate modeling only and do not provide real product evidence.

- **Hardshell Jackets**: Record hydrostatic head in `mmH2O`, test standard, wash cycles, and fabric vs. garment level. Separate breathability (MVTR) and evaporative resistance (RET). Down fill weight is `not_applicable` for fleece liners.
- **Photography**: Split burst rate by shutter type, focus mode, RAW/JPEG, crop mode, and buffer depth. Match lenses by mount, image circle coverage, and adapter conditions. Convert video bitrate (`Mb/s`) vs. memory card sustained write speed (`MB/s`), and check manufacturer-specified card types.
- **Tennis Rackets**: Record head size, grip size, weight, balance point, and swingweight, noting strung vs. unstrung state. Identical static weight does not imply identical swingweight.
- **Coffee Grinders**: Record burr diameter, material, geometry, adjustment mechanism, and micron shift per click. Microns per click is `not_applicable` for stepless grinders. Verify regional voltage variants separately.
- **Coffee Beans**: Record origin, process, lot, roast date, and net weight. Convert a 250 g bag at 80 CNY and a 500 g bag at 140 CNY to 32 and 28 CNY/100 g respectively, keeping each pack's full price without merging them into an 80–140 CNY same-spec range.

## Update Conflict Example

The official site publishes a metric for a newer model in a series, while only a retailer excerpt exists for the older model. Verify MPN and generation first, attach separate evidence records, and keep the older model as `candidate`. If the older model's manual later surfaces a different value, check test method and conditions first, then report the conflict along with affected filters, comparisons, and recommendations.
