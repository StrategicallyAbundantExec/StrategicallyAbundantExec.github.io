# Customer Executive Intelligence
Independent portfolio project by Chatara McCray. An interactive, client-side demonstration of enterprise customer lifecycle management, revenue protection, consultative expansion and AI-assisted security discovery. No affiliation with or access to Lumen systems. All accounts, notes, estimates and metrics in the demo are invented.

## Run
Visit the portfolio's Customer Executive Intelligence project or open index.html in a modern browser. No installation, server, credentials, API fees or external dependencies. For local logic tests: `node customer-intelligence/test.cjs`.

## Interview demo (3 minutes)
1. Start with the account portfolio and explain that high-risk ARR is the full ARR of high-risk accounts—not expected churn loss. Select Cedarline Health.
2. Explain the five weighted, transparent risk drivers. Change open service issues or engagement in the what-if simulator and explain why a score should support human judgment rather than replace it.
3. Analyze the fictional notes; the on-device text classifier identifies DDoS-related discovery topics and maps them to public Lumen product information and business questions. Select Northstar Federal Services or Atlas Manufacturing to demonstrate other scenarios.
4. Adjust proposed monthly recurring revenue (MRR) and assumed win likelihood. The simulator calculates incremental ARR (MRR × 12), weighted incremental ARR (incremental ARR × assumed likelihood) and total possible account ARR (existing ARR + incremental ARR, assuming full retention). Weighted value is a planning assumption, not a quote or predicted forecast. Existing annual scenario assumptions are preserved; the slider initializes from MRR rounded to cents and annual displayed totals are rounded to whole dollars.
5. Confirm synthetic data and review, then generate an executive briefing. Copy the structured generative-AI prompt into an approved tool only if desired, and validate its output.
6. Close with the governance controls: no confidential data, no external API, no automatic customer action, and specialist verification of all product and regulatory requirements.

## Architecture and limitations
- Rule-based renewal heuristic: weighted urgency (25%), open issues (25%), adoption gap (20%), engagement gap (15%), commercial uncertainty (15%). Rounded to 0–100; high ≥65, moderate ≥35. This is not an actual churn probability or an empirically calibrated score.
- Browser-trained multinomial naïve Bayes classifier using 20 synthetic labeled examples, 5 product-aligned classes, equal priors, Laplace smoothing and a low-evidence abstention rule. Normalized relative scores are not calibrated probabilities. No independent evaluation or accuracy claim. Classification may miss negation, novel terminology or mixed needs.
- Brief drafting and product mappings are deterministic; a separate copyable prompt supports optional approved generative AI. No LLM is called by the website. Human confirmation is required before generating the brief and edits invalidate it.
- Expansion scenarios are entirely synthetic. The app does not make offers, determine eligibility, or certify security compliance.
- Data lives in browser memory only; no cloud storage, API calls, analytics or customer integration. Opening official source links navigates away. Do not enter real data.
- Product descriptions are concise paraphrases of public Lumen webpages linked in the application. Availability and requirements must be rechecked with specialists.

## Testing
The Node test checks baseline financial totals and scores, model output for all six fictional account notes, low-evidence abstention, selection/filter logic, review-gated briefing and stale output invalidation. Tests exercise application logic through a lightweight document stub; they are not a production evaluation or full browser integration suite.
