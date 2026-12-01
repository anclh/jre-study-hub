/* Short, case-specific checks. Answers and explanations stay outside the Data File. */
window.Q1_QUICK_CHECKS = {
  "housing-land-2026-11-09": [
    {type: "choice", question: "Document A: what is the clearest supply-delivery problem?", options: ["Only 54% of the planned units are on sites with funded enabling works underway.", "The waiting time is already 5.8 years, so every planned unit is ready to build.", "Modular construction will remove the need for site works."], answer: 0, explain: "The 54% figure identifies a readiness gap in the pipeline. The 5.8-year wait shows why that gap matters; it does not prove the cause by itself."},
    {type: "choice", question: "Which cost comparison fits the Treasury condition?", options: ["Option 1's $1.1 billion a year fits the $150 million recurrent cap.", "Option 2's $4.6 billion capital cost can be treated as $4.6 billion recurrent.", "Option 3's $118 million a year is below the $150 million recurrent cap; its $70 million setup cost is separate."], answer: 2, explain: "Compare recurrent spending with the recurrent cap. Keep Option 3's one-off setup cost separate."},
    {type: "blank", question: "Complete the analysis: Drainage, road access and utilities account for 61% of site-programme ____ in three growth districts.", answers: ["slippage", "delays"], model: "slippage", explain: "Use the figure to diagnose a delivery bottleneck; then explain how it could delay completed homes."}
  ],
  "mental-health-2026-10-26": [
    {type: "choice", question: "Which pair gives two distinct problems?", options: ["The specialist wait is long; the specialist wait is 68 weeks.", "Specialist capacity lags demand; community and school pathways have uneven access and weak escalation.", "Private sessions cost $800–1,500; specialist care is expensive."], answer: 1, explain: "The two problems separate capacity from access and escalation. A number and its restatement are not separate problems."},
    {type: "choice", question: "Can full Option 1 and full Option 3 be called a package below $200 million recurrent?", options: ["Yes; Option 3's $90 million capital spend replaces its recurrent cost.", "No; $140 million plus $95 million is about $235 million a year when Option 3 is fully staffed.", "Yes; Treasury's $120–160 million preference is an extra grant."], answer: 1, explain: "Combine known recurrent costs for the same period: $140 million + $95 million ≈ $235 million. The $90 million platform cost is capital."},
    {type: "blank", question: "The Alliance asks for high-risk youth to be escalated to HA within ____ days.", answers: ["14", "fourteen"], model: "14", explain: "Document C calls for a 14-day high-risk pathway. The answer is a requested standard, not proof it is already achieved."}
  ],
  "elderly-care-2026-10-28": [
    {type: "choice", question: "Which evidence best supports a daily community-care capacity problem?", options: ["CCS and home care cover about 41% of assessed frail elders still at home who meet the stated dependency criteria.", "About 62% of primary carers are family members, so residential care is unnecessary.", "A 48-month residential wait proves that every older person needs a care-home place."], answer: 0, explain: "The 41% coverage figure directly concerns eligible people living at home. Avoid extending a figure beyond its defined group."},
    {type: "choice", question: "What is the strongest limitation of Option 3 on its own?", options: ["Its carer allowance is $900 million a year.", "It does not create enough routine daily community-care hours.", "It has no emergency respite pathway."], answer: 1, explain: "Option 3 helps discharge and respite, but the Data File explicitly says it does not add enough daily community-care hours."},
    {type: "blank", question: "Document G reports that only ____% of districts have a written emergency respite protocol.", answers: ["44"], model: "44", explain: "The 44% figure supports a separate coordination and emergency-respite gap."}
  ],
  "health-data-incident-recovery-2026-12-01": [
    {type: "choice", question: "What can the reviewed access logs establish?", options: ["No abnormal activity was found in the logs reviewed; the full incident scope remains unresolved.", "All access paths are secure and the incident is closed.", "The clinic can reconnect because the contact database has no direct link."], answer: 0, explain: "The reviewed logs provide limited reassurance. The missing inventory and privileged-account logs leave an assurance gap."},
    {type: "choice", question: "Which statement uses the appointment figures correctly?", options: ["60 of all clinic appointments were rearranged.", "60 of 240 appointments requiring external records were rearranged in the first five working days.", "The 18 duplicate requests prove 18 medication errors."], answer: 1, explain: "Keep the denominator and observation period. Duplicate requests are not confirmed medication errors."},
    {type: "blank", question: "Option 2 costs $1.05 million within an eight-week ceiling of $1.2 million, leaving $____ million unallocated.", answers: ["0.15", ".15"], model: "0.15", explain: "Subtract 1.05 from 1.20. This is unallocated headroom, not automatic authority for further spending."}
  ]
};

window.Q1_PLANNING_CHECKS = {
  "housing-land-2026-11-09": {
    sort: [
      {type: "choice", question: "Which item in Document A should be dropped as noise when sorting?", options: ["The 13% shortage in experienced site supervisors.", "The annual interdepartmental spring reception planned for April.", "The 6.2-year average time from site identification to works-ready status."], answer: 1, explain: "The spring reception has no bearing on housing land delivery or options. Drop distractors during the 0–5 minute sort."},
      {type: "blank", question: "Treasury caps new recurrent housing-delivery support at $____ million a year.", answers: ["150"], model: "150", explain: "Note the binding $150 million recurrent ceiling early so you can test every option against it."}
    ],
    problems: [
      {type: "choice", question: "Which pair of problems avoids overlap?", options: ["P1: Unready sites delay planned supply (only 54% have funded enabling works); P2: Fragmented site preparation (61% slippage in drainage/access/utilities) and a 13% supervisor shortage.", "P1: Waiting time is 5.8 years; P2: Waiting time rose from 4.9 years.", "P1: Option 1 costs $1.1 billion; P2: Option 2 takes 7–9 years."], answer: 0, explain: "P1 diagnoses the pipeline readiness gap; P2 diagnoses fragmented works sequencing and thin supervision. Option limits belong in Step 3, not Problems."},
      {type: "blank", question: "Implication: If enabling works keep slipping, public-housing waiting times (already ____ years) may lengthen further and weaken public confidence.", answers: ["5.8"], model: "5.8", explain: "Link the readiness gap directly to household hardship and public confidence in announced supply."}
    ],
    options: [
      {type: "choice", question: "How should you address the Small Builders’ Federation’s objection inline under Option 3?", options: ["Ignore it because Option 3 is within budget.", "Require standard designs, independent inspection and a formal change-control gate before each site award.", "Switch to Option 2 instead."], answer: 1, explain: "Address the strongest objection inside the preferred option’s paragraph with concrete quality and change-control safeguards."},
      {type: "blank", question: "Option 3 requires $____ million in setup funding and $118 million a year in recurrent coordination and assurance costs.", answers: ["70"], model: "70", explain: "Keep one-off setup ($70M) separate from annual recurrent spending ($118M), which fits under the $150M cap."}
    ],
    recommend: [
      {type: "choice", question: "Which delivery detail best covers Who, When/Pilot and KPIs?", options: ["Housing and Development Bureau leads with Transport, Drainage and Utility departments; 2-district pilot within 9 months; review at 12 months on milestones, units completed and defect rates.", "Launch city-wide immediately with no review date.", "Let contractors set their own inspection standards and report annually."], answer: 0, explain: "Strong recommendations name the lead bureau, partner departments, pilot scope/timeline, budget cap and measurable KPIs."},
      {type: "blank", question: "Publish quarterly enabling-work milestones, schedule variance, units completed and inspection ____ rates.", answers: ["defect", "defects"], model: "defect", explain: "Including inspection defect rates directly monitors the modular quality risk raised in Document C."}
    ]
  },
  "mental-health-2026-10-26": {
    sort: [
      {type: "choice", question: "Who is your audience in this Data File?", options: ["Senior management of the Labour and Welfare Bureau.", "The Education Bureau’s curriculum committee.", "The Chamber of Private Clinics."], answer: 0, explain: "Always lock in Role (AO, LWB), Audience (senior management) and Task in the first minute."},
      {type: "blank", question: "Non-urgent youth specialist psychiatric waiting time rose from 42 weeks (2022) to ____ weeks (2025).", answers: ["68"], model: "68", explain: "Record the trend (42 → 68 weeks) alongside the 6% growth in staffed sessions to show demand outpacing capacity."}
    ],
    problems: [
      {type: "choice", question: "Which implication best follows from 11–18 week NGO waits and 1:800+ school counsellor ratios?", options: ["Mild cases may deteriorate before receiving support, driving up emergency department attendances (+24%).", "All schools should close their counselling rooms.", "Private clinics will lower their fees automatically."], answer: 0, explain: "Connect strained early/community support to downstream deterioration and acute hospital pressure."},
      {type: "blank", question: "NGO community counselling median waits are 11 weeks in urban districts and ____ weeks in new towns.", answers: ["18"], model: "18", explain: "The urban vs new-town gap (11 vs 18 weeks) shows uneven community access."}
    ],
    options: [
      {type: "choice", question: "What is the main weakness of relying on digital-only stepped care for moderate/severe cases?", options: ["The Youth Mental Health Alliance warns it dumps severe cases onto overloaded NGOs without clinical backup.", "It costs more than building four new HA clinics.", "It takes 10 years to launch."], answer: 0, explain: "Digital stepped care fits mild cases; moderate/severe cases need clinical backup and a 14-day HA escalation pathway."},
      {type: "blank", question: "Treasury prefers POS expansion of $120–160 million recurrent and wants new recurrent add-ons kept below $____ million.", answers: ["200"], model: "200", explain: "Check combined recurrent costs against the $200M threshold; keep one-off capital separate."}
    ],
    recommend: [
      {type: "choice", question: "Which safeguard directly addresses the Chamber of Private Clinics’ concern about uneven NGO standards?", options: ["Pair POS expansion with quality audits and published unit costs and outcomes.", "Remove all NGO contracts.", "Stop tracking waiting times."], answer: 0, explain: "Quality audits and published outcomes answer both the private clinics’ quality concern and Treasury’s value-for-money condition."},
      {type: "blank", question: "Establish a clear escalation pathway from schools and NGOs into HA within ____ days for high-risk youth.", answers: ["14", "fourteen"], model: "14", explain: "Specify the 14-day high-risk escalation standard as a concrete delivery safeguard."}
    ]
  },
  "elderly-care-2026-10-28": {
    sort: [
      {type: "choice", question: "Which figure shows the scale of residential care pressure?", options: ["Median wait for subsidised ordinary care-and-attention RCHE places rose from 37 to 48 months.", "Day care utilisation is 41%.", "Private RCHE fees are $1,000 a month."], answer: 0, explain: "Keep figures attached to the right service: 48 months is ordinary RCHE; 41% is CCS/IHCS home coverage."},
      {type: "blank", question: "Emergency hospital admissions among community-dwelling frail elders tagged ‘care breakdown’ rose ____% (2023→2025).", answers: ["17"], model: "17", explain: "The +17% care-breakdown admissions figure is strong evidence of downstream hospital impact."}
    ],
    problems: [
      {type: "choice", question: "Which pair gives two distinct, non-overlapping problems?", options: ["P1: Insufficient daily community-care capacity (41% coverage; evening slots full in 7 districts); P2: Weak carer support and emergency respite (<0.4 night/carer-month; only 44% of districts have a written protocol).", "P1: RCHE wait is 48 months; P2: Nursing-home wait is 52 months.", "P1: 62% of carers are family; P2: Population 65+ is growing."], answer: 0, explain: "Separate routine daily community-care capacity (P1) from carer burnout and emergency respite gaps (P2)."},
      {type: "blank", question: "About ____% of primary carers of frail elders report cutting paid work hours.", answers: ["29"], model: "29", explain: "Use the 29% figure to show economic and household implications of weak carer support."}
    ],
    options: [
      {type: "choice", question: "Why is residential-only expansion insufficient as the sole answer?", options: ["New residential blocks take years to build and do not relieve immediate evening home-care or carer-respite shortfalls.", "It is free of charge.", "It removes the need for day care."], answer: 0, explain: "Compare lead time and problem-fit: residential blocks have long lead times and do not fix daily home-care gaps now."},
      {type: "blank", question: "The Alliance calls for a ____-day emergency respite pathway when carers are hospitalised or collapse.", answers: ["14", "fourteen"], model: "14", explain: "Include a costed emergency respite pathway as a complementary measure."}
    ],
    recommend: [
      {type: "choice", question: "Which package best matches both problems?", options: ["Lead with expanded community care / POS with evening and weekend slots, plus a costed district emergency-respite protocol.", "Fund only new residential blocks with no community support.", "Offer slogans without accredited provider capacity."], answer: 0, explain: "Core measure addresses daily community care (P1); costed respite protocol addresses carer breakdown (P2)."},
      {type: "blank", question: "Monitor CCS/IHCS coverage, day-care waiting times, carer respite nights and care-breakdown ____ admissions.", answers: ["hospital", "emergency", "emergency hospital"], model: "hospital", explain: "Tracking care-breakdown hospital admissions tests whether community care is preventing acute crises."}
    ]
  },
  "health-data-incident-recovery-2026-12-01": {
    sort: [
      {type: "choice", question: "What is the resource ceiling and period in Document C?", options: ["Up to $1.2 million for an eight-week response (not an annual cost).", "Up to $1.2 million a year permanently.", "Unlimited funding if reconnection happens in two days."], answer: 0, explain: "Always note both the dollar ceiling ($1.2M) and the exact period (eight weeks)."},
      {type: "blank", question: "During the first five working days, ____ of 240 appointments requiring external records were rearranged.", answers: ["60"], model: "60", explain: "Keep the exact denominator (240 appointments requiring external records) and period (first five working days)."}
    ],
    problems: [
      {type: "choice", question: "Which two problems are distinct and faithful to Document A?", options: ["P1: Unresolved security assurance gap (missing system inventory and privileged-account logs); P2: Continuity-of-care disruption during suspension (60 of 240 appointments rearranged; 18 duplicate requests).", "P1: All access paths are confirmed hacked; P2: 18 medication errors occurred.", "P1: Option 1 is cheap; P2: Option 3 is slow."], answer: 0, explain: "Do not overstate evidence: logs show no abnormal activity so far, and 18 duplicate requests are not confirmed medication errors."},
      {type: "blank", question: "The clinic has not yet supplied a complete system ____ or its privileged-account access logs.", answers: ["inventory"], model: "inventory", explain: "The missing inventory and privileged-account logs explain why a clean log review alone cannot prove security."}
    ],
    options: [
      {type: "choice", question: "Why is Option 2 preferred over Option 1 and Option 3?", options: ["Option 1 reconnects before missing security evidence arrives; Option 3 funds no boundary checks; Option 2 funds both independent checks and assisted continuity within the $1.2M ceiling ($1.05M).", "Option 2 guarantees reconnection in two days.", "Option 2 is the cheapest option."], answer: 0, explain: "Option 2 balances security assurance and continuity of care within the $1.2M eight-week ceiling, with no guaranteed reconnection date."},
      {type: "blank", question: "Option 2 costs $____ million for the eight-week period, within the $1.2 million ceiling.", answers: ["1.05"], model: "1.05", explain: "State the exact cost ($1.05M) and show it fits within the $1.2M eight-week ceiling."}
    ],
    recommend: [
      {type: "choice", question: "Which safeguard addresses clinical leads’ concern about sending full records via personal email?", options: ["Provide a secure assisted record-request channel supplying verified medication and allergy details where clinically necessary.", "Allow staff to email full records from personal accounts temporarily.", "Stop all record sharing permanently."], answer: 0, explain: "A secure assisted channel protects patient confidentiality while maintaining safe clinical continuity."},
      {type: "blank", question: "Retain suspension until written ____ criteria are met, then assess minimum necessary functions for staged reconnection.", answers: ["acceptance"], model: "acceptance", explain: "Evidence-based written acceptance criteria prevent premature reconnection."}
    ]
  }
};
