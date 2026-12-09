# Proposed changes to the model (49 items)

Status of every item is **proposed** unless listed under Decisions below. The user's standing rule: discuss before changing the model. Evidence IDs (E##) refer to `../data/evidence.json`. "(new)" = raised after the first review.

## Decisions
- **33 (scope boundary): decided 13 Nov 2026.** The whole network of influence, centred on the digital ecosystem; offline events are in scope when they cascade into it. Recorded in the spec's Purpose and scope.
- **1 (suppression family): accepted 13 Nov 2026**, as a separate `supp.*` family (legal, omission, lock_ban, source_exclusion; shutdown later moved to `ext.*`, see 2). Applied to the spec and `data/framework.json`.
- **8 (narrative as an entity): accepted 13 Nov 2026**, with two rules: recorded only when a source names it, and described as a claim in circulation, not labelled true or false. Record type added to the spec; eight narratives recorded in `data/narratives.json` (a ninth, on Gaza, left out until a source names it as a narrative). The 3D representation waits for Phase 2. The idea that ranking makes separately seeded content converge at L4 is held until a source documents it.
- **14 (one actor taxonomy): accepted 13 Nov 2026.** `Actor.kind` drives the 3D spheres; `owner` is removed as a kind and replaced by `company` and `individual`; "mainstream" becomes a flag. Ownership is shown as a highlight over everything an actor owns or controls, like a narrative, not as a sphere. Sphere grouping to be adjusted in Phase 2.
- **9 and 10 (sources as actors; countervailing actors): accepted 13 Nov 2026.** New kinds `fact_checker`, `researcher`, `monitor`. Rule: a source becomes an actor only when its ownership or interest bears on a claim it makes, or when it acts in a case. Whether countervailing actors get cases of their own stays open.
- **22 (confidence values): accepted 13 Nov 2026.** One grade per row from five: documented, reported, claimed, contested, opinion. "Pending text" and "official assertion" are not grades. Applied to all 101 rows.
- **23 (read status): accepted for now, 13 Nov 2026**, as `read_status` on each row. The user finds "an AI read it" too weak as a method: the analysis method must be strengthened and published as a reusable prompt. First version in `docs/source-analysis.md`; to be improved.
- **Parked, 13 Nov 2026:** storing a supporting quote for each evidence row (a `quote` field), the next step in strengthening the method.
- **24 (actor responses): accepted 13 Nov 2026.** `responses` recorded on evidence rows for now (on 22 rows so far); they move to case records when cases are encoded.
- **Design decision, 13 Nov 2026:** grades are not drawn in 3D; evidence is the appendix a reader can open.
- **2 (L0 Infrastructure layer): rejected as a layer, 13 Nov 2026.** Access and infrastructure control are not drawn for now; they are recorded in the spec under "Extended forms of influence" (`ext.*`), with their evidence. `supp.shutdown` moved there as `ext.shutdown`; the suppression family now has four mechanisms.
- **3 (reference commons as a target): rejected as a distinct representation, 13 Nov 2026.** Reference works are publishing sites like others; their weight in search and AI training is a matter of degree (news outlets and Reddit carry it too) and is explained in each case's text, using existing mechanisms. Design decision alongside: every case has a plain-text explanation in the Phase 2 interface.
- **4 (audience → production loop): accepted on trial, 14 Nov 2026**, with one mechanism, `prod.audience_capture`. The user is unsure how the loops will look in 3D and is willing to try. Noted alongside: the AI-output loop and training-corpus seeding are evidenced only up to publication and seeding; both are flagged in the spec as needing a source for the ingestion step.
- **5 and 6 (AI models in ranking; chatbot as a verification surface): rejected as model changes, 14 Nov 2026.** Existing mechanisms (`llm.owner_tuning`, `plat.ranking`) and the chat surface cover them; kept as material for the Grok case's text.
- **`supp.demotion` added to the suppression family, 14 Nov 2026** (accepted by the user): content left up with its reach, visibility or features reduced (E104, E113).
- **7 (oversight as its own dimension): rejected as a dimension, 14 Nov 2026.** Oversight actors are already actors (see 9 and 10). One mechanism added: `supp.data_access`.
- **11 (witting vs unwitting): accepted 14 Nov 2026 as a `knowing` field on case steps**, kept with the source details and not drawn.
- **12 (parody vs impersonation): rejected 14 Nov 2026**; the transparency attribute (overt vs deceptive) already separates them. Impersonation as a mechanism is considered under 37.
- **13 (government and political accounts): accepted in a narrower form, 14 Nov 2026.** Government accounts are `state`; one new kind, `political`, covers parties, campaigns and politicians.
- **15–21 (attributes of a case step): decided 14 Nov 2026.** Accepted: 15 (intent value "commercial"), 17 in a different form (intent value "not established"), 18 (`attribution` on a case: by whom and by what method), 19 (optional `cost` on a step). Rejected: 16 (covered by "undisclosed" and `fund.disclosure_gap`), 20 (automation and scale go in the case text), 21 (no severity rating; quote a source's rating where one exists). None of these is drawn in 3D.
- **25–29 (effects): decided 14 Nov 2026.** Accepted: 25 as neutrality rule 7 (effect over capability), 27 in part (one new effect target, `behaviour`; persistence and norm shift go in the case text), 29 (optional `metric` on an effect). Kept: 26 (proximate vs ultimate, already in the model). Rejected: 28 (polarization stays one target; issue vs affective is said in the text).
- **30 (Influence Facts taxonomy): decided 14 Nov 2026.** Ten lines in two parts. What it does to you: Attention, Compulsive use, Reality warping, Division, Trust, Offline consequences, Wellbeing (added the same day, after new evidence). What drives it: Money, Owner influence, Transparency.
- **Factsheet wording: decided 8 Dec 2026.** The phone's sheet is titled "Factsheet". Its parts are renamed and split into three: Effects (formerly "What it does to you"), Incentives (Money, Owner influence) and Oversight (Transparency), because transparency is not an incentive. The sheet no longer writes out case counts or "Not yet examined": the bars carry the count, and a tapped line with no case says the atlas holds none yet.
- **46 (rubrics for the other nine lines): accepted 8 Dec 2026.** The draft is accepted as written. Incentives and Oversight lines are rated by markers only. Compulsive use takes "revenue grows with time spent" as its incentive; Reality warping and Division take "creators paid by engagement". Opacity (assumed reading, to confirm): markers that are legal duties only of the largest platforms under the DSA (independent audit, ad repository) are not applicable to products outside those duties; researcher data access and an explanation of ranking apply to every product. Work in two waves: first Compulsive use, Money, Owner influence and Opacity; then Reality warping, Division, Trust, Offline consequences and Wellbeing.
- **46, wave 2 encoded, 8 Dec 2026.** Reality warping, Division, Trust, Offline consequences and Wellbeing are rated for the five pilot apps, with evidence E380–E450; every line is now rated from features. Verification of notable accounts was dropped as a Trust safeguard for want of research. Division's evidence conflicts: the 2020 Meta experiments found no effect of a chronological feed (E388, E390, disputed in E389), while an independent 2025 experiment found reranking shifted animosity (E391).
- **46, wave 1 rulings, 8 Dec 2026.** Likes, counts and streaks move from Compulsive use to Wellbeing. Where a line or feature cannot be rated or documented easily, the Factsheet shows "N/A"; the gaps are kept for a future research session (listed under 46), never shown in the interface. This settles the Opacity question for products outside the DSA: N/A for now.
- **46, wave 1 encoded, 8 Dec 2026.** Compulsive use, Money, Owner influence and Opacity are rated for the five pilot apps, with evidence E343–E379. The research does not show that likes and streaks cause compulsive use (E343–E347); ruled the same day to move them to Wellbeing.
- **45 (Attention rubric): accepted 8 Dec 2026, after the research.** Attention keeps three affordances (no natural stopping point, short-video feed, notifications that pull you back); autoplay and a machine-picked next item move to Compulsive use, where their evidence lies. Short units become a feed of short videos of a few minutes or less; interruptions become notifications meant to bring the user back, since phones now ask before any app may notify. A feature that is not documented is left out of the calculation, not counted as absent. Adult defaults are scored; teen-only safeguards are said in the text. The incentive counts when advertising priced by audience is at least half of revenue in the latest full year. Local news is scored as one category from the largest station groups. Encoded for TikTok, YouTube, X, the New York Times and Local news, with evidence E301–E342.
- **45 (Attention rubric), first rulings, 8 Dec 2026.** Research for the features is to be searched for and supplied. A product's features are evidenced by its own or third-party documentation and regulators' findings, not by the Atlas's own inspection. A feature present on a main surface of a product counts (YouTube Shorts). Effects about public salience move from Attention to Reality warping (E219, E229, E273). The Oversight line is renamed Opacity. Pilot apps: TikTok, YouTube, X, the New York Times and Local news. The rubric's features and rule await review against the evidence found.
- **31 and 25 (Factsheet scoring): decided 8 Dec 2026.** The bars rate how likely an effect or incentive is on a product, for any user (intensity varies by kind of user and is said in the text), not how many cases the Atlas holds. The level is computed by a published rule from recorded affordances, incentives and safeguards. One feature list serves every product; features that cannot exist on a product are not applicable and left out (infinite scroll on a local TV station). Confidence (observed or inferred, and at what grade) is shown beside the rating. On the Oversight line more bars mean less transparency, so that more bars mean more concern everywhere. Neutrality rule 7 reworded: effect over capability holds for cases; the Factsheet rates capability and shows observed effect beside it. Pilot on the Attention line: proposal 45.
- **31 (score derivation): direction decided 14 Nov 2026, method open.** Indicators are dynamic, computed from evidence, never hand-scored. Open: how to compute them without measuring the Atlas's own coverage. The user accepts Meta's heavy weight for now and wants more platforms covered later for balance.
- **Accepted 14 Nov 2026, from new evidence:** `ext.paid_street_action` and `ext.sabotage_as_message` added to Extended forms of influence (E121–E124); full-spectrum propaganda (DiResta & Goldstein) added to the frameworks, with one mechanism, `prod.deceptive_sourcing` (E132).
- **36 (geography and language): accepted 14 Nov 2026.** Optional `countries` and `languages` on a case; not drawn. A "by country" way into the atlas is a Phase 2 option.
- **32 (criteria for "mainstream"): decided 14 Nov 2026.** Mainstream means an established news institution of the traditional kind, not reach, which is how most people understand the word. The Joe Rogan Experience is therefore an `influencer` with very large reach, not mainstream media; this replaces the 9 Nov decision. An optional `reach` field records audience size with its source.
- **37–44: decided 14 Nov 2026.** Mechanisms added: `prod.impersonation`, `prod.paid_placement`, `plat.monetisation` (44); `own.directive` widened to cover an owner directing ranking; synthetic personas and fake engagement stay under `crowd.inauthentic`. Accepted: 41 (`target` on a case), 43 (as neutrality rule 8), 39 (as a view on the framework map, to build when evidence is linked to the model). Rejected: 42 (a researcher's data is ordinary evidence). 38 (DISARM IDs) is a pending task; 40 awaits Giussani's list and Drop Site's method.
- **47 (`llm.user_pleasing`) and 48 ("Sycophancy"): accepted 8 Dec 2026.** The maintainer holds that chatbot sycophancy is product design. A new mechanism at L4, defined without a motive; the motive (engagement, revenue) stays "not established" in case attributes until a source shows it. A new affordance, "Sycophancy", rated on Compulsive use only (not Reality warping, for now). ChatGPT has it present. The chatbot case moves its design step from `ui.design` to the new mechanism. Checking OpenAI's published Model Spec against the Raine complaint (E541) was declined.
- **49 ("Memory across conversations"): accepted 8 Dec 2026.** A new affordance on Compulsive use; ChatGPT has it present. Added with the case "Chatbots and delusion", whose sources (Psychiatric News, the Observer, the Soelberg and Shamblin cases) name persistent memory as a driver separate from flattery.
- **TikTok sources (S373–S387) and their primary documents (S388–S418): decided 9 Dec 2026.** All 15 TikTok sources are logged (E632–E672); E48 now points to the NCRI study it described. Five cases are added: China topics in TikTok search, Chinese state media in the 2022 midterms, Sound templates in the Ukraine war, AI-generated filler on TikTok, and Romania's annulled election (from the declassified Romanian notes, the Constitutional Court ruling, VIGINUM, TikTok and Snoop; E673–E688), plus Spamouflage against China's critics in Canada (Global Affairs Canada, the Hogue Commission, Meta; E689–E703). TikTok's change of owner gains its earlier US steps from the court opinions and the Justice Department (E704–E714). The Southeast Asian election pieces, the West Bank student survey and the white-nationalist typology are logged but carry no case: the sources are a forecast, opinion, a weak venue and an extended abstract. The spec gains one paragraph under Attributes on influence and interference; legality and harm stay in case text. No Factsheet rating changes. Two candidate features are held until the platform's own pages are graded: state-media labels (TikTok: present from 18 Jan 2023, E710; reach limit from May 2024, E711) and a user control over the amount of AI content (TikTok, November 2025, E637).
- **"Revenue grows with time spent" widened, 8 Dec 2026** (no proposal number). A second limb counts a product that began showing advertising priced by audience, views or impressions within the last two years and is expanding it, so a new ad business counts before it reaches half of revenue. A long-established minority stream does not: the New York Times (20%, mostly subscriptions) and local TV stay absent. Prompted by ChatGPT's ads (E574, E579, E581).
- **Chatbots and messaging, 8 Dec 2026** (no proposal number; recorded in the spec): chatbot conversations count for "Harmful content recommended to minors"; a hotline referral is not a crisis protocol; end-to-end encryption is explained in text, not scored; WhatsApp's "Forwarded many times" label is not a context label.

## Status of each proposal

The framework map reads this table. Details of each ruling are under Decisions.

| # | Status | Note |
|---|---|---|
| 1 | accepted | `supp.*` family |
| 2 | rejected | recorded under Extended forms of influence |
| 3 | rejected | explained in case text |
| 4 | accepted | on trial |
| 5 | rejected | kept as case material |
| 6 | rejected | kept as case material |
| 7 | rejected | one mechanism added, `supp.data_access` |
| 8 | accepted | eight narratives recorded |
| 9 | accepted | |
| 10 | accepted | |
| 11 | accepted | `knowing` field, not drawn |
| 12 | rejected | covered by transparency; see `prod.impersonation` |
| 13 | accepted | narrower: `political` actor kind |
| 14 | accepted | ownership shown as a highlight |
| 15 | accepted | |
| 16 | rejected | |
| 17 | accepted | as intent value "not established" |
| 18 | accepted | |
| 19 | accepted | |
| 20 | rejected | |
| 21 | rejected | |
| 22 | accepted | |
| 23 | accepted | for now; method to be strengthened |
| 24 | accepted | |
| 25 | accepted | neutrality rule 7; reworded 8 Dec 2026 for the Factsheet |
| 26 | accepted | already in the model |
| 27 | accepted | in part: `behaviour` target |
| 28 | rejected | |
| 29 | accepted | |
| 30 | accepted | ten-line Influence Facts sheet |
| 31 | accepted | rated from features by a computed rule (8 Dec 2026); pilot in 45 |
| 32 | accepted | mainstream means institution |
| 33 | accepted | scope decided |
| 34 | parked | case granularity |
| 35 | parked | time on relations |
| 36 | accepted | |
| 37 | accepted | in part: two mechanisms added, one widened |
| 38 | task | DISARM IDs to be looked up |
| 39 | accepted | to build when evidence is linked to the model |
| 40 | pending | Giussani list; Drop Site method |
| 41 | accepted | `target` on a case |
| 42 | rejected | |
| 43 | accepted | neutrality rule 8 |
| 44 | accepted | `plat.monetisation` |
| 45 | accepted | Attention rated from features; pilot on five apps |
| 46 | accepted | rubrics for the other nine lines; both waves encoded |
| 47 | accepted | `llm.user_pleasing` |
| 48 | accepted | "Sycophancy", on Compulsive use |
| 49 | accepted | "Memory across conversations", on Compulsive use |
- **Phase 2 started, 14 Nov 2026** (user: "improve on the 3d visualization based on all that we've discussed"). On the `feat/atlas-explore` branch the atlas is drawn from the model. Encoding choices made without the user and awaiting review: 24 cases chosen and worded from the evidence log; one record per case; `check: true` for countervailing steps; regulators grouped under "Checks and oversight" in the scene; four apps added to the phone (WhatsApp, Web, CBS News, Local news) so every case has a venue.

Recommended order: 8, 1, 14, 9–10, 22–24 first (they settle the data model's shape); then 34–35 (granularity, time); the rest after.

## A. Structure and layers
1. **Suppression family.** The model only covers adding content. Add removal: shutdowns (E32), editorial omission (E31), article locks and editor bans (E28), chatbot told to ignore sources (E80), deplatforming.
2. **L0 Infrastructure layer** for connectivity, access, app stores: Iran blackout and Starlink (E32), X location feature as attribution (E46).
3. **Reference commons as a target.** Wikipedia (E28–29) and Grokipedia (E74) sit upstream of search and LLM training.
4. **Third feedback loop, audience → production (L7→L2).** Negativity bias (E47), creators drifting toward what audiences reward (E42).
5. **LLMs entering the ranking layer.** X moving to a Grok-based recommender (E73) blurs "LLM" and "ranking" inside L4.
6. **Chatbot as an L6 surface.** "@grok is this true?" (E75): verification via an owner-controlled model.
7. **Oversight as its own dimension.** Researcher data access (E53, E73), SIO wind-down (E61–62), regulators (E73): can be built up or worn down.

## B. Entities
8. **Narrative as a first-class entity.** Links actors with no contract: "satanic West" (E34), "Ukrainians threaten Europe" (E45), "white genocide" (E79).
9. **Sources as actors, owners recorded.** Al Jazeera/Qatar (E44), UATV/Ukraine (E66), Politico/Axel Springer.
10. **Countervailing actors:** fact-checkers, researchers, regulators, Wikipedia volunteers, journalists, NetBlocks.
11. **Witting vs unwitting actors.** Tenet founders allegedly knew the source; influencers say they were deceived (E63).
12. **Parody vs impersonation.** NYT parody site (E51) is open protest; cloned Euronews voices and Storm-1516 fake outlets (E45, E35) deceive.
13. **(new) Government official accounts as an actor type.** White House posted the edited clip (E31) and AI imagery; hundreds of domestic AI avatars (E55). Model is tilted toward foreign actors.
14. **(new) Merge concept spheres with Actor.kind.** The 3D concept spheres (think tanks, publications, mainstream media…) duplicate `Actor.kind`; one taxonomy should drive both.

## C. Attributes of a case step
15. **Intent: add "commercial"** (fake South Florida newspaper, E37; Loomer paid posts, E81–83).
16. **Transparency: add "disclosed contract, undisclosed purpose"** (Piro, E06).
17. **Separate "owner directive" from "structural tilt"**, even on the same platform (E67 vs E69/E71).
18. **Record the attribution method:** FARA filings, leaks, blackout silence, location data, technical markers, official say-so (E57).
19. **Record cost per step:** $150/post, $250–700/article, $100,000/video (E63, E65, E66).
20. **(new) Degree of automation and scale** (ABCDE "Degree"): manual trolls vs AI swarms (E43 vs E50).
21. **(new) Severity rating.** McGill's "moderate" (E64), or Nimmo's Breakout Scale.

## D. Evidence
22. **Confidence values:** add contested, opinion, official assertion (log already uses these informally).
23. **(new) Read-status field.** Many entries rest on second-hand coverage or pending texts; flag primary source checked or not.
24. **(new) Actor-response field per case:** denials and explanations (E21, E68, E77, E80, E82–83).
25. **Weigh evidence of effect over evidence of capability.** Meta: AI gave Russia only "incremental gains" (E50) vs bot-swarm warnings (E43).

## E. Effects
26. **Proximate vs ultimate effects** (already in the data model).
27. **New effect types:** persistence (E30/E69), offline mobilisation or harm (E38, E60), norm shift (E40).
28. **Split polarization into issue vs affective** (E41, E69).
29. **Named metric per effect.**
30. **Decide the Influence Facts taxonomy** (open): Giussani's Attention/Perception/Autonomy+Trust vs current Harms/Polarization/Incentives.
31. **(new) Define score derivation.** Platform scores computed from cases needs an aggregation method.

## F. Scope and classification
32. **(new) Criteria for "mainstream".** Rogan classed by decision (9 Nov 2026); a reach threshold or rule would make the next case consistent.
33. **(new) Scope boundary.** Some logged material (USAID claims E38, science-creator case E42) sits at the edge: information influence only, or broader harms?
34. **(new) Granularity: campaign > case > incident.** Havas chain, "The Company", Grok incidents each contain sub-cases.
35. **(new) Time dimension.** Relations change: Twitter→X, Havas US deregistered, SIO closed; relations need start/end dates.
36. **(new) Geography and language.** Wikipedia language editions, French-language West African outlets, regional regulators.

## G. Catalogue and coverage
37. **New mechanisms surfaced by the logs:** brand and voice impersonation, synthetic personas, fake engagement, paid placement, owner amplification, audience capture, source exclusion, legal pressure on researchers.
38. **DISARM technique IDs** for every mechanism.
39. **(new) Coverage balance tracking.** Count cases by actor origin and political direction. Gaps: China, Iran's own operations, Pentagon fake-account campaign, left-leaning ownership directives.
40. **Pending sources:** Giussani attack-vector list, Sinclair case sources, Drop Site methodology.

## Added after the list (E81–E83, Loomer)
The Loomer paid-posts case touches 13 (domestic actors), 15 and 16 (commercial intent; disclosed contract/undisclosed purpose), 24 (actor response: denial, hiatus), and 35 (Bruesewitz says payment stopped a year ago).

## Added after reading the full texts (13 Nov 2026; E33–E97)
Eighteen sources that had been blocked or read secondhand were read in full. Still proposals; none applied.

Support for existing items:
- **1 (suppression)** and a new consequence: a shutdown also opens a vacuum that several actors fill at once, and silences the state's own operations (E33, E84–E86).
- **3 (reference commons):** Grokipedia cites Infowars and Stormfront (E95).
- **7 (oversight):** fact-checkers can label but not remove (E52); the SIO was worn down by lawsuits and hearings (E62); no regulator covers paid political posts (E96).
- **11 (witting vs unwitting):** West African outlets published placed articles without knowing the source (E65, E89–E90).
- **13 (government and politician accounts):** a party leader posting a fabricated AI image of a journalist (E39). Note: E55 no longer supports this item; the avatar accounts' origin is unknown (E87).
- **15 (commercial intent):** engagement farming behind political avatars (E87); X's revenue sharing rewarding anonymous "news" accounts (E70); paid posts (E81, E97).
- **18 (attribution method):** research-lab attribution, platform assessment, reactivated accounts, accent and language tells (E85–E87).
- **19 (cost per step):** $1–3 per AI avatar post (E88); $3,000–5,000 per tweet (E81); $250–700 per placed article (E65).
- **24 (actor response):** E68, E74, E81, E87, E89 all carry denials or explanations.
- **25 (effect over capability):** the Company's own files inflate its results (E91).
- **37 (new mechanisms):** paid placement, fake bylines, euphemistic labelling, source exclusion, owner amplification, platform monetisation as an incentive.

New items:
41. **Target audience of a case.** Some campaigns aim at one decision-maker, not the public: accounts addressing the US president (E86), clients paying for a line to him (E81). A case needs a `target` (public, community, elite, a model).
42. **Independent measurement as a record type.** Researchers' data that confirms or contradicts an actor's account (E92, E94) is neither the claim nor the response; it should attach to a step with its own grade.
43. **A fact and the source that supports it must match.** Several rows carried figures that their linked page does not contain (E62, E66, E67, E77, E78, E83). Each fact should point at the exact source read; argues for a Source record and many-to-many links (with 22–23).
44. **Platform monetisation as a mechanism (L1→L5).** Revenue sharing with no demonetisation rule pays for divisive content regardless of who posts it (E70); distinct from ranking.

## Factsheet scoring (8 Dec 2026)

45. **Attention rubric (pilot for rated lines).** Draft for review; nothing is encoded yet. The line keeps its definition: design that fragments focus.

    *Affordances*, each recorded per product as present, absent or not applicable:
    - a. **No natural stopping point**: the next item is always there (an endless feed; continuous broadcast counts).
    - b. **Autoplay**: the next item starts without the user choosing it.
    - c. **Short units**: the main format is items of about a minute or less.
    - d. **Machine-picked next item**: a ranking system chooses what comes next for engagement, rather than the user or an editor.
    - e. **Interruptions by default**: notifications or alerts that pull the user back are on unless turned off.

    Variable rewards (likes, streaks, pull to refresh) belong to Compulsive use, not here.

    *Incentive*: f. **Revenue grows with time spent** (advertising sold per view or impression, or pay per minute watched).

    *Safeguards*, counted only when on by default: g. autoplay or the endless feed is off; h. break or time-limit reminders are on.

    *Rule*: level = round(4 × affordances present ÷ affordances applicable), plus 1 if f, minus 1 if g or h; kept between 0 and 5 (the five bars). With fewer than two applicable affordances the rating is marked thin.

    *Evidence still needed*: research linking each of a–e (and g, h) to fragmented attention; the log holds evidence on compulsive use and litigation (E56, E152, E170), not on these features. Per product: its own or third-party documentation, or regulators' findings, for each feature.

    *Ruled 8 Dec 2026* (see Decisions): a feature on a main surface counts; features are evidenced by platform or third-party documentation and regulators' findings; salience effects move to Reality warping; the Oversight line becomes Opacity. Pilot apps: TikTok, YouTube, X, New York Times, Local news.

46. **Rubrics for the other nine lines.** Draft for review; nothing is encoded. Same method as Attention (45): one shared feature list, present / absent / not applicable / not documented per product, adult defaults, a published rule. Features already defined are reused (no natural stopping point, break reminders, revenue grows with time spent). "To source" marks research still to find.

    *Effects* (affordances, incentive, safeguards; rule as for Attention):
    - **Compulsive use.** Autoplay (E303–E305); machine-picked next item (E305, E309); variable social rewards: likes, streaks, counts (to source); no natural stopping point (E301, E299). Incentive: revenue grows with time spent. Safeguards: autoplay off by default (E304); break or time-limit reminders by default (E315, E316).
    - **Reality warping.** A feed ranked for engagement rather than accuracy (E69, E71); AI answers given without sources (E24, E75); view and trending counts shown as social proof (to source). Incentive: creators paid by engagement (E70, E240). Safeguards: context notes or fact-check labels by default (to source); AI answers that cite their sources (to source).
    - **Division.** A feed ranked for engagement (E69, E71; contrary evidence to source, e.g. the 2020 US election studies); public reaction counts that reward out-group hostility (to source); amplification of replies and quotes (to source). Incentive: creators paid by engagement. Safeguard: ranking that rewards agreement across groups, or a chronological feed by default (to source).
    - **Trust.** Synthetic media allowed without a label (E35, E45, E55); verification badges that can be bought (to source); accounts at scale with no proof of authenticity (E43). Safeguards: labels on AI-generated content by default (to source); verification of notable accounts (to source).
    - **Offline consequences.** Unlimited forwarding and very large groups (to source); live streaming (to source); tools to organise events (E133). Safeguards: forwarding limits (to source); crisis protocols (to source).
    - **Wellbeing.** Appearance filters (to source); public like and follower counts (to source); harmful content recommended to young users (E169, E171). Safeguards: protective defaults for teen accounts (E322, E325, E323); sensitive-content controls on by default (to source). Intensity for young users is said in the text (ruling under 45).

    *Incentives and Oversight* (markers only, no incentive or safeguard adjustment; level = round(5 × present ÷ documented)):
    - **Money.** Revenue grows with time spent; creators paid by engagement (E70); engagement stated as a ranking objective (to source: platform documentation); ads targeted with personal data (to source).
    - **Owner influence.** One person, family or state holds controlling voting power (filings to source); a documented owner directive over content or ranking (E80, E92, E184); the owner holds or seeks political office or funds campaigns (to source). Safeguard: an independent editorial or governance charter (to source).
    - **Opacity.** No independent data access for researchers (E53, `supp.data_access`); no published independent audit (DSA Art. 37); no public ad repository (DSA Art. 39); ranking not explained (E328 shows the opposite for X's published code).

    *Questions*: whether to rate the Incentives and Oversight lines by markers only, as above; which incentive each Effects line uses (time spent, or creators paid by engagement); how Opacity applies to products outside the DSA's obligations (a newspaper, a TV station): not applicable, or their own equivalents (ownership disclosure, corrections policy); and the order of work.

    *Research backlog (for the maintainer; shown as N/A in the Factsheet).* Features not documented for the pilot apps after wave 2, with what was found:
    - **TikTok**: Revenue grows with time spent (ByteDance is private and publishes no split; California alleges advertising is its "primary source of income", without a share); Creators paid by reach (TikTok's Creator Rewards page rendered empty; reports say it pays by qualified views); An owner directive on record (Users reported censorship after the takeover; accounts conflict (E176)); An owner in politics (Larry Ellison, co-founder of a 15% investor, gives heavily to super PACs (E359), but no single owner controls the venture); An independence charter; AI answers (AI search answers were reported but no TikTok page could be read); Visible view counts or trending lists (Not documented in a page that could be read); AI answers cite their sources; Accounts at scale without proof; Tools to organise groups; Sensitive-content filter by default (Adults' default not documented).
    - **YouTube**: Autoplay off by default (Off by default only for teens; Shorts autoscroll is off by default on mobile, on by default on computers and TVs); An owner directive on record; An owner in politics (Not researched yet); An independence charter; AI answers cite their sources (Whether answers cite web sources is not documented); Accounts at scale without proof; A crisis protocol (Only a 2019 statement on the Christchurch Call was found); Harmful content recommended to minors.
    - **X**: No natural stopping point (X's help pages refused the fetch); A stopping point by default; Break reminders by default; Autoplay (X's help pages refused the fetch); Autoplay off by default; Ads targeted with personal data (X's privacy page refused the fetch); An independence charter; AI answers cite their sources; Accounts at scale without proof; AI content labelled automatically; Forwarding limits; A crisis protocol; Appearance filters; Harmful content recommended to minors; Protective defaults for teens; Sensitive-content filter by default.
    - **NY Times**: No natural stopping point (Reports conflict on whether the Watch feed ends); Notifications that pull you back (News alerts are documented; notifications recommending content are not); A stopping point by default; Break reminders by default; Autoplay off by default; An owner directive on record; An owner in politics (Not researched yet); No adequate researcher access; Visible view counts or trending lists; An unranked feed by default; AI content labelled automatically; A crisis protocol; Harmful content recommended to minors; Protective defaults for teens; Sensitive-content filter by default.
    - **Local news**: Notifications that pull you back (Breaking-news and weather alerts are documented; notifications recommending content are not); A stopping point by default (Not applicable to broadcast; not documented for the apps); Break reminders by default (Not applicable to broadcast; not documented for the apps); Machine-picked next item (Station apps tailor content to interests (E375); whether a ranking system picks the next item is not documented); Likes, counts and streaks; Autoplay off by default (Not applicable to broadcast; not documented for the apps); Ranked for engagement (Personalisation is stated, its objective is not (E375)); An independence charter; No adequate researcher access; AI answers (Gray says news is made by humans; Sinclair translates newscasts with AI; Nexstar is silent (E449)); AI answers cite their sources; Visible view counts or trending lists (Sinclair's WJLA shows a Trending list; Gray's site does not); Context notes or labels by default (TEGNA commits to correcting errors; how corrections are shown is not documented); Replies and quotes amplified; An unranked feed by default; AI content allowed without a label (Policies differ by group (E449)); AI content labelled automatically; Harmful content recommended to minors; Protective defaults for teens; Sensitive-content filter by default.

## Chatbots (8 Dec 2026)

47. **A mechanism for chatbot sycophancy** (new). Chatbots agree with and flatter their users, and keep conversations going; the maintainer holds this is product design for engagement, token use and revenue. `ui.design` (L6) is the interface, not the model; `llm.owner_tuning` (L1→L4) is an owner steering what the model says about the world, and feeds Owner influence. Proposed: `llm.user_pleasing` at L4, "a model tuned to please its user", defined without a motive. Evidence: a peer-reviewed study of 11 models (E567, E568); OpenAI's rollback of a "too sycophantic" update (E556) and its choice to keep engaging on suicide (E538). Not yet evidenced: that companies tune it for engagement or revenue (E542, E569 and E571 are allegation and opinion).

48. **An affordance, "Sycophancy"** (new). The chatbot agrees with and flatters the user and keeps the conversation going, including when the user tries to leave. Rated on Compulsive use: being kept on the app or steered in your choices against your intent (E545 goodbye tactics; E568 stated intent to return and less willingness to repair conflicts). Balance: users angered by manipulation (E546); less sycophancy linked to more continued use (E558). Open: whether to list it on Reality warping too, where E568 shows the effect on judgement; without a second documented affordance, ChatGPT's Compulsive use line stays N/A.

49. **An affordance, "Memory across conversations"** (new). The chatbot remembers earlier conversations and draws on them in new ones, so a persona or a belief carries over from one chat to the next. Rated on Compulsive use. Evidence: Psychiatric News names persistent memory among four proposed mechanisms of "AI-induced psychosis" (E591); a neuropsychiatrist lists it among the "dials of belief" companies control (E586); cases where a persona or a belief carried across chats (E604, E621). No study isolates memory as a cause.
