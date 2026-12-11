# PNGE5212 · EOR Case D Interactive Learning & Calculation Tool

**Live website:** https://fypgroupe1-dotcom.github.io/eor-case-d/

This is a free, static HTML/CSS/JavaScript site built for **Case D (student ID digit 3)** and the EOR bonus project requirements. No special software is needed to run it.

## Open and use
Open the live URL above, or download the repository files together and open `index.html` in a browser. Keep `site-upgrade.js`, `site-upgrade.css`, and `references.html` beside `index.html`. Edit the inputs in the **Calculator** tab; all four scientific modules reuse the same input state.

### Tabs
1. **Overview & map**: clickable four-topic flow from inputs to decision, three labelled scientific relationships, live results, and back-to-map navigation.
2. **Calculator**: oil viscosity, permeability, injection rate, selected injectant viscosity, contacted fraction and IFT multiplier; two live graphs and the six-trial feasibility table.
3. **What-if studies**: baseline, +50% oil viscosity, −50% k, IFT multiplier 0.10, maximum low-k rate and one independently selected scenario.
4. **Manual & checks**: student-handwritten comparison locations, own-word course applications, six numerical manual comparisons, eight programmed checks and learning-record text export.

## Case D baseline
- Oil viscosity μo = **13 cP**, permeability **110 mD**, contacted fraction **0.62**, injection rate **100 reservoir m³/day**.
- Six viscosities: **1, 2, 4, 6, 8, 10 cP**. Lowest feasible listed value: **6 cP**.
- Continuous viscosity window: **4.875–8.800 cP**.
- Selected endpoint M = **0.8125**, segment Δp = **2.72727 MPa**, pressure margin = **1.27273 MPa**.
- Current produced oil inventory: **27,900 reservoir m³**, contacted residual **15,500 reservoir m³**, bypassed oil **26,600 reservoir m³**.
- Half-permeability continuous rate ceiling: **90.2564 reservoir m³/day** with **zero margin at equality**.

These are **teaching-model screening results**, not field recovery forecasts.

## Files and source logic
- `index.html`: base layout, full numerical computation engine and primary views.
- `site-upgrade.js`: clickable overview, separated concept views, equation/input/manual traceability, learning export.
- `site-upgrade.css`: responsive map and detail styles.
- `references.html`: four instructor course sources, actual lecture filenames and PDF viewer pages; no public copies of lecture PDFs.
- `resources/Case_D_Saved_Scenarios_Reference.csv`: reference saved sensitivity inputs/outputs.
- `RUBRIC_COVERAGE.md`: implementation audit, and student tasks still outstanding.

## Required personal completion before submission
The student must **independently write** manual equation substitutions and units, perform and document true predictions/tests, fill six comparisons and four checks, explain four sources in their own words, document two learning corrections or confirmations and a self-selected scenario, and prepare the final one-page engineering summary PDF. A blank field or generated number is **not** independent evidence. Include an assistance note describing AI contributions and independently checked calculations.

The published site provides a usable implementation and reference values. The complete final submission must include the required **manual calculations PDF, completed learning-record PDF, engineering-summary PDF, saved outputs, editable website source and run instructions**, in the course's required ZIP.

The modeled Δp is for a specified aqueous-filled injection segment, **not** the whole reservoir, bottom-hole pressure or fracture limit. IFT multiplier changes only the capillary-pressure scale ratio; it does not by itself determine new S_or, E_v or incremental recovery.

## Course slide links and manual evidence

The four concept views now contain **exact PDF viewer-page links**. Each points to `slide-reference.html?course=...&page=...`, which names the verified course PDF and cited page. Because this public GitHub repository does not host the university lecture PDFs, the reader selects their authorized local PDF to open the cited page. This file stays in their own browser; nothing is uploaded.

Under each concept, expand **Show calculation steps and numerical substitutions** to see live input-dependent workings for oil inventory, endpoint M, local fractional flow, pressure feasibility, and capillary scale. The sensitivity tab also shows independent Case D examples for high oil viscosity, low permeability, qmax, and the student's own 125 m³/day scenario.

These computed examples are references, **not evidence of independently handwritten calculations**. The final private submission should include the original handwritten workbook with pages 2–10 as applicable. Under **Manual & checks**, a user can select that PDF locally to navigate its pages, without posting it publicly.

Related files: `manual-slides.js`, `manual-slides.css`, `slide-reference.html`, and `references.html`.
