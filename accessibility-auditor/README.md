# Accessible Digital Systems Auditor

AI-assisted educational static HTML screening tool, December 2026. Independent implementation, reproduction and accessibility assessment by portfolio owner pending.

## Run
Open [application](../docs/accessibility-auditor/index.html) in a browser. Paste an HTML fragment or use the built-in problem/improved examples; run checks and export findings. The HTML is parsed inside an inert template, never inserted into the visible document. A restrictive CSP blocks external resource loads. No backend, URL fetching, third-party dependencies or data uploads. Inputs limited to 200,000 characters and 5,000 elements.

## Scope
Potential flags: missing image alternatives, form naming indicators, unnamed controls, missing ARIA references, iframe naming. Review heuristics: heading order, empty headings, duplicate IDs, main landmark, positive tabindex, table header structure, meaningful image alternatives and labels. A duplicate ID is not by itself a WCAG 2.2 failure. All results require context and review; no automated compliance score.

Contrast uses WCAG relative luminance and opaque sRGB colour pairs, evaluated at unrounded ratios against 4.5:1 and 3:1 AA thresholds and 7:1 normal-text AAA. It does not inspect actual rendered styles or transparency.

## Verification
Run `node accessibility-auditor/tests.mjs` from repo root. 28 assertions passed. The assertions exercise the exact embedded calculation and rule functions with synthetic element descriptors; browser parsing, example interaction, export, visual presentation and live hosting have not been tested. No accessibility claim for the auditor itself.

## Limitations
Not a full HTML validator, accessible-name implementation, rendered-page accessibility engine, legal audit or WCAG certification. Static attributes may be misleading; CSS, dynamic states, shadow DOM, full document metadata, keyboard and assistive technology require separate testing. The tool omits hidden and aria-hidden elements from its checks, which does not assess whether hiding them is appropriate.

## Learning extension
Compare the tool with axe-core and manual screen reader/keyboard evaluation; track false positives and negatives; test disabled-user workflows with informed consent and appropriate privacy safeguards.

References: [WCAG 2.2](https://www.w3.org/TR/WCAG22/), [Contrast minimum](https://www.w3.org/WAI/WCAG22/Understanding/contrast-minimum.html), [W3C evaluation guidance](https://www.w3.org/WAI/test-evaluate/).
