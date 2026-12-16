# WhimsyLabs school launch and search plan

**Decision for the team**  
Start with a department's next lesson. The best proof is a teacher setting a familiar task, two pupils making different choices, and the teacher seeing enough of the method to decide what to reteach. Keep the film, WhimsyCat and bright science kit. Let a visitor try one small change after seeing a real screen.

[Recording and evidence checklist](content-requests.md) · [Measurement workflow](../../skills/whimsylabs-geo/SKILL.md)

## Which page should answer each question?

| Audience and question | Evidence to show | Next step |
| --- | --- | --- |
| Teacher · Will this fit the practical I already teach? | Curriculum library, editable method, teacher-controlled variation, beta reagent editor and optional AI drafting | [Experiment builder](/experiment-builder/) → try a lesson |
| Head of science · How do I know they can do it? | Action log, replay and rubric. A worked viscosity correction and the pupil’s own pH reflection. Separate classroom coaching, homework and exam mode. | [Practical assessment](/practical-skills-assessment/) → [class trial](/school-trial/) |
| Curriculum lead · Which practicals can we rehearse? | AQA examples linked to specifications. Add a verified coverage list when available. | [GCSE practicals](/gcse-required-practicals/) |
| Bursar · How much will this cost? | A school-specific quote, desktop and VR included. Explicitly identify the devices available for homework. | [School pricing](/school-pricing/) → request quote |
| Pupil · Can I try something unexpected? | Pull a lamp out of a circuit, measure a stone, or try to catch first pink. Collect a WhimsyCat sticker. | [Play](/students/) → copy a teacher note with a class activity |
| Industry training lead · Can we rehearse our procedure and review the decision? | SafeLab pilot scenario, supervisor debrief, Ufi project and pilot terms | [SafeLab](/industrial/) → pilot enquiry |

## Pricing decision

Keep the school pricing page. Request a rough headcount and explain what a quote covers. Offer to prepare a counterproposal against the same requirements when a school already has a quote. The school can keep that document private. Make no automatic price-match commitment. Compare term, number of pupils and sites, assessment, support, staff licences, initial setup, renewal costs and tax on the same basis.

[Labster](https://www.labster.com/pricing) publishes a starting annual price of US$5,000. [PraxiLabs](https://praxilabs.com/en/pricing) requests a school quote. [Focus](https://www.focuseducational.com/science-2/) offers whole-school resource access for £99.95 a year excluding VAT. Scope varies considerably. Ask departments which budget they would use and whether replays, marking and repeated practice warrant a premium. Capture the reasons behind lost quotes before adjusting the range.

## First 90 days after publication

**Before launch.** Obtain approval for pilot and trial terms, proposed pricing and any screenshots or recordings. Check the [asset list](content-requests.md). Run the full static build. On the live domain, check a representative page in every language with JavaScript disabled, then test the forms with a designated test account and verify receipt. Confirm the newsletter contact is opted in and the unsubscribe path is serviced. Test student challenge sharing without sending any messages to real teachers or pupils.

**Weeks 1–2.** Check the public sitemap and index coverage for the eight new routes. Start with links from existing chemistry and other subject traffic in each language. Keep key facts visible in the same HTML the reader gets. Put captions, the relevant question and the answer beside each clip. Add transcripts once recordings exist. Keep the optional comparison worksheet folded away. Avoid hidden AI-only copy. Google describes the same content and indexing principles for [AI search features](https://developers.google.com/search/docs/fundamentals/ai-optimization-guide).

**Weeks 3–6.** Run the same unbranded questions in fresh search-enabled sessions, recording provider, market, date and sources. Save mentions, citations, recommendations and factual errors separately. Check that a recommendation describes a real feature and that SafeLab is attributed to WhimsyLabs. For incorrect claims, fix the source page, add a demonstrable example and repeat the same question next period. Never infer endorsement from a referral. No site controls what a sponsored answer says.

**Weeks 7–12.** Ask a participating school for a documented lesson and an independent account on its own site if it wishes. Compare a first and second attempt on one agreed criterion. Record cohort size, rubric, exclusions and what the teacher noticed in the replay. Report the observations without claiming causation. Seek a similarly approved supervisor account for SafeLab. Link to the original source next to each claim.

## Measure what changes

Keep property totals, country breakdowns and the page baseline in the private search report. Record a 90-day baseline before launch and compare the same pages over equal periods. Separate AI impressions and clicks from manually reviewed mentions, recommendations and citations.

Run `npm.cmd run seo:geo -- report --days 28` from the repository. Repeat with `--country GBR`. Compare complete periods after indexing and retain the launch date beside the report. Use `npm.cmd run seo:geo -- prompts` for the question set and `npm.cmd run seo:geo -- checks` for reviewed answers. The report distinguishes Google AI features from the separate answer reviews.

Review school trial requests, quote requests, pilot enquiries, challenge completions and teacher-note copies by landing page. The website pushes consented events to the data layer. Confirm the analytics destination receives them before interpreting a zero. A copied note is an expression of interest. A teacher following the referral link and submitting a trial is a separate conversion. Avoid pupil identifiers. Confirm trial activation and paid conversion in the CRM.

If Google AI exposure grows but trial requests stay flat, test the lesson example and school offer before writing additional pages. If chemistry gains attention but assessment stays unseen, check indexing and the prominence of the replay link, then publish the first school example. Compare weeks with similar school terms and avoid drawing conclusions from a handful of impressions.
