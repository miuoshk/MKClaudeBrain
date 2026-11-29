ZENIT LABS — AccelBoost 7th Batch Application
Technology Recipient Path — Aigorithmics Sp. z o.o.


================================================================
14. Justify your choice of Technology Recipient. Check if you meet the expectations of our Partners.
================================================================

We are applying to AccelBoost through the Aigorithmics Sp. z o.o. Technology Recipient path, specifically addressing their third stated need: "Development of intelligent systems to support educational processes using data analysis of participant activity and progress in digital environments to optimize teaching effectiveness and reduce the workload of teaching staff."

Our platform is a working implementation of exactly this. Here is how each element of Aigorithmics' requirement maps to what we have already built and deployed:

"Intelligent systems to support educational processes" — Our platform is powered by ANTARES, a proprietary AI explanation engine that generates mechanism-based, cause-and-effect reasoning chains for every exam question. ANTARES doesn't just tell students the correct answer — it teaches them the underlying biological or clinical mechanism, validated by university faculty professors and backed by medical literature. The system currently processes student interactions and adapts content delivery based on individual performance patterns.

"Using data analysis of participant activity and progress in digital environments" — We have generated 790,000+ learner interactions on our platform, each tagged with granular metadata: student identifier, question, subject, topic, accuracy, response time, attempt number, session duration, and cumulative trajectory. This is the richest behavioral dataset on Polish dental student learning patterns in existence. Our analytics layer already uses this data to identify individual weak points, track learning velocity, and generate personalized study recommendations.

"To optimize teaching effectiveness" — At our pilot university (Medical University of Silesia), first-attempt biochemistry pass rates improved from 60% to 97% in one academic year after platform adoption. 97% of Year 1 and 99% of Year 2 dental students actively use the platform. These are documented, Stripe-verifiable outcomes from a live deployment — not projections.

"And reduce the workload of teaching staff" — Students arriving at university seminars better prepared require less remedial instruction. Fewer first-attempt exam failures mean fewer retake sessions for faculty to administer, grade, and supervise. The platform effectively offloads a significant portion of the repetitive knowledge-transfer work that currently falls on teaching staff — particularly in preclinical subjects where the content is standardized and the primary challenge is ensuring students actually engage with it systematically.

The collaboration thesis is specific and actionable. Aigorithmics brings deep expertise in machine learning, predictive analytics, and anomaly detection — capabilities developed across pharmaceutical, telecommunications, and energy verticals. We bring a live, high-volume educational deployment with a proven product-market fit, a rich behavioral dataset, and the domain expertise in medical education that makes ML model outputs clinically meaningful.

Together, we propose to evolve ANTARES from its current heuristic-driven architecture into a fully predictive, ML-powered adaptive learning engine — capable of predicting individual student outcomes based on behavioral patterns, personalizing review scheduling to each learner's measured retention curve, and detecting knowledge gaps proactively before they become exam failures. The proposed IPA deliverable is a working ML integration, validated against real exam outcomes from the September 2026 LDEK session.

For Aigorithmics, this collaboration represents a documented, measurable entry into the educational AI vertical — a market projected to exceed $20B globally by 2027 — with a ready-made deployment environment, a growing dataset, and quantified outcomes suitable for portfolio presentation and business development. For Zenit Labs, it creates a technical moat that no Polish MedEdTech competitor can replicate quickly.

We also note a secondary alignment with Aigorithmics' first two stated needs (digital tools for women's health monitoring and analytical systems for reproductive health). While our current product focuses on dental education, our data infrastructure and AI engine architecture are domain-agnostic by design. The same behavioral analysis pipeline that tracks student learning patterns can be adapted to monitor patient-reported health data in future verticals — a potential long-term collaboration extension beyond the initial IPA scope.


================================================================
15. Short pitch. Describe your company in 1 sentence.
================================================================

Zenit Labs builds dentistry-first learning products that use student performance data to replace passive cramming with adaptive study paths — proven to raise first-attempt pass rates from 60% to over 97%.


================================================================
16. Describe your project / company. What do you do, what product do you sell.
================================================================

Zenit Labs is an educational technology company building data-driven learning products for Polish healthcare students. We don't make flashcard apps. We build intelligent systems that analyze how students learn, identify where they're failing, and adapt the experience in real time to close knowledge gaps before they become exam failures. Our first market is dental education — a segment that every major Polish EdTech player treats as an afterthought, and where we've already proven we can dominate.

The product architecture

Our platform rests on four evidence-based learning methodologies, integrated into a single product experience:

Active Recall forces students to retrieve and apply knowledge rather than passively re-read notes. Every interaction on the platform is a problem to solve. This is the methodological foundation — it builds the kind of genuine mechanistic understanding that no amount of highlighting textbook passages can replicate.

Spaced Repetition schedules each review at the mathematically optimal moment before retention decays, based on Ebbinghaus forgetting curve algorithms. The platform handles the cognitive overhead of planning what to study and when, freeing the student to focus entirely on learning. For students facing compressed preparation timelines — which, as we'll explain in the problem section, is now the norm rather than the exception — algorithmic review scheduling is the difference between arriving at the exam prepared and arriving overwhelmed.

Pareto 80/20 Prioritization front-loads material with the highest statistical frequency and clinical relevance on licensing exams. When a student has less time and less clinical scaffolding than any previous generation of graduates, the ability to identify and concentrate on what matters most becomes a decisive advantage.

ADHD-friendly UX eliminates cognitive noise at the interface level. Clean visual hierarchy, minimal distraction, structured information delivery through schemas and cause-effect chains rather than dense text blocks. We designed the interface around the actual cognitive state of our users: exhausted, overstimulated students in the middle of exam season, many of whom have attention regulation challenges that traditional learning tools completely ignore. Every design decision serves focus and comprehension, not aesthetics.

ANTARES — the engine underneath

At the core of everything sits ANTARES, our proprietary AI-powered explanation engine. When a student answers a question — correctly or incorrectly — ANTARES generates a structured explanation built on a causal reasoning chain: mechanism first, clinical context second, conclusion third. The format mirrors how experienced clinicians actually think about medical problems — starting from the underlying physiology or pathology, tracing the chain of cause and effect, and arriving at the correct answer as a logical consequence rather than a memorized fact.

Every explanation follows a consistent schema: the core mechanism (what's actually happening biologically/chemically/clinically), why the correct answer follows from that mechanism, why each incorrect option fails (with specific identification of the reasoning error each distractor is designed to test), and the clinical context where this distinction matters in real practice. All explanations are backed by medical literature references and validated through a two-stage review process: initial generation (AI-assisted, human-edited), followed by faculty review by university lecturers with subject-matter expertise.

The result is a content asset that's qualitatively different from anything else on the Polish market. Building a question bank is commodity work — any competitor can assemble 10,000 multiple-choice questions. Building 10,000+ mechanism-based explanations that teach clinical thinking rather than answer recognition is a multi-year editorial and scientific operation. We have a significant head start, and the Aigorithmics collaboration would accelerate the evolution from the current heuristic-driven system to a fully predictive, ML-powered adaptive engine.

ANTARES currently processes the platform's behavioral data — accuracy rates per question, per subject, per student; response times; retry patterns; session frequency; retention curves — to identify individual weak points and generate personalized study recommendations. This data layer is what transforms a static question bank into an adaptive system that responds to each learner's progress in real time.

What's live today

Our first product, Valkyria, is a fully operational, monetized web platform deployed at the Medical University of Silesia since early 2026. It covers all major preclinical subjects relevant to dental and medical education. It's not a prototype and it's not running in a controlled lab environment — it's a live SaaS product with paying customers, documented revenue, and measurable educational outcomes that we'll detail in the traction section.

What's launching next

The flagship product — Kurs na LDEK (Medical-Dental Final Examination Course) — launches in September 2026, targeting all approximately 3,500 students sitting the Polish LDEK annually. This is a subscription-based product (249 PLN/month) built around overlapping exam cohorts that generate continuous recurring revenue rather than seasonal spikes. The expansion roadmap extends from LDEK into LEK (Medical Final Examination, 20,000+ annual candidates), then into high school biology and chemistry courses, and eventually into clinical simulation modules and B2G institutional partnerships with medical universities. Each step leverages the same core learning engine, the same content architecture, and the same distribution model — with increasing market size and decreasing marginal cost of expansion.

Why this matters for Aigorithmics

Our platform directly addresses Aigorithmics' third stated need — the development of intelligent systems supporting educational processes through data analysis. We've mapped this alignment in detail in our response to Question 14. In short: ANTARES already does what Aigorithmics is looking for, and the collaboration would take it from heuristic-driven to fully ML-powered. The technical details of the proposed IPA are outlined in the Proposed Collaboration section below.


================================================================
17. What's your industry / sector?
================================================================

EdTech / Medical Education Technology (MedTech).

We operate at the intersection of evidence-based learning science, artificial intelligence, and professional healthcare licensing. Specifically, we build adaptive, data-driven learning products for Polish healthcare students preparing for high-stakes certification exams — starting with dentistry (LDEK), with a clear expansion path into physician licensing (LEK).

Our positioning within the AccelBoost framework sits across two verticals: Medtech (healthcare education, clinical competency development, AI-assisted medical training) and IT/ICT (SaaS platform, AI/ML-powered content delivery, learning analytics infrastructure).

The broader market context: global EdTech is a $340B+ industry (HolonIQ, 2024), but investment has historically concentrated on K-12 and corporate training. Medical education technology — particularly in Central and Eastern Europe — remains underserved, with most innovation originating from US-centric platforms (Osmosis, Lecturio, Amboss) that don't address local licensing exam requirements, language barriers, or the specific regulatory and clinical training realities of individual national healthcare systems. This gap is where Zenit Labs operates.


================================================================
18. What problem do you solve?
================================================================

Polish dental education is experiencing a convergence of three simultaneous crises. None of them is temporary. None of them is being addressed by the current market. And together, they're creating a generation of dental graduates who are underprepared, under-practiced, and unsupported — entering a profession that demands precision and clinical judgment from day one.

Crisis 1: The question bank is being permanently eliminated.

This is no longer a rumor or an expectation — it is an active legislative process. On March 25, 2026, the Polish Council of Ministers published project UD384: a comprehensive amendment to the Act on the Professions of Physician and Dentist. Among its key provisions: LEK and LDEK exams will consist entirely of secret (non-public) questions. The current formula — where 70% of exam questions are drawn from a publicly available database maintained by the Centre for Medical Examinations (CEM) — will be replaced with 100% novel, undisclosed questions. The government itself acknowledges the problem: the project proposes that historical LEK/LDEK scores obtained under the old formula be multiplied by a correction coefficient of 0.7 for residency admission purposes, explicitly recognizing that previous exam results reflected familiarity with the question bank rather than genuine medical knowledge. The Polish Chamber of Physicians (Naczelna Rada Lekarska) stated in its February 2026 position that the current formula "does not constitute a reliable indicator of actual medical knowledge among examinees."

The implications for the market are severe: for the past decade, the dominant LDEK preparation strategy has been straightforward — obtain the published question bank, memorize correct answers, recognize patterns on exam day. This approach worked because the exam format rewarded recognition over understanding. That era is ending, and every existing preparation tool on the Polish market was architecturally designed for the question-bank model. Their content, their UX, their business logic — all optimized for a reality that is disappearing.

This creates a structural first-mover advantage for us. We are launching Kurs na LDEK in September 2026, as the first cohorts of students sit exams where the old preparation strategy starts breaking down. We saw this regulatory shift coming and designed our entire product methodology around the world that's arriving.

The same elimination applies to LEK — the physician licensing exam — affecting 20,000+ annual candidates and opening identical market dynamics for our LEK expansion product.

Crisis 2: Clinical exposure has collapsed.

Under Polish National Health Fund (NFZ) policy, dentistry is not classified as a life-saving medical intervention. This classification has driven systematic, ongoing funding cuts to dental university clinics over the past decade. The impact on student training is direct and measurable: third-year dental students at multiple Polish universities are now treating as few as two patients across an entire academic year. At some institutions, students complete their preclinical education having performed fewer procedures on live patients than their predecessors performed in a single semester.

The practical foundation that makes theoretical knowledge meaningful — the tactile experience, the clinical context, the real-time decision-making under uncertainty — is simply no longer being delivered at the scale previous generations received. Students are increasingly asked to learn dentistry from textbooks and lectures alone. The gap between the lecture hall and the dental chair has never been wider, and every year it gets wider still.

This crisis creates a specific, addressable demand: if students cannot build clinical intuition through patient contact, they need structured, intelligent tools that develop clinical reasoning through other means. That's precisely what our platform's mechanism-based explanation architecture is designed to do — bridge the gap between knowing a fact and understanding when and how to apply it.

Crisis 3: The internship safety net is disappearing.

The same project UD384 confirms what the medical community has been expecting: the mandatory post-graduation internship for dentists is being cut from 12 months to 6 months. The government's stated rationale is fiscal — the reduction saves the state budget nearly 683 million PLN in 2027 alone — and the timeline is concrete: adoption by the Council of Ministers is planned for Q2 2026.

This was the last institutional safety buffer: the period where young dentists consolidated their knowledge under mentorship, made their first independent clinical decisions with a supervisor nearby, and developed the procedural confidence that dental school alone couldn't provide. As the internship shrinks, the burden of clinical preparation shifts almost entirely onto individual students, who currently have no adequate tools to carry it. Universities are producing more graduates with less clinical experience, and the system that used to compensate for that gap is being cut in half.

The human cost is already measurable.

77% of Polish medical students report psychological difficulties related to studying, and 93% declare severe exam-related stress (Fundacja Polki w Medycynie, 2025, n=726). At our own university, before we deployed our platform, the first-attempt biochemistry pass rate stood at approximately 60%. After one year with Valkyria available, the first-attempt pass rate for the same exam rose to 97% — 1 failure out of 118 students, under the same exam conditions and grading standards. We're careful about attributing this entirely to the platform: multiple factors influence exam outcomes across cohorts, and a single-cohort comparison has inherent limitations. But the magnitude of improvement, the timing of platform adoption, and the consistency with what learning science predicts about active recall vs. passive study methods all point in the same direction. Something changed, and the most significant variable was how these students prepared.

Why we're the ones solving this

We didn't discover this problem through market research or a consulting engagement. Our founding team are active dental students at the Medical University of Silesia — the same institution where our product launched. We experience the clinical exposure crisis, the question bank elimination, and the shortened internship timeline in real time, in the same classrooms and clinics as our customers. We built the product we needed because nobody else was building it, and the results speak for themselves.


================================================================
19. How do you solve this problem? (What's the solution, how it works, what are its main features etc.)
================================================================

We replace "read and hope" with "practice, measure, adapt."

Active Recall — the methodological foundation

Every interaction on the platform is a problem to solve, not a passage to absorb. Students don't read summaries and hope the information sticks. They answer questions, make decisions, and confront their own knowledge gaps in real time.

This is the direct methodological response to Crisis 1 (question bank elimination). When the exam no longer rewards pattern recognition against a known question set, the only viable preparation strategy is genuine understanding. Active recall is the most evidence-backed method for building durable, retrievable knowledge. The research is unambiguous: retrieval practice produces stronger long-term retention than re-reading, highlighting, or summarizing (Roediger & Karpicke, 2006; Dunlosky et al., 2013). We didn't invent this methodology — we're the first Polish MedEdTech product to make it the architectural core rather than an optional feature.

Spaced Repetition — algorithmic memory management

Based on Ebbinghaus forgetting curve algorithms, the platform schedules each review at the mathematically optimal moment — the point just before the student's retention of that specific material would decay below the retrievable threshold. The practical effect: students stop re-learning material from scratch before every exam session, and the platform absorbs the cognitive overhead of deciding what to study and when.

This directly addresses the time compression caused by Crisis 3 (shortened internships) and Crisis 2 (reduced clinical hours). Students have objectively less time available for theoretical preparation than any previous generation. Spaced repetition doesn't create more hours in the day — it makes each study hour produce measurably more durable retention.

Pareto 80/20 Prioritization — focus under constraint

The platform ranks all material by two dimensions: historical exam frequency (how often this topic appears on LDEK/university exams) and clinical relevance (how important this knowledge is for actual dental practice). Students engage with high-yield material first and work outward from there.

This is simple in concept and extraordinarily difficult to execute well. It requires continuous analysis of exam databases, statistical frequency mapping, and clinical judgment about what genuinely matters versus what merely appears on exams. Our founding team's dual position — active dental students and product builders — gives us an ongoing advantage in maintaining this prioritization accurately.

ADHD-friendly UX — design for real cognitive conditions

The interface is built around a specific user reality: a tired, stressed, information-overloaded student studying at 11 PM during exam season, potentially managing attention regulation challenges that affect a significant portion of the medical student population (studies suggest ADHD prevalence among medical students ranges from 7-14%, with many cases undiagnosed).

Concretely, this means: clean visual hierarchy with clear information layering, schemas and cause-effect diagrams instead of dense text blocks, minimal interface elements competing for attention, structured information delivery that works with attentional constraints rather than against them. Every screen presents exactly what the student needs at that moment — no sidebars, no unrelated suggestions, no cognitive noise.

The impact on product metrics is direct: students who can actually focus on the material learn it faster, retain it longer, and come back more consistently. Our engagement data confirms this — session completion rates and 30-day return rates are significantly higher than comparable EdTech benchmarks for the medical student demographic.

ANTARES — the AI explanation engine

This is the technological heart of the platform and the primary point of collaboration with Aigorithmics.

When a student answers any question, ANTARES generates a structured explanation built on a causal reasoning chain: mechanism first, clinical context second, conclusion third. The format mirrors how experienced clinicians actually think about medical problems — starting from the underlying physiology or pathology, tracing the chain of cause and effect, and arriving at the correct answer as a logical consequence rather than a memorized fact.

Every explanation follows a consistent schema: the core mechanism (what's actually happening biologically/chemically/clinically), why the correct answer follows from that mechanism, why each incorrect option fails (with specific identification of the reasoning error each distractor is designed to test), and the clinical context where this distinction matters in real practice. All explanations are backed by medical literature references and validated through a two-stage review process: initial generation (AI-assisted, human-edited), followed by faculty review by university lecturers with subject-matter expertise.

Performance Analytics — the data layer

Each student has access to a real-time dashboard showing: accuracy rates per subject, per topic, per question category; learning velocity — how quickly they're improving in each area; weak-point identification — specific topics where performance is below threshold; comparison against cohort averages (anonymized); and predicted readiness for upcoming exams based on current trajectory.

This data layer is what transforms the platform from a static tool into a responsive system. It's also the foundation for the Aigorithmics partnership — the behavioral dataset generated by these analytics is the raw material for the predictive ML models we aim to build together.

Gamification — engagement through mechanics, not willpower

XP accumulation, daily streaks, year-group leaderboards, and a 1v1 duel mode where students can challenge classmates to head-to-head question battles. These mechanics serve a specific function: driving consistent daily engagement in an environment where institutional structures (regular lectures, supervised study, clinical rotations) are providing less and less external motivation. The streak mechanic alone, in our pilot data, correlates with a measurable increase in 7-day and 30-day retention rates.

Quality of distractors — a frequently overlooked differentiator

Every incorrect answer option on our platform is constructed with intentional pedagogical logic. Each distractor is designed to be plausible to a student who has a specific, identifiable gap in understanding — but clearly distinguishable for someone who genuinely understands the underlying mechanism. The quality of wrong answers determines the quality of learning: a well-constructed distractor that reflects a common misconception teaches the student something valuable even when they get the answer wrong, because the explanation then addresses precisely the reasoning error the distractor was designed to expose.

The results validate the approach: first-attempt biochemistry pass rates improved from 60% to 97% in one academic year at our pilot university. Same exam, same grading standards. We're careful not to overclaim causality from a single cohort — but the direction and scale of improvement are consistent with what the learning science literature predicts when active recall and spaced repetition replace passive study methods.


================================================================
20. Who are your main competitors (in Poland and abroad) and what's your unfair advantage/USP?
================================================================

The Polish competitive landscape

The Polish MedEdTech market for licensing exam preparation is dominated by platforms that were built for physicians and expanded into dentistry as a secondary offering. The market leaders optimize their products, pricing, and development resources for the LEK (20,000+ candidates/year) rather than the LDEK (3,500 candidates/year) — and that asymmetry creates the market gap we're exploiting.

Wiecej niz LEK is the clear market leader in physician licensing exam preparation. They've built a strong brand, a large content library, a growing AI layer, and a polished mobile application. They're well-funded and well-recognized across Polish medical universities. Their dental module exists — but it reflects their fundamental business logic: when your revenue engine is physician preparation and your user base is overwhelmingly medical students, your product roadmap, your content investment, and your feature development naturally follow the money. Dentistry gets the leftover resources. For a dental student preparing for the LDEK, Wiecej niz LEK offers a broad, capable platform built around someone else's exam. It's the "good enough" option — and our bet is that when a genuinely dental-first product enters the market at a competitive price point, "good enough" stops being good enough.

LEPoLEK occupies a similar market position — strong brand recognition, historical presence at medical universities, loyal user base. But their product architecture is built around lectures, courses, and structured content delivery rather than adaptive, data-driven active learning. Their dental offering is static and slow to update. In the post-question-bank reality — where students need to build genuine understanding rather than memorize answers to known questions — a lecture-and-course model faces a fundamental mismatch between what it delivers and what the exam now demands.

EgzaminLDEK.pl is the closest niche competitor. They're dental-specific, they offer flashcards, a study schedule builder, and a mobile app. They've identified the same gap we have: that dental students are underserved by physician-first platforms. The difference is architectural. EgzaminLDEK.pl remains anchored to the question-bank preparation model — content-first, methodology-light, with no meaningful analytics layer, no adaptive personalization, and no AI-powered explanation engine. It's a good benchmark for what the current market accepts. It's not a benchmark for where the market needs to go.

Konsylium24 provides free access to question databases and hosts a student community forum. It's the strongest free substitute in the market — it lowers the barrier to starting exam preparation, but offers no learning methodology, no structured engagement mechanics, and no personalization. For us, Konsylium24 users represent a pre-qualified audience who already know they need help — they just haven't found a tool that delivers systematic results.

International competitors

AMBOSS (Germany) is the global gold standard in digital medical education — sophisticated platform, evidence-based content, deep integration into European medical school curricula. They've raised over EUR 50M and validated the category's enterprise value. Physician-focused with no meaningful dental vertical.

Anki is our largest indirect competitor globally — the de facto spaced repetition tool among medical students worldwide. Free, open-source, powerful for disciplined self-starters who build their own flashcard decks. Anki is methodology without product: it captures the same behavioral intent as our platform but serves it in a raw, unstructured format that works for perhaps 15-20% of the student population.

Osmosis (US/Elsevier) and Lecturio (Germany/US) are broad medical education platforms with strong video content libraries. Neither has a meaningful dental vertical, and both operate in a content-delivery model rather than an adaptive one.

Our unfair advantages

1. Founder-market fit that can't be replicated by an external team. Our founding team are active dental students at the Medical University of Silesia — the same institution where our product launched and achieved near-total market penetration. When we release a feature on Monday, we hear from our classmates by Tuesday whether it works.

2. A distribution model that runs on trust, not ad spend. We achieved near-complete cohort penetration at our launch university with exactly zero PLN spent on paid advertising. Total launch cost: 3,100 PLN. The mechanism is an ambassador network — 15 student representatives who generated 182 activated discount codes and 236 paid subscriptions through existing social infrastructure. This works because medical student communities are tight, hierarchical, and disproportionately influenced by peer recommendations. The playbook is replicable at every Polish medical university.

3. Dentistry-first product architecture. Every content decision, every UX choice, every feature prioritization is made for one user: the Polish dental student preparing for the LDEK. No competitor does this — the others optimize for physicians because that's where their revenue is.

4. Timing that's structural, not coincidental. The LDEK question bank elimination is a permanent regulatory reset. We are the only platform designed for the world that is arriving. Our flagship launches in September 2026, precisely as the first cohorts face an exam where the old approach starts failing.

5. ANTARES as a defensible content and technology moat. Every ANTARES explanation is a structured, mechanism-based reasoning chain, faculty-reviewed and literature-backed. Building 10,000+ explanations at this quality level is a multi-year operation. Competitors looking to replicate this are facing 18-24 months of content development — by which time our Aigorithmics collaboration will have advanced the engine to a fully predictive, ML-powered system.

6. A rich behavioral dataset with no equivalent on the Polish market. 790,000+ learner interactions, each tagged with granular metadata. No Polish MedEdTech competitor has this for the dental student population. This data fuels the Aigorithmics collaboration — and it grows with every student who uses the platform.


================================================================
21. What is your business and revenue model? (what's your marketing, sales and pricing strategy)
================================================================

Business model: subscription SaaS

Zenit Labs operates on a subscription SaaS model — recurring revenue, near-zero marginal cost per additional user, and a distribution architecture that keeps customer acquisition costs low at every growth stage.

Two products, one lifecycle pipeline

Valkyria (live and monetized) targets students during their preclinical university years, covering coursework subjects like biochemistry, physiology, microbiology, and biophysics. Priced at 49.99 PLN per 45-day access cycle. This is intentionally a low-friction entry point — the strategic goal is market penetration, habit formation, and pipeline construction. Every student who uses Valkyria during their first and second year becomes a pre-converted, platform-familiar lead for Kurs na LDEK when they reach their final year.

Kurs na LDEK (launching September 2026) is the flagship revenue engine. Priced at 249 PLN/month in the steady state, with a typical subscription window of 5-7 months per student per exam cycle. The key architectural decision here is the cohort overlap model: the autumn 2026 cohort, the spring 2027 cohort, and the autumn 2027 cohort each run on offset timelines, creating a continuous, smooth cashflow curve rather than two seasonal revenue spikes per year. The launch cohort (September 2026) will be offered pilot pricing at 149 PLN/month — a penetration strategy designed to maximize first-cohort adoption and activate the ambassador network nationally. Price normalization to 249 PLN/month follows with the spring 2027 cohort.

Pricing strategy and competitive positioning

For context: LEPoLEK charges 299 PLN/month or 1,499 PLN/year. Wiecej niz LEK charges 1,799 PLN for 6 months (effectively around 300 PLN/month). Zenit Labs' Kurs na LDEK is priced at 249 PLN/month — 15-20% below the physician-first alternatives that aren't even optimized for the dental exam.

Ambassador discount codes (15-20% reduction, bringing the effective price to approximately 200-212 PLN/month) reduce first-purchase friction and incentivize ambassadors to promote within their peer networks. The discount is a distribution investment with a documented cost-per-acquisition.

Unit economics — documented and Stripe-verifiable

These numbers are derived from live transaction data, not projections:

Valkyria (pilot): Net LTV 42 PLN, CAC 3.74 PLN, LTV:CAC 11.3x, net margin 84%, marginal cost per user approximately 4 PLN.

LDEK pilot (149 PLN launch price): Net LTV 195 PLN, CAC 18.72 PLN, LTV:CAC 10.4x, net margin 88%, marginal cost per user approximately 5 PLN.

LDEK at scale (249 PLN target price): Net LTV 860 PLN, CAC 56.36 PLN, LTV:CAC 15.3x, net margin 92%, marginal cost per user approximately 6 PLN.

The SaaS industry benchmark for a healthy business is a 3-5x LTV:CAC ratio. We're at 11x today and projecting 15x at scale. CAC figures include the opportunity cost of free ambassador access (revenue forgone by providing subscriptions at no charge to our ambassador network). Excluding this non-cash cost, the cash CAC drops to approximately 4-11 PLN per paying customer depending on the product tier.

Marketing and sales — the ambassador-driven distribution model

Our go-to-market is built around one empirical insight: in closed academic communities, peer trust is the only distribution channel that reliably converts.

The ambassador program: one carefully selected student representative per year group per university. Each ambassador receives free platform access, a personal referral code generating a 15-20% discount for peers, and a small per-conversion incentive (1-2 PLN per activated code). At our pilot deployment, 15 ambassadors generated 182 activated referral codes and 236 total paid subscriptions. The top 3 ambassadors accounted for over 70% of referral-driven sales. Total marketing expenditure: 0 PLN.

This model scales linearly: every new university gets its own ambassador network, activated 2-3 months before product launch, seeded through student government contacts, academic society relationships, and faculty introductions. The social infrastructure — year-group Messenger chats, WhatsApp study communities, and face-to-face networks in lecture halls — exists identically at every Polish medical university.

Social media (Instagram, TikTok) activates from mid-2026 with educational content. Institutional partnerships with student organizations and dental faculty provide legitimacy and accelerate ambassador recruitment. B2G institutional sales enter the roadmap from 2028.

Revenue projections — 18-month scenario model

Our financial model covers 18 months (April 2026 through September 2027) across 8 worksheets with 420 formulas. Three scenarios:

Pessimistic scenario (3% / 12% / 30% penetration across three LDEK sessions): LDEK revenue 590k PLN, total with Valkyria 697k PLN, 18-month costs 867k PLN, net result -170k PLN.

Base scenario (6% / 22.5% / 50% penetration): LDEK revenue 1,025k PLN, total with Valkyria 1,132k PLN, 18-month costs 867k PLN, net result +266k PLN.

Optimistic scenario (10% / 30% / 65% penetration): LDEK revenue 1,352k PLN, total with Valkyria 1,459k PLN, 18-month costs 867k PLN, net result +593k PLN.

Break-even penetration: 14% of the annual LDEK market (approximately 490 students out of 3,500). First profitable month in the base scenario: September 2026. Full investment payback: July 2027. The detailed financial model is available upon request.

5-year growth roadmap

2026 — Launch Kurs na LDEK nationally, 6% market penetration target, establish brand at 5+ Polish dental universities.
2027 — Scale to 50% LDEK market penetration (~900 active subscribers), begin LEK content development, achieve annual revenue run-rate exceeding 1M PLN.
2028 — Launch LEK preparation product, initiate B2G institutional sales, begin clinical simulation module R&D.
2029-2030 — Domestic MedEdTech leadership across LDEK and LEK segments, evaluate CEE market expansion (Czech Republic, Slovakia).


================================================================
22. How mature is your product and what traction have you achieved so far?
================================================================

Product maturity: fully operational, monetized SaaS in production

Zenit Labs is past the MVP stage. Valkyria is a live, revenue-generating SaaS platform in continuous production since early 2026. The current platform includes: a comprehensive question bank covering all major preclinical subjects (biochemistry, physiology, microbiology, molecular biology, biophysics, biology/genetics); the ANTARES explanation engine; spaced repetition scheduling; Pareto-based content prioritization; individual performance analytics dashboard; gamification layer (XP, streaks, leaderboards, 1v1 duels); ADHD-friendly UX; and Stripe-integrated payment infrastructure with automated subscription management. The product is maintained on a weekly release cycle.

Traction — all figures documented, Stripe-verifiable, and auditable

444 active users across Year 1 and Year 2 dental and medical students at the Medical University of Silesia.

236 paid subscriptions processed through Stripe — these are students who paid for the product with their own money.

790,000+ answers processed, generating a granular behavioral dataset on student learning patterns, knowledge gaps, and engagement rhythms.

28,500 tests completed, representing approximately 9,000 hours of active study time.

97% of Year 1 and 99% of Year 2 dental students at our launch university are active users — complete cohort penetration, achieved organically with zero paid marketing.

First-attempt biochemistry pass rate: from 60% to 97% (1 failure out of 118 students) in a single academic year, under identical examination conditions and grading standards. We acknowledge this is a single-cohort comparison and multiple factors can influence exam outcomes, but the magnitude and timing of improvement are strongly suggestive of a meaningful causal relationship with platform adoption.

Launch cost: 3,100 PLN. Marketing spend: 0 PLN. Break-even: achieved within the first month.

Distribution model: 15 student ambassadors, 182 activated referral codes, CAC under 4 PLN per paying user.

Revenue

Total pilot net revenue: 4,707 PLN, generated entirely within the Medical University of Silesia ecosystem. International revenue not applicable at current stage — expansion roadmap targets the Polish national market through 2027.

Financial context

Pre-seed funding need: 291,000 PLN (April-August 2026). Budget: approximately 125,000 PLN for product and technology, 95,000 PLN for content creation and expert validation, 50,000 PLN for team and operations, and the remainder for growth activities. AccelBoost's grant of up to 400,000 PLN would fully cover this and provide additional runway for accelerated development during the IPA period.

Recognition

Semifinalist in EEC Startup Challenge 2026 (top 80 startups in Poland). No prior acceleration programs — AccelBoost is our first formal application, made at the point where we have sufficient traction to extract maximum value from the program's resources and the Aigorithmics collaboration.


================================================================
PROPOSED COLLABORATION WITH AIGORITHMICS SP. Z O.O.
================================================================

The alignment between Zenit Labs and Aigorithmics' stated needs is detailed in our response to Question 14. This section focuses on the practical structure of the proposed collaboration.

What Zenit Labs brings:

A live, high-volume educational dataset — 790,000+ learner interactions, each tagged with granular metadata: student identifier, question identifier, subject, topic, subtopic, accuracy, selected distractor, response time, attempt number, session timestamp, session duration, and cumulative performance trajectory. This dataset grows by approximately 5,000-8,000 new data points daily.

A proven deployment environment — 444 active users generating real-time behavioral data. ML model outputs can be validated against actual exam results within a single academic semester — no simulations, no synthetic data, just real students taking real exams.

ANTARES — a working AI engine designed for ML enhancement. Currently heuristic-driven (rule-based content prioritization, static forgetting-curve parameters, manually curated templates), but architecturally designed to support integration of ML-driven decision layers.

Deep domain expertise in medical education — ensuring ML model outputs are clinically meaningful and educationally valid.

What Aigorithmics brings:

ML/deep learning capabilities for predictive models on educational behavioral data. Anomaly detection expertise applicable to learning pattern analysis (identifying disengagement signals, predicting exam failure weeks in advance, flagging confusing content). Predictive analytics experience from pharma/telecom/energy verticals. Engineering capacity to scale ANTARES to a fully data-driven adaptive engine.

Proposed IPA structure (6-month AccelBoost acceleration):

Phase 1 — Product Development (months 1-3): Integrate Aigorithmics' ML pipeline with Zenit Labs' data infrastructure. Build predictive models for three use cases: (a) individual student pass/fail probability based on platform activity patterns; (b) personalized review scheduling optimized to each learner's measured retention curve; (c) automated weak-point detection with ML-generated study path recommendations. Deliverable: working ML models validated against historical data, integrated into staging environment.

Phase 2 — Product Testing / PoC (months 4-6): Deploy the ML-enhanced ANTARES engine to a live LDEK cohort (September 2026 exam session). Measure: prediction accuracy vs. actual outcomes, engagement impact, exam pass rate delta vs. control group. Deliverable: documented PoC with quantified improvements, publishable case study, production-ready ML integration.

Mutual value: Aigorithmics gains a documented entry into the educational AI vertical ($20B+ projected globally by 2027) with quantified outcomes. Zenit Labs gains a technical moat — a predictive learning engine requiring both our dataset and their ML expertise, which no competitor can replicate quickly.


================================================================
23. Who are the founders and key team members? What is their background and experience, especially related to the startup operating area?
================================================================

Milosz Krysiak — CEO and Founder

I built Zenit Labs because I've spent the last decade at the intersection of the three domains this company requires: medical education, technology product management, and entrepreneurship. Not sequentially — simultaneously and cumulatively.

Medical education: I am currently a fourth-year medical student at the Medical University of Wroclaw, and simultaneously a second-year dental student at the Medical University of Silesia in Zabrze, where I also serve as class president for my cohort. That's eight years of continuous enrollment in medical education across two universities and two disciplines — medicine and dentistry. I am also in my third year of a management degree at the Kozminski University in Warsaw (ranked among the top business schools in Central Europe). In 2024, I completed a postgraduate program in Digital Economy and Marketing Technologies at Audencia Business School in Nantes, France. This combination gives me a product perspective that no purely technical or purely medical founder could have: I understand medical education from the inside as an active student, I understand business from formal training and practical experience, and I understand digital product strategy from a European business school qualification.

Technology and product management: Before returning to dentistry, I spent four years as a Project Manager in the IT industry. At Capgemini (2022-2024), I led two international development teams (20+ people total) on cloud infrastructure projects for BMW Group and VW Group clients, specifically the myBMW and myAudi platforms. I implemented agile workflows (Scrum/Kanban) that increased team efficiency by 40%. I managed scope, schedule, risk, and budget on a project covered by a 5-year service agreement won through a competitive tender process I directly contributed to. Before Capgemini, at GRANTS.CAPITAL (2020-2022), I led grant application projects for SMEs and startups, securing a total of 8.5 million PLN in non-dilutive funding from PARP and NCBiR programs. I managed a team of 4 analysts and ran strategic workshops with clients to transform their ideas into funded projects. One of the projects I led — developing novel carbon-based COVID-19 sorbents — was featured in Puls Biznesu.

Entrepreneurship: I founded my first company, POZlab, at age 18 in 2015 and ran it for 7 years. POZlab was an IT services company specializing in mobile applications, websites, and brand strategy. We served over 70 clients across various industries. I was responsible for everything: business development, sales, team recruitment and scaling, project management, UX supervision, quality assurance, financial management, and client relationships. This experience — building and scaling a business from zero, managing P&L, hiring and leading teams, and delivering products end-to-end for paying clients — is the operational foundation on which Zenit Labs is built. The difference is that this time, I'm building a product for a market I know from the inside out.

Additional context: I am a finalist of the Polish National Olympiad of Ecological Knowledge (XXIX edition). Through the Zwolnieni z Teorii program, I led a civic project ("We Are The City") that was recognized as the best public space transformation project in Poland in two categories, under the honorary patronage of the President of the Republic of Poland. I speak six languages (Polish native, English C1, German B2, Russian A2, Swedish A2, French A1) and have visited 57 countries across 5 continents. I hold a Scrum Fundamentals certification and Project Management certifications from PMI.

What I bring to Zenit Labs specifically: I am simultaneously the product visionary, the technical architect (designing learning algorithms and platform logic), the content strategist (building the ANTARES explanation framework), the brand designer (I created the entire visual identity), and the primary business development lead. This breadth is unusual and it's the reason we were able to launch a validated, monetized product with a 3,100 PLN budget and zero external funding. I know how to build products, I know how to build teams, I know how to acquire customers without spending money, and I know the medical education market from eight years of being a student inside it.

Founder-market fit is the term investors use. What it means in practice is that I wake up every morning, go to the same lectures and clinics as my customers, hear their problems firsthand, and come home to build the product that solves them. No market research report can replicate that feedback loop.


Dariusz Leszega — CFO, Head of HR, Content Creator and Validator

Dariusz is a second-year dental student at the Medical University of Silesia and operates across three critical functions: financial planning and resource optimization, team building and talent management, and content creation and validation.

His path to this role was deliberate. After graduating with a director's distinction from one of Krakow's top high schools, he took a planned gap year before medical school — not to travel, but to work. He spent that year as a personal data manager and patient coordinator at a newly opened dental practice, where he gained hands-on experience in clinical workflow optimization, patient communication, and the day-to-day operations of a dental business. This practical exposure to how dental practices actually run — the staffing challenges, the patient flow, the regulatory requirements, the economics — gives him a perspective on our market that goes beyond the student experience.

Before joining Zenit Labs, Dariusz built a track record as a private tutor in science subjects, developing the pedagogical instincts that now inform his content creation work. He was actively involved in student government leadership throughout high school, building the organizational and interpersonal skills he now applies to managing our ambassador network, negotiating partnerships, and maintaining team morale across a founding team that is simultaneously running a startup and completing demanding medical studies.

Within the company, Dariusz manages financial planning and budget control, leads ambassador recruitment and relationship management (our primary distribution channel), and co-creates and validates educational content for the platform. His interpersonal strengths are a genuine asset — building a startup inside a student community requires constant relationship management with ambassadors, classmates who are also customers, and faculty whose endorsement lends legitimacy. Our near-complete cohort penetration at the Medical University of Silesia is in significant part a result of his work building and maintaining trust within the student body.


Katarzyna Drobny — Content Validator, Quality Assurance Lead

Katarzyna is a second-year dental student at the Medical University of Silesia and the person responsible for ensuring that every piece of content on our platform meets the highest scientific standard. Her role is binary: if a question, explanation, or mechanism description doesn't hold up against current medical literature, it doesn't ship.

Her qualifications for this role are specific: outstanding academic results (consistently among the top performers in her cohort), thousands of hours of experience as a private tutor in mathematics and science (training her to think about knowledge from the learner's perspective — what's confusing, what's commonly misunderstood, where do students consistently make the same errors), and awards from mathematics competitions. She is also a Polish Champion in futsal — which reflects competitive discipline, strategic thinking under pressure, and team coordination that she brings to the content validation process.

Within the student community, Katarzyna serves as an academic leader — her reputation for precision and reliability is one of the reasons classmates trust the platform's content. In medical education, content trust is the product. Students won't use a platform if they suspect the explanations might be wrong. Katarzyna's rigorous, source-verified validation process is what guarantees that trust.


Laura Szelest — UI/UX Designer and Content Validator

Laura combines two backgrounds that rarely coexist: she studies dentistry at the Medical University of Silesia and has studied psychology at the Jagiellonian University (Poland's top-ranked university). This dual training in medical science and behavioral psychology makes her uniquely qualified to design learning interfaces that work — not because they look good, but because they're grounded in how human attention, motivation, and decision-making actually function under stress.

Her psychology background translates directly into our product's ADHD-friendly UX philosophy. She understands cognitive load theory, attentional regulation, and the specific interface design patterns that support sustained engagement in exhausted, overstimulated users. When we say our UX is "designed for the actual cognitive state of students in exam season," Laura is the person who translated that principle into concrete design decisions: information hierarchy, visual schema structures, interaction flow, and the elimination of cognitive noise at every touchpoint.

Her creative portfolio includes artistic works exhibited in schools and libraries in Krakow, and she won the 7th Krakow English Language Competition in 2019 with an original artistic presentation. Within the company, she serves the dual function of UI/UX designer and content validator — scientific rigor in the content layer and behavioral science in the presentation layer.


Team composition and what it means for the Aigorithmics collaboration

A fair question about our team is: where's the engineering depth? We are a founding team of medical students with strong product, business, and content capabilities — but our technical stack is currently maintained primarily by the CEO (who has 9 years of IT industry experience but is not a full-stack developer by training) with support from a part-time developer/DevOps contractor.

This is precisely where the Aigorithmics partnership creates mutual value. We bring the domain expertise, the live product, the behavioral dataset, and the validated market position. Aigorithmics brings the ML engineering capability, the data science infrastructure, and the technical depth to evolve ANTARES from a heuristic-driven system into a predictive, adaptive engine. The AccelBoost grant also enables us to expand our technical team — our budget includes a dedicated developer/DevOps hire from June 2026 and our 18-month plan includes scaling the engineering function as revenue grows.

The team's strength is that we have the exact combination of skills required to build, validate, and distribute a medical education product — domain knowledge, product management experience, content creation capability, pedagogical insight, UX design grounded in behavioral science, and a distribution network built on authentic peer relationships. The technical engineering gap is the piece we're solving through the Aigorithmics collaboration and the AccelBoost grant — and it's the right piece to solve externally, because domain expertise and founder-market fit are the things you cannot hire for or outsource.
