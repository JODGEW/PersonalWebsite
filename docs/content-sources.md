# Website content sources

Updated: 2026-09-07. Status: local redesign, not submitted or deployed.

## Positioning source

The user supplied `/Users/wenhaohe/Downloads/求职主线.md` (dated August 25, 2026), read in full on September 7, 2026. It guides the website's positioning toward reliable AI product engineering: AI applications and AI-enabled full-stack product delivery, supported by evaluation, deterministic validation, and production operations.

The homepage now leads with “AI products. Reliability first.” ResumeMatch and FDIA demonstrate that focus; backend work and earlier research provide supporting context. Employment titles remain as documented. The About section, contact copy, AI-first skills ordering, page metadata, and social card follow the same positioning.

This strategy document is not independent verification of its cited 368-JD analysis or of project claims. The underlying CSV, JD corpus, and resume variants were not inspected. No job-screening counts or percentages appear in public copy.

## Authoritative claim reconciliation

The user explicitly designated `/Users/wenhaohe/Downloads/general_interview_playbook.md` as the confirmed source for this revision. It was read in full, including the truth sheets, CLAIM GUARD and KNOWN GAPS, on 2026-09-07. It takes precedence over stale LinkedIn and website claims. This is a reconciliation against a user-confirmed record, not a new repository audit, evaluation run, or production-log query. The playbook itself was not edited.

- ResumeMatch is a low-traffic live beta with no paying users or revenue. Billing is built but not shipped and is omitted from public copy. Frontend CI/CD and manual backend deployments are distinguished.
- The rewrite guard checks declared keywords against resume evidence. Precision is unmeasured, and known bypasses remain; no system-wide fail-closed or fabrication-prevention guarantee is made.
- Clipp's DataLoader change batched order IDs in the items resolver without changing the schema. Before/after latency was not measured. The chatbot work was an MVP and tool decision, not a full launch.
- CAN's Azure work used Logic Apps and Form Recognizer for field extraction and form prefilling, with manual-entry fallback. There are no adoption or efficiency metrics.
- FDIA is a local, undeployed project. Synthetic-corpus RAG evaluation and real-SEC-document comparisons are separate. The evaluation harness and reports are not in the public repository.
- Order Processing System implements reliability patterns, but fault, duplicate-delivery and concurrency behavior have not been verified. The normal local path was checked; automated coverage is only a context-loading test.
- Audio Cloning involved preprocessing and inference on a pretrained pipeline, not model training or fine-tuning.

## Professional content source

[Wenhao He's LinkedIn profile](https://www.linkedin.com/in/wenhao-he-77126a230/), read in the browser on 2026-09-07. The headline, About, Experience, Education, Licenses & certifications, Featured, and the two visible project entries supplied the updated copy.

- LinkedIn headline: software engineering across backend, cloud, and full-stack systems. This supplies background context; the user-supplied strategy document sets the narrower website positioning.
- ResumeMatch: Founder & Software Engineer, November 2025–present.
- Clipp: Software Engineer, September 2024–June 2025.
- CAN International Corp: Software Engineer, April 2024–September 2024.
- University at Buffalo: M.S. Engineering Science (AI), August 2022–June 2024; B.S. Computer Science, August 2018–June 2022.
- AWS Certified Developer – Associate: issued February 2026.
- Financial Document Intelligence Agent and Order Processing System descriptions were condensed from the profile's project entries.
- Featured essay: [My resume tool won't rewrite your resume, and that's the feature](https://blog.wenhaohe.com/posts/my-resume-tool-wont-rewrite-your-resume-and-thats-the-feature), linked in the profile's Featured section.

LinkedIn statements are the user's published account, not independently measured production evidence. No private profile analytics or recruiter-only preferences are included in the website.

## Measurements selected for public copy

| Metric | Confirmed scope | Public wording and limits |
| --- | --- | --- |
| Rewrite guard | July 11, 2026: 60 runs, 10 fixtures × 3 configurations × 2 runs; 22 of 31 raw proposed edits rejected as unevidenced | Rule-based judgments, not human-confirmed fabrications; precision unmeasured and bypasses known. Retires the old 56% claim. |
| Cache latency | 140 `request_complete` events, April 29–July 25, 2026: 20 hits p50 20 ms, 120 misses p50 34,211 ms | Public copy rounds misses to 34.2 s. Lambda-internal timer after text extraction; excludes event delivery, startup, OCR and frontend polling. This is a hit/miss comparison, not end-to-end or before/after latency. Retires the old n=1 April 25s/19ms comparison. |
| FDIA numeric grounding | Same 32 questions rerun; mean per-case unsupported numeric-token substring rate across 23 local-retrieval cases: 6.4% to 2.9% | Live-model rerun after a truncated-excerpt validator fix, not controlled A/B, causal proof, or claim-level accuracy. Small synthetic corpus. |

All selected metric sentences include their denominators and adjacent limitations. Historical cache samples were not reproduced in this task. Routing-cost estimates, raw production guard counts, and the single-call MCP payload result are recorded with their limits in `/Users/wenhaohe/Desktop/求职定位与LinkedIn修改方案.md`, rather than crowded into the website.

## Preserved existing material

The portrait, contact email, resume PDF, project screenshots, research papers, blog integration, and terminal route came from the existing repository at `0e9c413`. Audio Cloning is now scoped using the playbook. Monocular Depth Estimation was retained without expanding its claims and was not re-audited from its paper. Skills now name the specific Azure services and distinguish local backend/infrastructure practice. The resume PDF itself has not been rewritten or reconciled with the new profile copy.

## Implementation and publishing

The existing Next.js static-export architecture and GitHub Pages workflow remain in place. Pushing `master` triggers the existing public deployment workflow. This task has not committed, pushed, changed hosting providers, or deployed. Review the local result before authorizing publication.

## Validation

After the playbook reconciliation on 2026-09-07:

- `npm run build`: passed, including Next.js lint/type validation and static export of `/` and `/terminal/`.
- `git diff --check`: passed.
- Exported visible homepage text: verified the selected rejection, cache and grounding measurements with their denominators and limitations; verified the corrected beta, DataLoader, manual-fallback, local-project and pretrained-inference descriptions. Retired billing, system-wide fail-closed, 56%, 25s/19ms and schema-redesign claims are absent.
- Homepage anchors and 22 distinct local resource paths resolve in the export.
- Local HTTP checks: `/`, `/terminal/`, and `/files/Wenhao_He.pdf` each returned 200. This confirms PDF availability, not reconciliation of its content.
- Seven LinkedIn copy blocks in the Desktop plan were checked for completeness, retired claims and selected metric denominators. The original nine-section document structure is preserved.
- Playbook SHA-256 before and after work: `bf9b37ff0420d1c2f838c33b0f701ef23a27b54a9e45ba6d8484881015593d62` (unchanged).
- The existing blog prebuild fetched the latest article; no separate blog editing was performed.
- A preview was opened at `http://127.0.0.1:3000/`, serving the rebuilt export. Browser click-through tests and viewport-specific visual QA were not performed; source edits require rebuilding and refreshing the preview.
