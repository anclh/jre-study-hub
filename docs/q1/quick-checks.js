/* Short, case-specific checks. Answers and explanations stay outside the Data File. */
window.Q1_QUICK_CHECKS = {
  "housing-land-2026-11-09": [
    {
      "type": "choice",
      "question": "Document A: what is the clearest supply-delivery problem?",
      "options": [
        "Only 54% of the planned units are on sites with funded enabling works underway.",
        "The waiting time is already 5.8 years, so every planned unit is ready to build.",
        "Modular construction will remove the need for site works."
      ],
      "answer": 0,
      "explain": "The 54% figure identifies a readiness gap in the pipeline. The 5.8-year wait shows why that gap matters; it does not prove the cause by itself."
    },
    {
      "type": "choice",
      "question": "Which cost comparison fits the Treasury condition?",
      "options": [
        "Option 1's $1.1 billion a year fits the $150 million recurrent cap.",
        "Option 2's $4.6 billion capital cost can be treated as $4.6 billion recurrent.",
        "Option 3's $118 million a year is below the $150 million recurrent cap; its $70 million setup cost is separate."
      ],
      "answer": 2,
      "explain": "Compare recurrent spending with the recurrent cap. Keep Option 3's one-off setup cost separate."
    },
    {
      "type": "blank",
      "question": "Complete the analysis: Drainage, road access and utilities account for 61% of site-programme ____ in three growth districts.",
      "answers": [
        "slippage",
        "delays"
      ],
      "model": "slippage",
      "explain": "Use the figure to diagnose a delivery bottleneck; then explain how it could delay completed homes."
    }
  ],
  "mental-health-2026-10-26": [
    {
      "type": "choice",
      "question": "Which pair gives two distinct problems?",
      "options": [
        "The specialist wait is long; the specialist wait is 68 weeks.",
        "Specialist capacity lags demand; community and school pathways have uneven access and weak escalation.",
        "Private sessions cost $800–1,500; specialist care is expensive."
      ],
      "answer": 1,
      "explain": "The two problems separate capacity from access and escalation. A number and its restatement are not separate problems."
    },
    {
      "type": "choice",
      "question": "Can full Option 1 and full Option 3 be called a package below $200 million recurrent?",
      "options": [
        "Yes; Option 3's $90 million capital spend replaces its recurrent cost.",
        "No; $140 million plus $95 million is about $235 million a year when Option 3 is fully staffed.",
        "Yes; Treasury's $120–160 million preference is an extra grant."
      ],
      "answer": 1,
      "explain": "Combine known recurrent costs for the same period: $140 million + $95 million ≈ $235 million. The $90 million platform cost is capital."
    },
    {
      "type": "blank",
      "question": "The Alliance asks for high-risk youth to be escalated to HA within ____ days.",
      "answers": [
        "14",
        "fourteen"
      ],
      "model": "14",
      "explain": "Document C calls for a 14-day high-risk pathway. The answer is a requested standard, not proof it is already achieved."
    }
  ],
  "elderly-care-2026-10-28": [
    {
      "type": "choice",
      "question": "Which evidence best supports a daily community-care capacity problem?",
      "options": [
        "CCS and home care cover about 41% of assessed frail elders still at home who meet the stated dependency criteria.",
        "About 62% of primary carers are family members, so residential care is unnecessary.",
        "A 48-month residential wait proves that every older person needs a care-home place."
      ],
      "answer": 0,
      "explain": "The 41% coverage figure directly concerns eligible people living at home. Avoid extending a figure beyond its defined group."
    },
    {
      "type": "choice",
      "question": "What is the strongest limitation of Option 3 on its own?",
      "options": [
        "Its carer allowance is $900 million a year.",
        "It does not create enough routine daily community-care hours.",
        "It has no emergency respite pathway."
      ],
      "answer": 1,
      "explain": "Option 3 helps discharge and respite, but the Data File explicitly says it does not add enough daily community-care hours."
    },
    {
      "type": "blank",
      "question": "Document G reports that only ____% of districts have a written emergency respite protocol.",
      "answers": [
        "44"
      ],
      "model": "44",
      "explain": "The 44% figure supports a separate coordination and emergency-respite gap."
    }
  ],
  "health-data-incident-recovery-2026-12-01": [
    {
      "type": "choice",
      "question": "What can the reviewed access logs establish?",
      "options": [
        "No abnormal activity was found in the logs reviewed; the full incident scope remains unresolved.",
        "All access paths are secure and the incident is closed.",
        "The clinic can reconnect because the contact database has no direct link."
      ],
      "answer": 0,
      "explain": "The reviewed logs provide limited reassurance. The missing inventory and privileged-account logs leave an assurance gap."
    },
    {
      "type": "choice",
      "question": "Which statement uses the appointment figures correctly?",
      "options": [
        "60 of all clinic appointments were rearranged.",
        "60 of 240 appointments requiring external records were rearranged in the first five working days.",
        "The 18 duplicate requests prove 18 medication errors."
      ],
      "answer": 1,
      "explain": "Keep the denominator and observation period. Duplicate requests are not confirmed medication errors."
    },
    {
      "type": "blank",
      "question": "Option 2 costs $1.05 million within an eight-week ceiling of $1.2 million, leaving $____ million unallocated.",
      "answers": [
        "0.15",
        ".15"
      ],
      "model": "0.15",
      "explain": "Subtract 1.05 from 1.20. This is unallocated headroom, not automatic authority for further spending."
    }
  ]
};

window.Q1_PLANNING_CHECKS = {
  "housing-land-2026-11-09": {
    "sort": [
      {
        "type": "choice",
        "question": "[Role / Audience / Task] Who are you writing to, and what decision is needed?",
        "options": [
          "Interdepartmental Task Group on Housing Delivery — recommend how to turn housing sites into deliverable supply.",
          "Small Builders’ Federation — negotiate private tender prices.",
          "Treasury Branch — request an unlimited rent subsidy."
        ],
        "answer": 0,
        "explain": "Lock in Role (AO, Housing and Development Bureau), Audience (Interdepartmental Task Group) and Task in the first minute."
      },
      {
        "type": "blank",
        "question": "[P1 / P2] Of 42,000 units scheduled over five years, only ____% are on sites with funded enabling works underway.",
        "answers": [
          "54"
        ],
        "model": "54",
        "explain": "Circle the key pipeline readiness figure (54%) for P1 alongside the 5.8-year wait and 61% slippage / 13% supervisor shortage for P2."
      },
      {
        "type": "choice",
        "question": "[Options] Which summary of the three options is accurate?",
        "options": [
          "O1: $1.1B/yr recurrent, adds no homes; O2: $4.6B capital, 7–9 yrs, 260 staff; O3: $70M setup + $118M/yr, 2-district pilot in 9 months.",
          "O1: $118M/yr; O2: 9 months; O3: $4.6B capital.",
          "All three options deliver homes within 9 months."
        ],
        "answer": 0,
        "explain": "Keep each option’s benefit, cost and lead time distinct during the 0–5 minute sort."
      },
      {
        "type": "blank",
        "question": "[Objections / Constraints] Treasury caps new recurrent housing-delivery support at $____ million a year.",
        "answers": [
          "150"
        ],
        "model": "150",
        "explain": "Note the binding $150M recurrent ceiling and the Small Builders’ Federation’s concern over post-tender design changes and uneven inspection standards."
      },
      {
        "type": "choice",
        "question": "[Delivery] Which item in Document A should be dropped as noise when sorting?",
        "options": [
          "The 13% shortage in experienced site supervisors.",
          "The annual interdepartmental spring reception planned for April.",
          "The 6.2-year average time from site identification to works-ready status."
        ],
        "answer": 1,
        "explain": "The spring reception is unrelated to housing delivery. Drop distractors and note usable pilot/KPI hooks instead."
      }
    ],
    "problems": [
      {
        "type": "choice",
        "question": "[P1] Which statement frames Problem 1 using Evidence → Interpretation?",
        "options": [
          "Only 54% of the 42,000 scheduled units sit on sites with funded enabling works underway, showing that a sizeable share of planned supply is not yet deliverable.",
          "The waiting time is 5.8 years and applications rose 14%.",
          "Option 1 costs $1.1 billion a year."
        ],
        "answer": 0,
        "explain": "State the gap (unready sites), back it with 54% of 42,000 units, and interpret what it means for deliverable supply."
      },
      {
        "type": "blank",
        "question": "[P2] Drainage, road access and utility diversion account for ____% of site-programme slippage in three growth districts.",
        "answers": [
          "61"
        ],
        "model": "61",
        "explain": "Pair the 61% slippage with the 13% supervisor shortage to show fragmented site preparation and thin specialist capacity."
      },
      {
        "type": "choice",
        "question": "[Implication] What is the clearest system and household implication if both gaps persist?",
        "options": [
          "Public-housing waits (already 5.8 years) lengthen further, weakening public confidence while repeated redesign ties up public funds without completed homes.",
          "Contractors will voluntarily fund road and drainage works.",
          "Applications will stop rising."
        ],
        "answer": 0,
        "explain": "Link both gaps to affected households (longer waits), public funds (cost escalation/redesign) and public confidence."
      }
    ],
    "options": [
      {
        "type": "choice",
        "question": "[Criteria] Which set of criteria best drives the decision for this case?",
        "options": [
          "Units delivered (effectiveness), recurrent affordability, delivery time/manpower and build quality.",
          "Venue capacity for the spring reception.",
          "Number of press releases issued."
        ],
        "answer": 0,
        "explain": "Pick the 3–4 decisive criteria that separate the options clearly."
      },
      {
        "type": "choice",
        "question": "[Trade-off] Why do Option 1 and Option 2 fall short?",
        "options": [
          "O1 gives instant relief but costs $1.1B/yr (over the $150M cap) and adds no homes; O2 adds long-term capacity but needs $4.6B, 7–9 years and 260 extra staff.",
          "O1 takes 7–9 years; O2 adds no homes.",
          "Both O1 and O2 fit under the $150M cap."
        ],
        "answer": 0,
        "explain": "State each option’s benefit first, then its decisive limitation and why it fails the priority."
      },
      {
        "type": "choice",
        "question": "[Choice + objection] How should you address the Small Builders’ Federation’s objection inline under Option 3?",
        "options": [
          "Require standard designs, independent inspection and a formal change-control gate before each site award.",
          "Ignore it because Option 3 is within budget.",
          "Switch to Option 2 instead."
        ],
        "answer": 0,
        "explain": "Address the strongest objection inside the preferred option’s paragraph with concrete quality and change-control safeguards."
      },
      {
        "type": "blank",
        "question": "[Budget check] Option 3 requires $____ million in one-off setup funding and $118 million a year in recurrent costs (within the $150 million cap).",
        "answers": [
          "70"
        ],
        "model": "70",
        "explain": "Always separate one-off setup/capital ($70M) from annual recurrent expenditure ($118M vs $150M cap)."
      }
    ],
    "recommend": [
      {
        "type": "choice",
        "question": "[Who / When / Where] Which delivery arrangement is most concrete?",
        "options": [
          "Housing and Development Bureau leads with Transport, Drainage and Utility departments; launch a two-district pilot within 9 months on sites with funded works and clear land access.",
          "Launch city-wide immediately with no named lead.",
          "Ask applicants to coordinate utility diversions."
        ],
        "answer": 0,
        "explain": "Name the lead bureau, partner departments, pilot locations and launch timeline."
      },
      {
        "type": "choice",
        "question": "[Resources / Support] How do the core measure and complementary safeguards map to P1 and P2?",
        "options": [
          "Core enabling-works prioritisation ($70M setup, $118M/yr cap) tackles P1; named interdepartmental officers, standard modular designs and independent inspection tackle P2.",
          "Give $1,000 monthly rent credits to fix drainage delays.",
          "Hire 260 staff without Treasury approval."
        ],
        "answer": 0,
        "explain": "Map the core measure to P1 and named safeguards/coordination to P2 within the approved resource envelope."
      },
      {
        "type": "blank",
        "question": "[KPIs / Review] Publish quarterly enabling-work milestones, schedule variance, units completed and inspection ____ rates; review after 12 months.",
        "answers": [
          "defect",
          "defects"
        ],
        "model": "defect",
        "explain": "Track milestones, units completed and defect rates at the 12-month review before deciding whether to expand."
      },
      {
        "type": "choice",
        "question": "[Approval] Which closing line states clearly what Members are asked to endorse?",
        "options": [
          "Members are invited to endorse the two-district Option 3 pilot ($70 million setup; $118 million annual cap) and the 12-month review framework.",
          "Please think about housing.",
          "We will decide later without approval."
        ],
        "answer": 0,
        "explain": "End with one crisp sentence stating the exact proposal and funding parameters for endorsement."
      }
    ]
  },
  "mental-health-2026-10-26": {
    "sort": [
      {
        "type": "choice",
        "question": "[Role / Audience / Task] Who are you writing to, and what is your task?",
        "options": [
          "Senior management of the Labour and Welfare Bureau — identify two youth mental-health problems, compare options and recommend feasible measures.",
          "Education Bureau — redesign secondary school exams.",
          "Private clinics — set consultation fees."
        ],
        "answer": 0,
        "explain": "Lock in Role (AO, LWB), Audience (senior management) and Task at the start."
      },
      {
        "type": "blank",
        "question": "[P1 / P2] Non-urgent youth specialist psychiatric waiting time rose from 42 weeks (2022) to ____ weeks (2025).",
        "answers": [
          "68"
        ],
        "model": "68",
        "explain": "Pair 42 → 68 weeks with +6% staffed sessions for P1, and 11–18 week NGO waits / 1:800+ school ratios for P2."
      },
      {
        "type": "choice",
        "question": "[Options] Which summary of the floated options is accurate?",
        "options": [
          "O1: POS expansion ($140M recurrent); O2: 4 HA youth clinics ($280–320M recurrent, 3–5 yr lag); O3: digital stepped care + 120 school counsellors ($90M capital + ~$95M recurrent).",
          "O1 costs $280–320M; O2 launches in 4 weeks; O3 has no recurrent cost.",
          "All three options cost under $100M recurrent."
        ],
        "answer": 0,
        "explain": "Record capital vs recurrent costs and lead times for each option accurately."
      },
      {
        "type": "blank",
        "question": "[Objections / Constraints] Treasury prefers POS expansion of $120–160 million recurrent and wants new recurrent add-ons kept below $____ million.",
        "answers": [
          "200"
        ],
        "model": "200",
        "explain": "Note Treasury’s $200M recurrent threshold, the Alliance’s objection to digital-only severe care, and private clinics’ call for quality audits."
      },
      {
        "type": "choice",
        "question": "[Delivery] Which delivery detail from the Data File can be used directly in your recommendation?",
        "options": [
          "A 14-day escalation pathway from schools/NGOs into HA for high-risk youth, plus quality audits and published unit costs/outcomes.",
          "A 3-day universal digital-only mandate for severe cases.",
          "A spring charity gala."
        ],
        "answer": 0,
        "explain": "Scan for concrete safeguards and KPIs in the Data File (14-day escalation, quality audits, published outcomes)."
      }
    ],
    "problems": [
      {
        "type": "choice",
        "question": "[P1] Which statement best frames Problem 1?",
        "options": [
          "Specialist capacity is lagging surging demand: non-urgent youth waits rose from 42 to 68 weeks while staffed public sessions grew only 6% in four years.",
          "Private psychology sessions cost $800–1,500.",
          "The hotline received calls after exams."
        ],
        "answer": 0,
        "explain": "Connect rising demand (distress 14%→19%, school referrals +31%) to flat specialist capacity (+6%)."
      },
      {
        "type": "blank",
        "question": "[P2] NGO community counselling median waits are 11 weeks in urban districts and ____ weeks in new towns.",
        "answers": [
          "18"
        ],
        "model": "18",
        "explain": "Use the 11 vs 18 week gap and 1:800+ school counsellor ratio to show strained, uneven early/community support."
      },
      {
        "type": "choice",
        "question": "[Implication] What is the main implication of these two gaps?",
        "options": [
          "Mild cases deteriorate while waiting, pushing up youth mental-health ED attendances (+24%) and forcing families into unaffordable private care ($800–1,500/session).",
          "Schools will no longer need counsellors.",
          "HA specialist queues will clear on their own."
        ],
        "answer": 0,
        "explain": "Show the downstream impact on youth safety, families’ finances and acute hospital services."
      }
    ],
    "options": [
      {
        "type": "choice",
        "question": "[Criteria] Which criteria best separate the three options?",
        "options": [
          "Timely access/effectiveness, recurrent fiscal affordability (<$200M), specialist manpower/lead time and clinical safety.",
          "Number of apps downloaded.",
          "Office floor area."
        ],
        "answer": 0,
        "explain": "Focus on the criteria that decisively distinguish O1, O2, O3 and a scoped hybrid."
      },
      {
        "type": "choice",
        "question": "[Trade-off] What is the decisive limitation of Option 2 (4 new HA clinics)?",
        "options": [
          "High recurrent cost ($280–320M) above Treasury’s preference and a 3–5 year recruitment lag.",
          "It only serves mild cases.",
          "It has no clinical supervision."
        ],
        "answer": 0,
        "explain": "Option 2 adds specialist capacity long-term, but its cost and 3–5 year lag fail urgent demand."
      },
      {
        "type": "choice",
        "question": "[Choice + objection] How should you address the Alliance’s and private clinics’ objections inline?",
        "options": [
          "Keep moderate/severe cases on funded NGO POS with clinical backup and 14-day HA escalation (not digital-only), and enforce quality audits with published outcomes.",
          "Use digital-only care for all cases to save money.",
          "Skip audits to speed up contracts."
        ],
        "answer": 0,
        "explain": "Answer both clinical-safety and service-quality objections directly inside the preferred option section."
      },
      {
        "type": "blank",
        "question": "[Budget check] Combining full Option 1 ($140M) and full Option 3 (~$95M) totals about $____ million recurrent, exceeding the $200 million threshold.",
        "answers": [
          "235"
        ],
        "model": "235",
        "explain": "Add known recurrent costs for the same period ($140M + $95M = $235M) instead of treating O3’s $90M capital as its total cost."
      }
    ],
    "recommend": [
      {
        "type": "choice",
        "question": "[Who / When / Where] Which delivery setup is most specific?",
        "options": [
          "LWB/SWD leads district POS expansion with HA (14-day high-risk escalation) and EDB (targeted school triage), prioritising high-wait new towns first.",
          "Ask NGOs to self-fund new clinics.",
          "Wait 5 years for HA recruitment before acting."
        ],
        "answer": 0,
        "explain": "Name LWB/SWD, HA and EDB roles and target new towns where waits are longest (18 weeks)."
      },
      {
        "type": "choice",
        "question": "[Resources / Support] How should resources be scoped within Treasury’s conditions?",
        "options": [
          "Prioritise POS expansion within $120–160M recurrent; any targeted digital/school add-on must be scoped so total recurrent stays below $200M, with one-off capital kept separate.",
          "Approve full O1 + O2 + O3 simultaneously.",
          "Fund digital tools without clinical backup."
        ],
        "answer": 0,
        "explain": "Respect Treasury’s $120–160M POS preference and <$200M recurrent cap."
      },
      {
        "type": "blank",
        "question": "[KPIs / Review] Track NGO wait times, 14-day high-risk escalation compliance, ED attendances and published unit ____ at the 12-month review.",
        "answers": [
          "costs",
          "cost"
        ],
        "model": "costs",
        "explain": "Treasury explicitly requires published outcomes and unit costs to evaluate value for money."
      },
      {
        "type": "choice",
        "question": "[Approval] Which closing line clearly states the approval sought?",
        "options": [
          "Members are invited to endorse the district POS expansion package with 14-day HA escalation and quality audits, subject to keeping recurrent add-ons below $200 million.",
          "Please read the background brief.",
          "We hope waiting times improve."
        ],
        "answer": 0,
        "explain": "State the exact package, key safeguard and budget condition for endorsement."
      }
    ]
  },
  "elderly-care-2026-10-28": {
    "sort": [
      {
        "type": "choice",
        "question": "[Role / Audience / Task] What is your role and audience?",
        "options": [
          "AO in the Labour and Welfare Bureau preparing a discussion paper for senior management.",
          "Private RCHE operator writing to District Councils.",
          "Hospital nurse writing to families."
        ],
        "answer": 0,
        "explain": "Confirm Role (AO, LWB), Audience (senior management) and Task first."
      },
      {
        "type": "blank",
        "question": "[P1 / P2] CCS voucher and IHCS cover only about ____% of assessed frail elders at home meeting moderate-to-severe criteria.",
        "answers": [
          "41"
        ],
        "model": "41",
        "explain": "Circle 41% coverage and 88–94% day-care utilisation for P1; <0.4 respite nights/carer-month and 44% written protocol for P2."
      },
      {
        "type": "choice",
        "question": "[Options] Which distinction between the options is key?",
        "options": [
          "Residential blocks take years to build; community POS/vouchers expand daily care faster; respite-only packages do not add enough routine daily care hours.",
          "Residential blocks are ready in 3 months.",
          "Community vouchers eliminate all hospital admissions immediately."
        ],
        "answer": 0,
        "explain": "Separate lead time, routine daily care hours and emergency respite coverage across options."
      },
      {
        "type": "blank",
        "question": "[Objections / Constraints] Emergency hospital admissions tagged ‘care breakdown’ rose ____% (2023→2025).",
        "answers": [
          "17"
        ],
        "model": "17",
        "explain": "Note the +17% care-breakdown admissions alongside the Alliance’s objection to 6 p.m. cut-offs and rationed respite."
      },
      {
        "type": "choice",
        "question": "[Delivery] Which delivery hook from Document C strengthens your recommendation?",
        "options": [
          "Evening/weekend home-care coverage and a 14-day emergency respite pathway when carers are hospitalised or collapse.",
          "Relying on slogans to encourage ageing in place.",
          "Closing day care centres in new towns."
        ],
        "answer": 0,
        "explain": "Pull concrete delivery hooks (evening/weekend slots, 14-day emergency respite) during the sort."
      }
    ],
    "problems": [
      {
        "type": "choice",
        "question": "[P1] Which statement frames Problem 1 without overlapping P2?",
        "options": [
          "Daily community-care capacity is insufficient: CCS/IHCS cover only 41% of eligible frail elders at home, day care runs at 88–94% utilisation, and evening slots are full in 7 districts.",
          "62% of carers are family members and 29% cut work hours.",
          "Residential waits are 48 months and nursing-home waits are 52 months."
        ],
        "answer": 0,
        "explain": "Keep P1 focused on routine daily community-care capacity and access gaps."
      },
      {
        "type": "blank",
        "question": "[P2] About ____% of primary carers of frail elders report cutting paid work hours, while respite averages <0.4 night per carer-month.",
        "answers": [
          "29"
        ],
        "model": "29",
        "explain": "Keep P2 focused on carer strain and weak emergency respite (only 44% of districts have a written protocol)."
      },
      {
        "type": "choice",
        "question": "[Implication] What is the main implication for families and the public system?",
        "options": [
          "Carer burnout drives a 17% rise in care-breakdown hospital admissions, pushes families into 48-month RCHE queues, and depletes middle-income savings in 18–24 months.",
          "Private RCHE fees will fall automatically.",
          "Day care waits will disappear."
        ],
        "answer": 0,
        "explain": "Show impact on carers/families (income/savings), acute hospitals (+17% admissions) and RCHE demand."
      }
    ],
    "options": [
      {
        "type": "choice",
        "question": "[Criteria] Which criteria best evaluate the options?",
        "options": [
          "Daily care coverage (effectiveness), lead time/feasibility, fiscal sustainability and carer/evening accessibility.",
          "Building height of new blocks.",
          "Number of district meetings held."
        ],
        "answer": 0,
        "explain": "Choose criteria directly tied to ageing-in-place bottlenecks and fiscal discipline."
      },
      {
        "type": "choice",
        "question": "[Trade-off] Why is residential-only expansion or respite-only expansion inadequate on its own?",
        "options": [
          "Residential blocks take ~5 years to build; respite-only fails to create enough routine daily community-care hours.",
          "Both are free and instant.",
          "Neither serves frail elders."
        ],
        "answer": 0,
        "explain": "Show the specific trade-off of each rejected option against immediate daily care needs."
      },
      {
        "type": "choice",
        "question": "[Choice + objection] How do you address provider-supply and after-hours objections inline?",
        "options": [
          "Pair expanded CCS/POS with accredited provider onboarding, evening/weekend service slots and a costed district emergency-respite protocol.",
          "Stop accrediting providers.",
          "Keep home-care hours ending at 6 p.m."
        ],
        "answer": 0,
        "explain": "Tackle accredited-provider lag and 6 p.m. cut-offs directly inside the preferred option."
      },
      {
        "type": "blank",
        "question": "[Budget check] Any complementary emergency-respite pathway added to the core POS package must be ____ and approved before rollout.",
        "answers": [
          "costed"
        ],
        "model": "costed",
        "explain": "Never add uncosted extras; state that complementary measures must be costed and approved within the fiscal envelope."
      }
    ],
    "recommend": [
      {
        "type": "choice",
        "question": "[Who / When / Where] Which rollout plan is most actionable?",
        "options": [
          "LWB/SWD leads with accredited NGOs and HA discharge teams, prioritising the 7 districts where peak evening home-care slots are full.",
          "Wait until 2031 before expanding vouchers.",
          "Leave respite protocols to individual families."
        ],
        "answer": 0,
        "explain": "Target the 7 capacity-pinched districts first with clear SWD/NGO/HA coordination."
      },
      {
        "type": "choice",
        "question": "[Resources / Support] How do core and complementary measures cover P1 and P2?",
        "options": [
          "Expanded POS/CCS with evening and weekend hours addresses P1; a costed 14-day emergency respite protocol across all districts addresses P2.",
          "Build only residential blocks for both P1 and P2.",
          "Offer carer allowance without any service slots."
        ],
        "answer": 0,
        "explain": "Match the core measure to daily care capacity (P1) and the costed respite protocol to carer breakdown (P2)."
      },
      {
        "type": "blank",
        "question": "[KPIs / Review] Monitor CCS/IHCS coverage, day-care waits, respite nights and care-breakdown ____ admissions at the 12-month review.",
        "answers": [
          "hospital",
          "emergency",
          "emergency hospital"
        ],
        "model": "hospital",
        "explain": "Outcome KPIs (care-breakdown hospital admissions, coverage, waits) prove whether the package works."
      },
      {
        "type": "choice",
        "question": "[Approval] Which closing sentence clearly states what to endorse?",
        "options": [
          "Members are invited to endorse the phased community-care POS expansion with evening/weekend slots and a costed emergency-respite pilot, subject to a 12-month review.",
          "Please consider elderly care.",
          "We will report back someday."
        ],
        "answer": 0,
        "explain": "Close with a crisp endorsement request naming the package and review gate."
      }
    ]
  },
  "health-data-incident-recovery-2026-12-01": {
    "sort": [
      {
        "type": "choice",
        "question": "[Role / Audience / Task] Who is your audience and what must you recommend?",
        "options": [
          "Health Information Steering Committee — recommend immediate continuity arrangements and evidence-based reconnection conditions.",
          "The clinic’s marketing team — draft a press release.",
          "Hospital Authority — purchase a new contact database."
        ],
        "answer": 0,
        "explain": "Lock in Role (AO, Health Bureau), Audience (Health Information Steering Committee) and Task."
      },
      {
        "type": "blank",
        "question": "[P1 / P2] During the first five working days, ____ of 240 appointments requiring external records were rearranged.",
        "answers": [
          "60"
        ],
        "model": "60",
        "explain": "Keep the exact denominator (240 appointments requiring external records) and period (first five working days)."
      },
      {
        "type": "choice",
        "question": "[Options] Which summary of the three eight-week packages is accurate?",
        "options": [
          "O1: $0.35M, reconnect in 2 days without missing evidence; O2: $1.05M, independent checks + assisted continuity + staged reconnection; O3: $0.75M, manual handling only, no boundary checks.",
          "O1 costs $1.05M; O2 guarantees reconnection in 2 days; O3 funds independent checks.",
          "All three costs are annual recurrent figures."
        ],
        "answer": 0,
        "explain": "Note that all three are mutually exclusive eight-week packages, not annual costs."
      },
      {
        "type": "blank",
        "question": "[Objections / Constraints] The Committee’s eight-week expenditure ceiling is $____ million.",
        "answers": [
          "1.2",
          "1.20"
        ],
        "model": "1.2",
        "explain": "Note the $1.2M eight-week ceiling and the independent assessor’s warning that clean logs alone do not prove all access paths are secure."
      },
      {
        "type": "choice",
        "question": "[Delivery] Which safeguard from Document B should be built into delivery?",
        "options": [
          "One patient contact point with clear urgent-case handling, and a secure assisted channel for verified medication/allergy details (no personal email).",
          "Sending full record files via personal email.",
          "Reconnecting immediately without a rollback drill."
        ],
        "answer": 0,
        "explain": "Capture concrete operational safeguards from Patient Council and Clinical leads during the sort."
      }
    ],
    "problems": [
      {
        "type": "choice",
        "question": "[P1] Which statement frames Problem 1 faithfully to Document A?",
        "options": [
          "Security assurance remains unresolved: although reviewed logs show no abnormal activity, the clinic has not supplied a complete system inventory or privileged-account access logs.",
          "All access paths are confirmed compromised.",
          "The contact database is directly connected to the shared health record service."
        ],
        "answer": 0,
        "explain": "Distinguish ‘no abnormal activity in reviewed logs’ from ‘confirmed secure’; the missing inventory and privileged-account logs create an assurance gap."
      },
      {
        "type": "blank",
        "question": "[P2] Alongside 60 rearranged appointments, the clinic recorded ____ duplicate requests for the same patient’s records (not confirmed medication errors).",
        "answers": [
          "18"
        ],
        "model": "18",
        "explain": "Use 60/240 rearranged appointments and 18 duplicate requests accurately without overstating them as confirmed errors."
      },
      {
        "type": "choice",
        "question": "[Implication] Why is government/committee action needed?",
        "options": [
          "Premature reconnection risks compromising the shared record service, while unassisted suspension imposes travel/caring costs on patients and creates pressure for unsafe workarounds like personal email.",
          "The clinic has no incident coordinators.",
          "All 240 appointments were cancelled permanently."
        ],
        "answer": 0,
        "explain": "Balance both risks: system security/trust on one side, and patient continuity/unsafe workarounds on the other."
      }
    ],
    "options": [
      {
        "type": "choice",
        "question": "[Criteria] Which criteria are explicitly required by the Task prompt?",
        "options": [
          "Security assurance, continuity of care, resources and delivery time.",
          "Only lowest cost.",
          "Only speed of reconnection."
        ],
        "answer": 0,
        "explain": "When the prompt specifies criteria, address every single one explicitly."
      },
      {
        "type": "choice",
        "question": "[Trade-off] Why do Option 1 and Option 3 fail the prompt’s criteria?",
        "options": [
          "O1 ($0.35M) is fast/cheap but reconnects before missing security evidence arrives; O3 ($0.75M) protects security but funds no boundary checks or post-8-week manual continuity.",
          "O1 costs over $1.2M; O3 reconnects in two days.",
          "Both O1 and O3 guarantee investigation closure in 8 weeks."
        ],
        "answer": 0,
        "explain": "Compare each option’s benefit against its decisive failure on security assurance or continuity/readiness."
      },
      {
        "type": "choice",
        "question": "[Choice + objection] How do you address the strongest objection to Option 2 inline?",
        "options": [
          "Acknowledge that Option 2 does not guarantee a reconnection date and costs $1.05M, but justify it with $0.40M assisted continuity, one patient contact point and written acceptance criteria.",
          "Promise full reconnection within two working days.",
          "Cut the independent boundary check to save $0.45M."
        ],
        "answer": 0,
        "explain": "Address the uncertainty/cost objection directly without promising an unsupported reconnection date."
      },
      {
        "type": "blank",
        "question": "[Budget check] Option 2 costs $1.05 million within the $1.2 million eight-week ceiling, leaving $____ million unallocated (not automatic spending authority).",
        "answers": [
          "0.15",
          ".15"
        ],
        "model": "0.15",
        "explain": "Show the exact arithmetic ($1.20M − $1.05M = $0.15M) and note that longer-term recurring commitments require separate approval."
      }
    ],
    "recommend": [
      {
        "type": "choice",
        "question": "[Who / When / Where] Which delivery arrangement is most concrete?",
        "options": [
          "Health Bureau coordinates with the service operator, independent assessor and the clinic’s two already-funded coordinators over an eight-week response window.",
          "Ask patients to obtain their own records from other clinics.",
          "Reconnect all functions first, then appoint an assessor."
        ],
        "answer": 0,
        "explain": "Name the Health Bureau, service operator, independent assessor and the clinic’s two funded coordinators."
      },
      {
        "type": "choice",
        "question": "[Resources / Support] How does Option 2’s $1.05M allocation map to P1 and P2?",
        "options": [
          "$0.45M independent boundary/account checks + $0.20M monitoring/rollback drill tackle P1; $0.40M secure assisted record requests + one patient contact point tackle P2.",
          "Spend all $1.05M on a new contact database.",
          "Use personal email to save the $0.40M continuity budget."
        ],
        "answer": 0,
        "explain": "Tie each cost line ($0.45M, $0.40M, $0.20M) directly to P1 (security assurance) and P2 (continuity of care)."
      },
      {
        "type": "blank",
        "question": "[KPIs / Review] Retain suspension until written ____ criteria are met, monitoring rearranged appointments, duplicate requests, turnaround time and audit findings.",
        "answers": [
          "acceptance"
        ],
        "model": "acceptance",
        "explain": "Pair written acceptance criteria for staged reconnection with continuity and security review indicators."
      },
      {
        "type": "choice",
        "question": "[Approval] Which closing line clearly states what Members are invited to endorse?",
        "options": [
          "Members are invited to endorse Option 2 ($1.05 million over eight weeks) with written acceptance criteria for staged reconnection and a review before any extension beyond eight weeks.",
          "Please reconnect the clinic as soon as possible.",
          "No committee approval is required."
        ],
        "answer": 0,
        "explain": "End with one clear endorsement sentence covering the package, budget, period and review gate."
      }
    ]
  },
  "border-resilience-2026-10-29": {
    "sort": [
      {
        "type": "choice",
        "question": "[Role / Audience / Task] Who commissioned this internal discussion paper, and what meeting is it prepared for?",
        "options": [
          "The Permanent Secretary (Security), ahead of a Chief Secretary–chaired peak-response debrief",
          "The Northgate District Council, ahead of a public consultation on freight lane tolls",
          "The Treasury Branch, to justify permanent new civil service posts at all five land ports"
        ],
        "answer": 0,
        "explain": "You are seconded to the Cross-Boundary Coordination Office and writing for the Permanent Secretary (Security) (copied to Transport and Logistics) ahead of a Chief Secretary–chaired peak-response debrief."
      },
      {
        "type": "choice",
        "question": "[P1 / P2] Which pair best captures the two core problems in the NLBCP Data File?",
        "options": [
          "Insufficient freight lanes (9,400/day) and low weekday commuter volume",
          "Ad hoc mobilisation without reusable command rules, and no published smoothness KPIs or standing SOP coverage",
          "Lack of co-location at sister ports and excessive 72-hour public briefings"
        ],
        "answer": 1,
        "explain": "Passenger halls—not freight lanes—are the binding constraint on festival nights. The two problems are ad hoc mobilisation without reusable command rules, and missing smoothness KPIs / standing SOP coverage."
      },
      {
        "type": "blank",
        "question": "[Options] Which option codifies triggers (e.g. forecast >180,000/day or P50 >30 min), a short command chain with on-site discretion, and public P50/P90 KPIs? ____",
        "answers": [
          "Option 2",
          "2",
          "Standing peak-response SOP + smoothness KPIs",
          "Option 2 — Standing peak-response SOP + smoothness KPIs"
        ],
        "model": "Option 2",
        "explain": "Option 2 (Standing peak-response SOP + smoothness KPIs) sets clear triggers, on-site discretion, pre-booked diversion capacity, and 72-hour post-peak briefs."
      },
      {
        "type": "choice",
        "question": "[Objections / Constraints] What is Treasury / Efficiency Unit's key fiscal boundary in Doc E?",
        "options": [
          "Permanent new posts are preferred over time-limited capital spending",
          "Open-ended post-festival overtime packages are easier to defend than capped budgets",
          "Time-limited funding of HK$45–60 million over two years is acceptable if recurrent headcount stays lean"
        ],
        "answer": 2,
        "explain": "Doc E states that one-off overtime packages are hard to defend, whereas HK$45–60 million over two years for roster buffers, temporary booths, and wait displays is acceptable if recurrent headcount stays lean."
      },
      {
        "type": "blank",
        "question": "[Delivery] Traveller groups demand—and the model recommends publishing—a post-peak public KPI brief within ____ after each major holiday window.",
        "answers": [
          "72 hours",
          "72",
          "72h",
          "seventy-two hours"
        ],
        "model": "72 hours",
        "explain": "Docs C and G highlight that 0 of 4 major 2025 holiday windows issued a post-peak public KPI brief within 72 hours."
      }
    ],
    "problems": [
      {
        "type": "choice",
        "question": "[P1] During the Halloween window (30 Oct–1 Nov 2025), how did NLBCP's P90 immigration clearance wait compare with the informal comfort band?",
        "options": [
          "47 minutes, within the 60-minute informal comfort band",
          "112 minutes, exceeding the 60-minute informal comfort band",
          "35 minutes, matching an ordinary Saturday peak"
        ],
        "answer": 1,
        "explain": "Doc B shows P50 wait reached 47 minutes and P90 wait reached 112 minutes during the Halloween window, well above the 60-minute informal comfort band."
      },
      {
        "type": "blank",
        "question": "[P2] According to Doc G, only ____ of 5 major land ports currently have a written peak-crowd SOP with named on-site decision-makers.",
        "answers": [
          "2",
          "two",
          "2 of 5",
          "2 out of 5"
        ],
        "model": "2",
        "explain": "Only 2 of 5 major land ports have a written peak-crowd SOP with named on-site decision-makers, leaving coordination reactive."
      },
      {
        "type": "choice",
        "question": "[Implication] Why does an average 52-minute delay in issuing public diversion notices after P50 >40 min create wider operational failure?",
        "options": [
          "Last-mile capacity and park-and-ride fill within 90 minutes, so queues spill outside halls and overtime surges",
          "Freight lanes must close automatically whenever P50 exceeds 40 minutes",
          "Co-location checks at sister ports are suspended until diversion notices are posted"
        ],
        "answer": 0,
        "explain": "Doc D notes last-mile capacity and park-and-ride fill within 90 minutes if messaging starts after P50 >40 min, causing queues outside halls and unplanned overtime (+18,400 hrs in Doc B)."
      }
    ],
    "options": [
      {
        "type": "choice",
        "question": "[Criteria] Which criteria should anchor the comparison of options in this paper?",
        "options": [
          "Cutting foreseeable waits, clarifying on-site decision-making, publishing smoothness KPIs, and staying within a capped envelope",
          "Expanding freight lane capacity, maximising permanent headcount, and avoiding public KPI reporting",
          "Replacing all coach diversions with multi-year rail construction before the next holiday"
        ],
        "answer": 0,
        "explain": "The model sets four criteria: cut foreseeable waits, clarify who decides on site, publish measurable smoothness indicators, and stay within a capped peak-response envelope."
      },
      {
        "type": "choice",
        "question": "[Trade-off] Why is Option 3 (infrastructure-first expansion only) inadequate as a standalone choice?",
        "options": [
          "It costs less than HK$50 million and therefore lacks Treasury backing",
          "It requires multi-year capital and leaves 2026–27 festival peaks and command clarity exposed",
          "It forces Immigration to abandon clearance quality checks"
        ],
        "answer": 1,
        "explain": "Doc F notes Option 3 addresses structural throughput over multiple years but does not fix near-term festival windows or command clarity, leaving 2026–27 peaks exposed."
      },
      {
        "type": "blank",
        "question": "[Choice + objection] To address Immigration's warning that compressing P90 waits risks clearance quality and staff safety, the package funds ____ and temporary booths and pairs KPIs with safety/quality checks.",
        "answers": [
          "roster buffers",
          "surge booths",
          "surge booths and roster buffers"
        ],
        "model": "roster buffers",
        "explain": "Immigration warned against compressing P90 waits without surge booths and roster buffers; the model funds roster buffers and temporary booths and keeps on-site discretion plus quality checks."
      },
      {
        "type": "choice",
        "question": "[Budget check] How does the recommended Option 2 + selective Option 3 quick-win hybrid satisfy Doc E?",
        "options": [
          "It relies on open-ended post-festival overtime claims approved after each holiday",
          "It creates a permanent CS-level standing bureaucracy with new permanent posts",
          "It uses a time-limited two-year capped envelope (~HK$50 million) within the HK$45–60 million range"
        ],
        "answer": 2,
        "explain": "A ~HK$50 million two-year capped envelope fits Treasury's HK$45–60 million tolerance for time-limited capital/buffers while keeping recurrent headcount lean."
      }
    ],
    "recommend": [
      {
        "type": "choice",
        "question": "[Who / When / Where] How should operational ownership and escalation be structured at NLBCP?",
        "options": [
          "Security Bureau and Transport and Logistics Bureau own day-to-day execution; Chief Secretary's Office convenes only when triggers escalate",
          "Chief Secretary's Office runs daily booth rostering while District Councils authorise coach diversions",
          "Treasury Branch manages on-site crowd diversion whenever P50 wait reaches 18 minutes"
        ],
        "answer": 0,
        "explain": "Consistent with Doc E's light-touch rule, Security Bureau and Transport and Logistics Bureau own execution and Chief Secretary's Office convenes only on escalated triggers."
      },
      {
        "type": "blank",
        "question": "[Resources / Support] The standing SOP and drill calendar should be issued within ____, followed by a pilot across the next three holiday peaks.",
        "answers": [
          "8 weeks",
          "8",
          "eight weeks",
          "within 8 weeks"
        ],
        "model": "8 weeks",
        "explain": "The model phases delivery by issuing the SOP and drill calendar within 8 weeks, piloting on the next three holiday peaks, and reviewing at 12 months."
      },
      {
        "type": "choice",
        "question": "[KPIs / Review] Which set of indicators should be assessed at the 12-month review?",
        "options": [
          "Freight vehicle movements per day and sister-port co-location volume",
          "P90 comfort-band compliance, diversion notice latency, 72-hour public KPI briefs, and overtime vs the capped envelope",
          "Number of permanent new civil service posts created"
        ],
        "answer": 1,
        "explain": "The model specifies reviewing at 12 months against P90 comfort bands, diversion notice latency (vs 15-min informal target), 72-hour public briefs, and overtime vs envelope."
      },
      {
        "type": "choice",
        "question": "[Approval] What financial arrangement requires Treasury agreement under the recommendation?",
        "options": [
          "Uncapped annual overtime reimbursement for Immigration, Police, and Transport Department",
          "A two-year capped envelope of about HK$50 million for roster buffers, temporary booths, and real-time wait displays",
          "Multi-year hall expansion funding as an immediate Year 1 prerequisite"
        ],
        "answer": 1,
        "explain": "Treasury approval is sought for a time-limited two-year capped envelope (~HK$50 million) rather than open-ended overtime or immediate permanent posts."
      }
    ]
  },
  "family-care-leave-2026-11-17": {
    "sort": [
      {
        "type": "choice",
        "question": "[Role / Audience / Task] What is your role and target audience for this paper?",
        "options": [
          "An AO in the Civil Service Bureau (CSB) drafting an internal discussion paper for the Senior Civil Service Management Committee",
          "A union representative proposing statutory private-sector family leave to the Employers' Federation",
          "A Treasury officer auditing overtime claims for the Civil Service Staff Choir showcase"
        ],
        "answer": 0,
        "explain": "You are an AO in CSB preparing an internal discussion paper for the Senior Civil Service Management Committee on Civil Service Family Care Leave."
      },
      {
        "type": "choice",
        "question": "[P1 / P2] Which two core challenges must be diagnosed from the Data File?",
        "options": [
          "Choir rehearsal scheduling in February 2027, and encashment of unused leave upon retirement",
          "Frontline shift-cluster manning vulnerability vs desk flexibility, and verification tensions (abuse risk vs emergency utility) plus private-sector spillover sensitivity",
          "Excessive 12-day annual leave carry-forward and lack of digital HR portals in headquarters"
        ],
        "answer": 1,
        "explain": "The 12-hour leave cannot be carried forward or encashed, and the choir showcase is a distractor. The real issues are frontline 24-hr shift manning constraints and verification/external credibility."
      },
      {
        "type": "blank",
        "question": "[Options] Which option requires 48 hours' advance notice for scheduled events, allows same-day emergency leave with supervisor concurrence, and establishes a 15% standby roster buffer? ____",
        "answers": [
          "Option 3",
          "3",
          "Calibrated Modular Framework with Roster Buffers & Risk-Based Audit",
          "Option 3 — Calibrated Modular Framework with Roster Buffers & Risk-Based Audit"
        ],
        "model": "Option 3",
        "explain": "Option 3 (Calibrated Modular Framework) distinguishes scheduled events (48h notice) from emergencies and uses a 15% standby roster buffer plus risk-based audit."
      },
      {
        "type": "choice",
        "question": "[Objections / Constraints] What funding constraint does Treasury Branch impose in Doc C?",
        "options": [
          "Treasury will grant a $16 million supplementary subvention for compliance checks",
          "Departments may exceed personal emoluments baselines by up to 15% for standby pools",
          "All relief coverage, overtime, and administrative overheads must be absorbed within existing personal emoluments baselines"
        ],
        "answer": 2,
        "explain": "Treasury Branch states clearly that all relief coverage, overtime, and overheads must be absorbed within existing personal emoluments baselines, with no supplementary subvention."
      },
      {
        "type": "blank",
        "question": "[Delivery] Under the proposed framework, eligible civil servants may take up to ____ hours of paid family care leave per calendar year in blocks of 1 to 4 hours.",
        "answers": [
          "12",
          "12 hours",
          "twelve"
        ],
        "model": "12",
        "explain": "Doc A specifies at most 12 hours of paid family care leave per calendar year, taken in 1 to 4 hour blocks, tentatively from January 2027."
      }
    ],
    "problems": [
      {
        "type": "choice",
        "question": "[P1] Why are Emergency & Disciplinary Services (62,000 staff) and Frontline Health & Social Crisis Units (34,000 staff) far more exposed than General Administration (79,000 staff)?",
        "options": [
          "They have 88% and 72% frontline/24-hr shift proportions under 90% and 85% minimum manning rules, where backup takes 2–3 hours",
          "General Administration staff already average 3.9 hours of unplanned short absences per year",
          "Emergency staff are excluded from the 12-hour entitlement under Doc A"
        ],
        "answer": 0,
        "explain": "Doc A's table shows 88% shift work (90% min manning, 2–3h backup) in Emergency/Disciplinary and 72% shift work (85% min manning) in Health/Social Crisis, vs 12% shift work and flexible peer cover in General Admin."
      },
      {
        "type": "blank",
        "question": "[P2] Under the consultation proposal, documentary proof is not routinely required unless supervisory management ____.",
        "answers": [
          "reasonably suspects abuse",
          "suspects abuse",
          "reasonable suspicion of abuse",
          "reasonably suspects pattern abuse"
        ],
        "model": "reasonably suspects abuse",
        "explain": "Doc A states providing a specific reason is generally sufficient, with formal documentary proof not routinely required unless supervisory management reasonably suspects abuse."
      },
      {
        "type": "choice",
        "question": "[Implication] What wider risk arises if CSB fails to distinguish this policy from statutory leave and lacks credible abuse safeguards?",
        "options": [
          "Private-sector SMEs may fear statutory spillover while the public perceives self-declared hourly leave as civil service privilege",
          "Civil servants will encash all 12 hours upon retirement",
          "General Administration departments will require a 90% minimum manning ratio"
        ],
        "answer": 0,
        "explain": "The Employers' Federation warns against treating the policy as a statutory blueprint for SMEs, while trust-based approval without audit risks public perception of privilege and weekend pattern abuse."
      }
    ],
    "options": [
      {
        "type": "choice",
        "question": "[Criteria] Which four criteria should be used to compare the three implementation options?",
        "options": [
          "Operational feasibility, abuse deterrence, staff morale, and administrative cost",
          "Private-sector parity, encashment value, choir participation, and capital expenditure",
          "Statutory enforceability, zero supervisory discretion, and supplementary Treasury funding"
        ],
        "answer": 0,
        "explain": "The task brief specifies evaluating the options against operational feasibility, abuse deterrence, staff morale, and administrative cost."
      },
      {
        "type": "choice",
        "question": "[Trade-off] Why do Option 1 ($16M/year) and Option 2 ($1.5M/year) both fail the balanced test?",
        "options": [
          "Option 1 costs too little to deter abuse, while Option 2 requires 3 working days' advance notice",
          "Option 1 adds heavy red tape ($16M) and destroys same-day emergency utility, while Option 2 risks uncoordinated absences and roster collapse",
          "Both options violate the 48-hour scheduled notice rule"
        ],
        "answer": 1,
        "explain": "Option 1's mandatory 3-day notice and certificates defeat emergency relief at $16M/year; Option 2's unconditional self-declaration risks Friday/holiday-eve clustering and manning deficits."
      },
      {
        "type": "blank",
        "question": "[Choice + objection] To address the Frontline Services Joint Consultative Council's concern about shorthanded emergency shifts, Option 3 pairs a 15% standby relief pool with supervisor discretion to ____ non-urgent requests if minimum manning is threatened.",
        "answers": [
          "adjust",
          "defer",
          "adjust or defer",
          "adjust non-emergency leave timing"
        ],
        "model": "defer",
        "explain": "The Council asked for operational discretion to defer non-urgent requests when minimum manning is threatened; the model empowers supervisors to adjust non-emergency leave timing alongside the 15% standby pool."
      },
      {
        "type": "choice",
        "question": "[Budget check] How does Option 3's cost ($4M setup; $6.5M/year recurrent) comply with Treasury Branch's instruction?",
        "options": [
          "Treasury grants a $6.5M annual supplementary subvention starting January 2027",
          "All $4M setup and $6.5M recurrent costs are absorbed within existing departmental personal emoluments baselines",
          "The $4M setup cost is billed to the Employers' Federation of Jade"
        ],
        "answer": 1,
        "explain": "Per Treasury's instruction in Doc C, Option 3's $4M setup and $6.5M recurrent costs must be absorbed within existing departmental baseline allocations."
      }
    ],
    "recommend": [
      {
        "type": "choice",
        "question": "[Who / When / Where] Who leads the rollout and what is the target implementation timetable?",
        "options": [
          "CSB issues civil-service-wide guidelines and leads consultation now for a 1 January 2027 launch, while departmental heads design tailored rostering buffers",
          "Departmental heads draft separate statutory bills for private-sector rollout by July 2027",
          "Treasury Branch manages daily shift approvals across all 68 departments from 24 February 2027"
        ],
        "answer": 0,
        "explain": "CSB leads formal consultation immediately for a 1 January 2027 rollout and issues standardised guidelines, while departmental heads (especially disciplinary and health) set tailored rostering buffers."
      },
      {
        "type": "blank",
        "question": "[Resources / Support] Alongside reason-based self-declaration, departmental management will conduct an annual random ____ audit and require certificates only on clear abuse indicators.",
        "answers": [
          "5%",
          "5 percent",
          "five percent"
        ],
        "model": "5%",
        "explain": "The model pairs reason-based default approval with an annual random 5% post-event audit and targeted documentary checks when pattern abuse (e.g. repeated Friday/Monday leave) is suspected."
      },
      {
        "type": "choice",
        "question": "[KPIs / Review] Which KPI targets and review date are set in the model?",
        "options": [
          "98% minimum manning compliance in shift services, >80% staff satisfaction, <0.5% confirmed abuse in audits, reviewed at 6 months (July 2027)",
          "100% documentary verification across all 175,000 staff, reviewed in December 2028",
          "50% reduction in General Administration headcount, reviewed after 3 months"
        ],
        "answer": 0,
        "explain": "The model sets 98% minimum manning compliance, >80% staff satisfaction, and <0.5% confirmed abuse, with a six-month review in July 2027."
      },
      {
        "type": "choice",
        "question": "[Approval] What endorsement is sought from the Senior Civil Service Management Committee?",
        "options": [
          "Approve Option 3 for immediate departmental consultation, internal baseline absorption of costs, and public reiteration that the policy is non-statutory",
          "Approve Option 1 with $16M in new Treasury funding",
          "Extend the 12-hour entitlement to private-sector SMEs from January 2027"
        ],
        "answer": 0,
        "explain": "The Committee is asked to endorse Option 3, launch formal consultation for January 2027 rollout within existing baselines, and clarify its non-statutory internal scope."
      }
    ]
  },
  "fare-concession-review-2026-11-16": {
    "sort": [
      {
        "type": "choice",
        "question": "[Role / Audience / Task] Who are you writing as, and what decision-making body are you advising?",
        "options": [
          "An AO in the Transport and Welfare Bureau writing an internal discussion paper for the Mobility Committee",
          "A representative of the Jade Transit Operators Council requesting higher flat-fare subsidies",
          "An officer at East Basin Health Centre proposing diagnostic data collection"
        ],
        "answer": 0,
        "explain": "You are an AO in the Transport and Welfare Bureau preparing an internal discussion paper for the Mobility Committee after the first month of the revised fare concession."
      },
      {
        "type": "choice",
        "question": "[P1 / P2] Which two problems emerge from the first-month data in Docs A and B?",
        "options": [
          "Raw monthly subsidy comparison overstates the saving due to fewer April weekdays, and boarding counts miss higher costs/missed clinic trips for transfer-dependent passengers",
          "April had more ordinary weekdays than March, and East Basin Health Centre refused to verify appointments",
          "Adult fares fell below $2 citywide and operators refused to share aggregate route data"
        ],
        "answer": 0,
        "explain": "April had 19 ordinary weekdays vs 23 in March (overstating the raw drop), and ticketing records miss destinations, purpose, forgone trips, and transfer burdens (e.g. Hill Gate to North Clinic)."
      },
      {
        "type": "blank",
        "question": "[Options] Which option stays within the $9 million six-month ceiling ($8.5 million), delivers a first report and rebate by week eight, and covers up to 2,000 eligible passengers in East Basin and Hill Gate? ____",
        "answers": [
          "Option 3",
          "3",
          "Evaluate the reform and pilot an essential-journey rebate",
          "Option 3 — Evaluate the reform and pilot an essential-journey rebate"
        ],
        "model": "Option 3",
        "explain": "Option 3 ($8.5M including evaluation) meets the $9M ceiling and week-8 deadline while piloting an essential-journey rebate in East Basin and Hill Gate."
      },
      {
        "type": "choice",
        "question": "[Objections / Constraints] What key delivery concern does the Jade Independent Living Forum raise in Doc D?",
        "options": [
          "Operators should not provide route-level boarding data",
          "An app-only claim system would exclude people who most need help, and some workers also face higher fares on non-medical journeys",
          "East Basin Health Centre should collect full medical diagnoses before verifying appointments"
        ],
        "answer": 1,
        "explain": "Doc D warns that app-only claims miss those most in need and that work journeys are not covered by the medical rebate; East Basin Health Centre can verify appointments without collecting diagnoses."
      },
      {
        "type": "blank",
        "question": "[Delivery] Under Doc C, the Mobility Committee has ____ in additional funds for six months, and any targeted safeguard must begin within eight weeks.",
        "answers": [
          "$9 million",
          "HK$9 million",
          "9 million",
          "$9m"
        ],
        "model": "$9 million",
        "explain": "Doc C states the Committee has $9 million in additional funds for six months, including evaluation, with the first review and any targeted safeguard ready within eight weeks."
      }
    ],
    "problems": [
      {
        "type": "choice",
        "question": "[P1] When April's mean daily subsidies ($3.30m weekday; $1.90m weekend/holiday) are reweighted to March's calendar mix (23 weekdays; 8 weekend/holiday days), what is the comparable figure?",
        "options": [
          "About $83.6 million (a $12.5 million saving)",
          "About $91.1 million (a ~$5 million difference, less than half the raw $12.5 million decline)",
          "About $96.1 million (zero change from March)"
        ],
        "answer": 1,
        "explain": "23 × $3.30m ($75.9m) + 8 × $1.90m ($15.2m) = $91.1m vs March's $96.1m—about a $5m difference, less than half the raw $12.5m fall, and still lacking prior-year seasonal data."
      },
      {
        "type": "blank",
        "question": "[P2] Among 100 panel members with scheduled clinic or rehabilitation visits in both diary weeks, the number completing all such journeys fell from 84 in March to ____ in April.",
        "answers": [
          "73",
          "73 members"
        ],
        "model": "73",
        "explain": "Doc B reports completed scheduled journeys fell from 84 to 73, though the panel is non-representative and the East Basin shuttle was suspended for two weeks in April."
      },
      {
        "type": "choice",
        "question": "[Implication] Why do ticketing records alone fail to show the reform's impact on essential access?",
        "options": [
          "They record boardings and reimbursements, not destinations, journey purpose, transfer penalties (e.g. $8 to $10 return to North Clinic), or trips people chose not to make",
          "They only cover weekend days and public holidays",
          "Operators delete boarding data after 14 days"
        ],
        "answer": 0,
        "explain": "Doc A notes ticketing records do not record destinations, purpose, or forgone trips; Doc B shows a transfer-dependent Hill Gate–North Clinic return trip rose from $8 to $10."
      }
    ],
    "options": [
      {
        "type": "choice",
        "question": "[Criteria] Which four criteria govern the option comparison?",
        "options": [
          "Six-month budget ceiling, eight-week implementation deadline, evaluation quality, and protection of essential travel",
          "Permanent flat-fare restoration, app-only automation, and eliminating all operator reporting",
          "Maximising boarding counts regardless of destination or cost"
        ],
        "answer": 0,
        "explain": "The task brief and model compare options on cost ($9M ceiling), delivery (8 weeks), evaluation quality, and protection of essential travel."
      },
      {
        "type": "choice",
        "question": "[Trade-off] Why is Option 2 (restore flat fare citywide for six months) unsuitable?",
        "options": [
          "Operators need more than eight weeks to revert the fare system",
          "Its $24 million cost exceeds the $9 million ceiling, cuts short evaluation of the reform, and does not fix suspended shuttles or inaccessible stops",
          "It only covers East Basin and Hill Gate"
        ],
        "answer": 1,
        "explain": "Option 2 can revert in 4 weeks, but costs $24M (vs $9M ceiling), ends observation of the revised fare, and leaves physical stop/service barriers unresolved."
      },
      {
        "type": "blank",
        "question": "[Choice + objection] To answer the Jade Independent Living Forum's concern about app-only claims, Option 3 should provide ____ and in-person counter assistance at participating clinics.",
        "answers": [
          "paper forms",
          "paper",
          "paper claims",
          "paper forms and counter assistance"
        ],
        "model": "paper forms",
        "explain": "Doc D notes East Basin Health Centre can help passengers submit claims at the counter; the model specifies paper forms and in-person assistance alongside tracking work journeys."
      },
      {
        "type": "choice",
        "question": "[Budget check] How does Option 3 manage fiscal exposure within the Committee's ceiling?",
        "options": [
          "It caps six-month spending at $8.5 million (within $9 million), limits enrolment to up to 2,000 passengers in two districts, and monitors claims monthly",
          "It allows unlimited citywide claims and seeks supplementary funding at week eight",
          "It spends $3 million on evaluation and leaves $6 million unallocated for Option 2"
        ],
        "answer": 0,
        "explain": "Option 3 budgets $8.5M including evaluation, caps enrolment at 2,000 eligible passengers in East Basin and Hill Gate, and tracks claims monthly."
      }
    ],
    "recommend": [
      {
        "type": "choice",
        "question": "[Who / When / Where] Which partners deliver Option 3, and where/when does it start?",
        "options": [
          "Transport and Welfare Bureau leads; operators supply aggregate data; clinics/welfare centres assist enrolment and verify appointments without diagnoses; starts by week 8 in East Basin and Hill Gate",
          "Operators run the rebate alone citywide starting in month six",
          "East Basin Health Centre collects medical diagnoses and manages Treasury reimbursements"
        ],
        "answer": 0,
        "explain": "The Bureau leads, operators supply aggregate route/day-type data, and clinics/welfare centres assist at counters and verify appointments without diagnoses, starting by week 8 in East Basin and Hill Gate."
      },
      {
        "type": "blank",
        "question": "[Resources / Support] The pilot should enrol at most ____ eligible passengers in East Basin and Hill Gate, prioritising those with repeated appointments on transfer-dependent routes.",
        "answers": [
          "2,000",
          "2000",
          "two thousand"
        ],
        "model": "2,000",
        "explain": "Doc C and the model cap pilot enrolment at up to 2,000 eligible passengers within the $8.5 million budget."
      },
      {
        "type": "choice",
        "question": "[KPIs / Review] How should the Committee evaluate outcomes at the six-month review?",
        "options": [
          "Compare calendar-adjusted subsidy, scheduled care journeys completed, and claims paid within 14 days—tracking pilot vs comparable non-pilot districts and disaggregating older, disabled, and transfer-dependent riders",
          "Compare raw April vs March total spending without adjusting for weekdays or seasonal checks",
          "Expand the rebate citywide automatically regardless of budget or route barriers"
        ],
        "answer": 0,
        "explain": "The model checks calendar-adjusted subsidy, prior-year seasonal checks, scheduled care journeys completed, 14-day claim payment share, and separate outcomes for older/disabled/transfer riders."
      },
      {
        "type": "choice",
        "question": "[Approval] On what basis should the Committee decide next steps after six months?",
        "options": [
          "Expand the rebate only if access improves within budget; if missed journeys stem from routes or stops, work with operators on service changes",
          "Eliminate all evaluation panels and restore the $24 million flat fare",
          "Restrict the rebate to app-only claims after month six"
        ],
        "answer": 0,
        "explain": "The closing states: expand only if access improves within budget, and work with operators on service changes if missed journeys persist due to routes or stops."
      }
    ]
  },
  "heat-island-2026-10-25": {
    "sort": [
      {
        "type": "choice",
        "question": "[Role / Audience / Task] What is your role and brief in this case?",
        "options": [
          "An AO in the Environment and Climate Bureau preparing an internal discussion paper (500–800 words) for the Permanent Secretary / senior management",
          "A Labour Department inspector drafting a citywide midday construction ban",
          "A representative of the Jade Chamber of Small Business lobbying for parking expansion"
        ],
        "answer": 0,
        "explain": "You are an AO in the Environment and Climate Bureau preparing a 500–800 word internal discussion paper for the Permanent Secretary and senior management."
      },
      {
        "type": "choice",
        "question": "[P1 / P2] Which two major problems are documented in Docs A, B, C, and G?",
        "options": [
          "Peri-urban areas warming faster than the core, and falling summer electricity tariffs",
          "Spatially concentrated extreme heat in five low-canopy corridors with poor overnight recovery, and rising morbidity/mortality risk among elderly and outdoor workers with weak indoor coping",
          "Excessive tree canopy cover (20%) blocking street-level retail signage"
        ],
        "answer": 1,
        "explain": "Urban core warmed +2.1°C vs +0.9°C peri-urban; 5 corridors (7.4% canopy) generate 41% of heat ambulance call-outs; heat A&E cases rose to 3,120 and ≥65/outdoor workers make up ~68%."
      },
      {
        "type": "blank",
        "question": "[Options] Which option focuses public works (trees, shade canopies, cool pavements, pocket parks, PRH/elderly common-area retrofits) on the five extreme heat corridors for HK$1.2–1.5 billion over 5 years? ____",
        "answers": [
          "Option 1",
          "1",
          "Cool Corridors capital programme",
          "Option 1 — “Cool Corridors” capital programme"
        ],
        "model": "Option 1",
        "explain": "Option 1 is the 'Cool Corridors' capital programme (HK$1.2–1.5 bn over 5 years), strongly targeting the five extreme heat corridors."
      },
      {
        "type": "choice",
        "question": "[Objections / Constraints] Which two stakeholder/fiscal constraints shape the feasible package?",
        "options": [
          "SMEs reject one-size-fits-all mandates (HK$80k–250k retrofits; 8–15% midday ban revenue loss), and Treasury prefers ≤HK$1.8 bn capital over 5 years while cautioning against sticky recurrent >HK$400m/yr",
          "Treasury offers unlimited recurrent electricity subsidies, and 71% of contractors support a blanket midday stoppage",
          "NGOs oppose overnight cooling centres and prefer cosmetic main-road tree planting"
        ],
        "answer": 0,
        "explain": "Doc D details SME objections to mandates; Doc E sets the HK$1.8 bn 5-year capital envelope and >HK$400m/yr recurrent caution; Doc G shows only 22% of contractors back blanket midday stoppages."
      },
      {
        "type": "blank",
        "question": "[Delivery] Under Doc A, five extreme heat corridors hold 18% of the urban population but account for ____ of heat-related ambulance call-outs in July–August 2025.",
        "answers": [
          "41%",
          "41 percent"
        ],
        "model": "41%",
        "explain": "Doc A shows the five extreme heat corridors cover 18% of the urban population yet account for 41% of heat-related ambulance call-outs."
      }
    ],
    "problems": [
      {
        "type": "choice",
        "question": "[P1] What evidence in Doc A shows that heat stress in the five corridors is both spatially concentrated and persists overnight?",
        "options": [
          "Canopy cover averages 7.4% (vs 16.2% citywide), 62%+ of buildings in two corridors are pre-1985, and night-time temperatures stay ≥28°C for an average of 19 nights in July 2025 (up from 8 in 2010)",
          "Canopy cover is 20% in the five corridors, and night-time temperatures stay below 28°C",
          "Very hot days are projected to fall to 42 days/year by 2035"
        ],
        "answer": 0,
        "explain": "Low canopy (7.4%), old housing (>62% pre-1985 in Old Town South and Riverside Market), and 19 hot nights ≥28°C in July 2025 prevent overnight recovery."
      },
      {
        "type": "blank",
        "question": "[P2] Heat-related A&E attendances rose from 1,840 in Jul–Aug 2023 to ____ in Jul–Aug 2025, with persons aged ≥65 and outdoor workers accounting for ~68% of cases.",
        "answers": [
          "3,120",
          "3120"
        ],
        "model": "3,120",
        "explain": "Doc B's table shows A&E attendances coded heat illness/dehydration climbed 1,840 (2023) → 2,310 (2024) → 3,120 (2025)."
      },
      {
        "type": "choice",
        "question": "[Implication] What are the public-health and governance implications of this trend?",
        "options": [
          "Rising summer A&E strain, avoidable mortality among frail elderly in uninsulated pre-1985 flats (54% of elderly admissions lacked living-area A/C), and duty-of-care / reputational risk for Government",
          "Only an environmental amenity issue with no hospital admission impact",
          "Immediate closure of all 40 neighbourhood elderly centres"
        ],
        "answer": 0,
        "explain": "Docs B and C highlight A&E pressure, excess deaths (+6.8% on ≥33°C days in 2025), frail elderly in uncooled flats, and duty-of-care risk if heat is treated merely as landscaping."
      }
    ],
    "options": [
      {
        "type": "choice",
        "question": "[Criteria] Which criteria does the model use to weigh the three options?",
        "options": [
          "Protecting vulnerable groups' health, staying within tight fiscal limits, and avoiding disproportionate cost shifts onto small firms",
          "Maximising private commercial retrofit fines and eliminating all kerbside parking",
          "Replacing capital works entirely with open-ended electricity subsidies"
        ],
        "answer": 0,
        "explain": "The opening sets three criteria: protect vulnerable groups, stay within tight fiscal limits, and avoid shifting disproportionate costs onto small firms."
      },
      {
        "type": "choice",
        "question": "[Trade-off] Why is full Option 3 (mandatory cool-roof/façade + blanket midday work stoppage) rejected for Year 1?",
        "options": [
          "It has no long-run mitigation value",
          "It triggers heavy SME pushback (HK$80k–250k retrofits; 8–15% revenue loss), lacks contractor support (22%), and faces thin building-climate enforcement headcount",
          "It costs HK$1.8 billion in public works capital"
        ],
        "answer": 1,
        "explain": "Docs D, E, and G show severe SME cost/revenue impacts, weak contractor backing for blanket bans (22% vs 71% for rest/shade guidance), and thin enforcement headcount."
      },
      {
        "type": "blank",
        "question": "[Choice + objection] To address Doc D's objection to one-size-fits-all mandates on existing SMEs, Phase 2 starts standards and incentives with ____ and major renovations only, deferring mandatory existing-SME retrofits until pilot evidence and a funded transition scheme exist.",
        "answers": [
          "new buildings",
          "new buildings and major renovations"
        ],
        "model": "new buildings",
        "explain": "The model defers hard mandates on existing SMEs, starting with incentives and standards for new buildings and major renovations first."
      },
      {
        "type": "choice",
        "question": "[Budget check] How does the hybrid package (Option 1 core + tightly scoped Option 2 relief) align with Doc E?",
        "options": [
          "HK$1.2–1.5 bn capital over 5 years fits inside the HK$1.8 bn envelope, while the electricity top-up is time-limited, means-tested, and restricted to the five corridors rather than open-ended",
          "It spends HK$400 million/year in permanent citywide electricity subsidies",
          "It bypasses Treasury review by funding all works through SME fines"
        ],
        "answer": 0,
        "explain": "Option 1's HK$1.2–1.5 bn capital fits Treasury's HK$1.8 bn ceiling, and scoping Option 2 to low-income elderly/CSSA in the five corridors (reviewed after 2 summers) avoids sticky citywide recurrent spending."
      }
    ],
    "recommend": [
      {
        "type": "choice",
        "question": "[Who / When / Where] Which two corridors are prioritised for the Phase 1 (Years 1–2) Cool Corridors pilot?",
        "options": [
          "Old Town South and Riverside Market (highest elderly heat-admission and pre-1985 building overlap)",
          "Peri-urban New Territories fringe and Harbourfront East",
          "All five corridors simultaneously in Month 1"
        ],
        "answer": 0,
        "explain": "Doc A notes >62% pre-1985 residential buildings in Old Town South and Riverside Market; the model pilots there in Years 1–2 before scaling to all five corridors in Years 3–5."
      },
      {
        "type": "blank",
        "question": "[Resources / Support] For vulnerable residents, Phase 1 opens ____ cooling places in community halls on Very Hot Weather Warning nights and launches a time-limited, means-tested summer electricity top-up inside the five corridors.",
        "answers": [
          "overnight",
          "overnight cooling"
        ],
        "model": "overnight",
        "explain": "Doc C noted cooling centres only opened in the daytime; Phase 1 adds overnight cooling places in community halls on Very Hot Weather Warning nights."
      },
      {
        "type": "choice",
        "question": "[KPIs / Review] Which three KPIs should be reviewed after each summer?",
        "options": [
          "Heat-related A&E rate in pilot corridors vs 2025 baseline, share of pilot-corridor street length with continuous daytime shade/canopy, and take-up/fiscal outturn of the top-up vs cap",
          "Number of SME fines issued and total kerbside parking spaces removed",
          "Citywide GDP growth and winter electricity tariff levels"
        ],
        "answer": 0,
        "explain": "The model specifies reviewing those exact three KPIs after each summer."
      },
      {
        "type": "choice",
        "question": "[Approval] What phased approach to outdoor work and private buildings is submitted for approval?",
        "options": [
          "Issue enhanced rest-break and shaded-rest guidance with industry now (rather than a blanket midday ban), and defer mandatory existing-SME retrofits to a later phase with transition funding",
          "Enact an immediate blanket midday construction ban and mandatory HK$250,000 shop retrofits",
          "Cancel all public-housing common-area upgrades"
        ],
        "answer": 0,
        "explain": "This matches Doc G (71% contractor support for rest/shade guidance) and Doc D (phased, incentive-led, piloted before citywide rules)."
      }
    ]
  },
  "hospital-lift-oversight-2026-11-16": {
    "sort": [
      {
        "type": "choice",
        "question": "[Role / Audience / Task] What is your role and who is the paper addressed to?",
        "options": [
          "An AO in the Public Works Bureau preparing an internal discussion paper for the Capital Works Committee",
          "A hospital communications officer writing a disciplinary finding against site engineers",
          "A lift contractor requesting extra time without independent verification"
        ],
        "answer": 0,
        "explain": "You are an AO in the Public Works Bureau preparing an internal discussion paper for the Capital Works Committee on Harbour Ridge Hospital's new clinical wing."
      },
      {
        "type": "choice",
        "question": "[P1 / P2] Which two oversight failures are shown in Docs A and B?",
        "options": [
          "Incomplete inspection evidence at critical stages, and delayed escalation of defect records to clinical decision-makers",
          "Lack of a lift regulator in City of Jade, and refusal by the hospital to keep its existing wing open",
          "Only one lift was installed in the wing, and both bed-transfer routes failed end-to-end tests"
        ],
        "answer": 0,
        "explain": "Five of 18 files lacked signed pre-rail clearance checks (3 with confirmed faults), and the opening board learned of transfer impacts over a month after faults were logged on 3 August."
      },
      {
        "type": "blank",
        "question": "[Options] Which option mobilises within three weeks for $5.4 million, commissions independent checks of clearances, records, and loaded trials, introduces escalation/public updates, and samples two other projects? ____",
        "answers": [
          "Option 3",
          "3",
          "Independent checks at critical stages and risk-based escalation",
          "Option 3 — Independent checks at critical stages and risk-based escalation"
        ],
        "model": "Option 3",
        "explain": "Option 3 ($5.4M, 3 weeks) fits within the $6M ceiling and 4-week deadline while targeting the clinical wing and sampling two other projects using the same inspection procedure."
      },
      {
        "type": "choice",
        "question": "[Objections / Constraints] What do the Clinical Operations Group and Hospital Users Council require in Doc B?",
        "options": [
          "Immediate ward moves before testing the second bed-transfer route",
          "A confirmed contingency transfer route and conditional timetable for staffing, plus public notices distinguishing verified facts from unresolved risks",
          "Keeping the investigatory referral confidential until 2028"
        ],
        "answer": 1,
        "explain": "Clinical Operations needs a confirmed contingency route and conditional timetable for staffing; Hospital Users Council wants clear service-move notices distinguishing verified facts from unresolved risks."
      },
      {
        "type": "blank",
        "question": "[Delivery] Clinical opening requires ____ routes for transferring patients on beds to be tested end to end; so far only one has passed.",
        "answers": [
          "two",
          "2"
        ],
        "model": "two",
        "explain": "Doc A states two bed-transfer routes are required for clinical opening, and only one has been tested end to end with a bed and emergency transfer team."
      }
    ],
    "problems": [
      {
        "type": "choice",
        "question": "[P1] What do the technical records in Doc A reveal about the 18 lifts in the new clinical wing?",
        "options": [
          "7 lifts recorded repeated faults (5 with alignment/clearance issues, 2 under examination; all 7 isolated), and 5 of 18 files lacked a signed clearance check before rail installation (3 relating to lifts with confirmed faults)",
          "All 18 lifts passed commissioning without any missing signatures",
          "Missing records prove contractor misconduct beyond doubt"
        ],
        "answer": 0,
        "explain": "Doc A records 7 faulty lifts (all isolated) and 5 files missing signed pre-rail checks; the model notes missing records do not prove cause on their own, but prevent showing issues were caught before work advanced."
      },
      {
        "type": "blank",
        "question": "[P2] Site logs recorded the first recurring faults on 3 August, yet the hospital opening board did not learn of the potential transfer impact until ____.",
        "answers": [
          "9 September",
          "9 Sep",
          "Sep 9",
          "September 9"
        ],
        "model": "9 September",
        "explain": "Doc B shows faults were logged 3 August, facilities staff got a consolidated notice 24 August, the opening board learned 9 September, and the first public notice went out 18 September."
      },
      {
        "type": "choice",
        "question": "[Implication] How does delayed escalation affect hospital operations and accountability?",
        "options": [
          "It cuts the time available to plan ward transfers and staff rosters, delays accurate family notices, and blurs operational risk reporting (which is distinct from the unresolved investigatory referral)",
          "It automatically voids the lift regulator's statutory authority",
          "It forces the existing wing to close immediately without extra staffing"
        ],
        "answer": 0,
        "explain": "Late escalation compresses ward-transfer and staffing preparation (the existing wing can stay open 3 months at extra staffing cost) and must be kept separate from the unresolved investigatory referral."
      }
    ],
    "options": [
      {
        "type": "choice",
        "question": "[Criteria] Which four criteria are used to compare the three response options?",
        "options": [
          "Assurance quality, delivery speed (within 4 weeks), cost (within $6 million), and transparency",
          "Contractor convenience, zero independent checks, and immediate unconditional opening",
          "Estate-wide reopening regardless of mobilisation time or budget"
        ],
        "answer": 0,
        "explain": "The task brief specifies assurance, delivery, cost ($6M ceiling), and transparency, within the 4-week start constraint."
      },
      {
        "type": "choice",
        "question": "[Trade-off] Why do Option 1 ($1.3M) and Option 2 ($10.2M) fall short?",
        "options": [
          "Option 1 relies on contractor retests and slow monthly reporting without checking earlier records, while Option 2 exceeds the $6M ceiling and 4-week limit (10 weeks) and delays priority clinical routes",
          "Option 1 costs $4.2M above the ceiling, while Option 2 takes only one week",
          "Both options prohibit sampling other projects"
        ],
        "answer": 0,
        "explain": "Option 1 leaves earlier evidentiary gaps unchecked and reports too slowly; Option 2 costs $10.2M ($4.2M over ceiling) and takes 10 weeks to mobilise across 8 facilities in sequence."
      },
      {
        "type": "blank",
        "question": "[Choice + objection] To answer the Clinical Operations Group's staffing concern, Option 3 publishes ____ opening milestones and keeps existing wing arrangements in place until both bed-transfer routes pass.",
        "answers": [
          "conditional",
          "conditional opening"
        ],
        "model": "conditional",
        "explain": "Doc A notes the existing wing can operate for another 3 months at extra staffing cost; the model publishes conditional milestones so clinical teams can plan rosters safely."
      },
      {
        "type": "choice",
        "question": "[Budget check] How does Option 3 fit the Committee's financial and timing constraints?",
        "options": [
          "At $5.4 million and three weeks to start, it stays inside the $6 million ceiling and four-week window while sampling two comparable projects",
          "It spends $6 million in Week 1 and leaves loaded trials to the contractor",
          "It defers all independent verification until after clinical opening"
        ],
        "answer": 0,
        "explain": "Option 3 costs $5.4M (within $6M) and starts in 3 weeks (within 4 weeks), concentrating checks on the clinical wing plus a 2-project sample."
      }
    ],
    "recommend": [
      {
        "type": "choice",
        "question": "[Who / When / Where] Which sequence of sign-offs is required before the clinical wing can open?",
        "options": [
          "Works engineer confirms defect correction → independent verifier signs supporting measurements/tests → lift regulator authorises use → hospital opening board/operations signs off clinical readiness after both bed-transfer routes pass",
          "Contractor retests → hospital communications lead opens wards → independent verifier reviews three months later",
          "Opening board authorises lift use without regulator approval"
        ],
        "answer": 0,
        "explain": "Doc D and the model set this exact four-step sign-off chain, keeping regulator authorisation and clinical readiness mandatory."
      },
      {
        "type": "blank",
        "question": "[Resources / Support] Under the proposed escalation rule, any safety-critical fault or potential loss of a required patient-transfer route must be escalated to the duty engineer and opening board within ____.",
        "answers": [
          "24 hours",
          "24h",
          "twenty-four hours"
        ],
        "model": "24 hours",
        "explain": "Doc D specifies escalating safety-critical faults or potential loss of a required transfer route within 24 hours."
      },
      {
        "type": "choice",
        "question": "[KPIs / Review] What should be evaluated at the three-month review?",
        "options": [
          "Share of critical stages with complete signed evidence, share of serious incidents escalated within 24 hours, and fault recurrence after handover",
          "Total number of lifts across all eight public facilities regardless of procedure",
          "Outcome of disciplinary proceedings against individual contractors"
        ],
        "answer": 0,
        "explain": "The model specifies those three KPIs at three months, expanding the independent review if the 2-project sample reveals similar control failures."
      },
      {
        "type": "choice",
        "question": "[Approval] How should public disclosure be handled while the investigatory referral remains open?",
        "options": [
          "The hospital communications lead issues confirmed service-change updates with the next update date, distinguishing verified facts from unresolved risks without prejudging the referral",
          "Withhold all service updates until the investigatory referral concludes",
          "Publish unverified blame statements in the opening-board timetable"
        ],
        "answer": 0,
        "explain": "Doc D and the model name a communications lead to publish confirmed service changes and the next update date without prejudging the investigatory referral."
      }
    ]
  },
  "paper-recovery-pricing-2026-11-17": {
    "sort": [
      {
        "type": "choice",
        "question": "[Role / Audience / Task] What is your role, audience, and core constraint in this paper?",
        "options": [
          "An AO in the Environmental Services Bureau preparing a 500–800 word paper for the Environmental Services Committee, with no approved supplementary funding or quantified option costs",
          "A private recycling mill manager setting a guaranteed HK$1,295.51/tonne collector wage",
          "A Treasury officer approving a $10 million blanket price top-up"
        ],
        "answer": 0,
        "explain": "Doc C states the committee has no approved supplementary funding or quantified option costs, and you must not invent a cost ceiling, legal entitlement, or adoption date."
      },
      {
        "type": "choice",
        "question": "[P1 / P2] Which two problems are supported by Docs A, B, and C?",
        "options": [
          "Guaranteed unlawful underpayment by all mills, and a proven industry-wide annual decline in 2026",
          "Potential weak bargaining power/unclear payment deductions for collectors, and potential collection-network viability risks amid incomplete/non-comparable data",
          "Excessive collector incomes above the mill price and surplus transport capacity"
        ],
        "answer": 1,
        "explain": "The HK$0.05–0.15/kg difference is not proof of unlawful underpayment (different transaction stages/grades), and partial-year 2026 or single-plant figures cannot prove industry-wide decline."
      },
      {
        "type": "blank",
        "question": "[Options] Which study option works with willing collection points to show weight, grade, deductions, and payment, offers an assisted complaint route, and assesses shared transport? ____",
        "answers": [
          "Option C",
          "C",
          "Pilot transparent receipts and coordinated collection",
          "Option C — Pilot transparent receipts and coordinated collection"
        ],
        "model": "Option C",
        "explain": "Option C combines transparent receipts and an assisted complaint route with a limited assessment of shared collection transport, subject to quotations and staffing confirmation."
      },
      {
        "type": "choice",
        "question": "[Objections / Constraints] Which two stakeholder concerns in Doc C must Option C address?",
        "options": [
          "Collectors may struggle with digital-only receipts or distant collection points, and operators need to cover sorting/transport costs and may oppose extra paperwork",
          "Collectors refuse to accept cash payments, and mills demand mandatory digital apps",
          "Social-service partners refuse to conduct outreach unless given a legal entitlement"
        ],
        "answer": 0,
        "explain": "Doc C flags collector barriers (digital-only receipts, travel distance) and operator concerns (sorting/transport costs, extra paperwork)."
      },
      {
        "type": "blank",
        "question": "[Delivery] In Doc A, collectors' reported receipts are HK$0.50–0.60/kg, the stated floor is ____, and the mill price is HK$1,295.51/tonne.",
        "answers": [
          "HK$0.65/kg",
          "$0.65/kg",
          "0.65/kg",
          "HK$0.65 per kg"
        ],
        "model": "HK$0.65/kg",
        "explain": "Doc A lists the stated floor at HK$0.65/kg, collector receipts at HK$0.50–0.60/kg, and mill price at HK$1,295.51/tonne—each at different transaction stages."
      }
    ],
    "problems": [
      {
        "type": "choice",
        "question": "[P1] Why can the bureau NOT treat the gap between collector receipts (HK$0.50–0.60/kg) and the stated floor (HK$0.65/kg) or mill price (HK$1,295.51/tonne) as proof of a breach?",
        "options": [
          "The transactions may differ in scope, eligibility, material grade, and terms; collector receipts are not a representative survey; and gross mill price is not net margin after sorting and transport",
          "HK$1,295.51/tonne is lower than HK$0.65/kg",
          "Collectors are legally barred from receiving more than HK$0.60/kg"
        ],
        "answer": 0,
        "explain": "Doc A cautions against assuming the floor applies to every collector or treating gross mill price as net margin/collector entitlement without checking grade, scope, and terms."
      },
      {
        "type": "blank",
        "question": "[P2] In Doc B, the January–September 2026 figure of over 410,000 tonnes is a ____ total and must not be compared as a full-year figure or extrapolated into a forecast.",
        "answers": [
          "partial-year",
          "partial year",
          "partial"
        ],
        "model": "partial-year",
        "explain": "Doc B explicitly notes Jan–Sep 2026 (>410,000 tonnes) is a partial year, while 2014 (947,900t), 2020 (450,000t), and 2024 (586,100t) predate the recent measure."
      },
      {
        "type": "choice",
        "question": "[Implication] What is the analytical limitation of the single plant reporting a −40% volume change and ~HK$250,000 loss?",
        "options": [
          "It signals a risk worth checking, but without a baseline period, reporting period, or representativeness, it cannot establish industry-wide losses",
          "It proves every collection point in City of Jade lost HK$250,000",
          "It demonstrates that the recent policy caused 40% of collectors to exit"
        ],
        "answer": 0,
        "explain": "Doc B notes the single-plant figures lack a baseline/reporting period and representativeness, so unsupported conclusions risk poorly targeted spending."
      }
    ],
    "options": [
      {
        "type": "choice",
        "question": "[Criteria] Which four criteria are specified for comparing Options A, B, and C?",
        "options": [
          "Effectiveness, public cost, feasibility, and stakeholder impact",
          "Guaranteed price increases, mandatory mill margins, and uncosted subsidies",
          "Speed of digital-only rollout and elimination of paper receipts"
        ],
        "answer": 0,
        "explain": "The task brief asks to compare the three options on effectiveness, public cost, feasibility, and stakeholder impact."
      },
      {
        "type": "choice",
        "question": "[Trade-off] Why should Option B (blanket publicly funded price top-up) NOT be approved on present evidence?",
        "options": [
          "Eligible tonnage, take-up, delivery costs, and duplicate-claim safeguards are unknown, and the gross mill price cannot fund an assumed surplus",
          "It is cheaper than Option A but requires paper receipts",
          "It guarantees higher collector incomes without any administrative burden"
        ],
        "answer": 0,
        "explain": "Option B's fiscal exposure cannot be assessed without tonnage/take-up/admin estimates, and duplicate-claim checks add heavy delivery burdens."
      },
      {
        "type": "blank",
        "question": "[Choice + objection] To address operators' concern about extra paperwork under Option C, the bureau should use a simple ____, assisted completion, and consultation on existing records.",
        "answers": [
          "standard form",
          "form",
          "simple standard form"
        ],
        "model": "standard form",
        "explain": "The model answers operator paperwork objections with a simple standard form, assisted completion, and consultation on existing records, while keeping paper receipts for collectors."
      },
      {
        "type": "choice",
        "question": "[Budget check] What must be stated honestly about Option C's cost and price impact?",
        "options": [
          "It has an approved $5 million budget and guarantees higher collector prices",
          "It still requires quotations, staffing confirmation, and a costed plan before approval, and cannot promise higher payments",
          "It is cost-free because mills will absorb all sorting and transport expenses"
        ],
        "answer": 1,
        "explain": "Doc C and the model emphasise that Option C requires costing and staffing confirmation before approval and cannot guarantee higher prices."
      }
    ],
    "recommend": [
      {
        "type": "choice",
        "question": "[Who / When / Where] Who leads the proposed six-month pilot and who supports collector outreach?",
        "options": [
          "Environmental Services Bureau leads with willing collection points, supported by social-service partners for collector outreach",
          "Mills lead the pilot alone without consulting collection points or social-service partners",
          "District Councils mandate participation across all operators immediately"
        ],
        "answer": 0,
        "explain": "The model recommends the Environmental Services Bureau lead a proposed 6-month pilot with willing collection points and social-service partners."
      },
      {
        "type": "blank",
        "question": "[Resources / Support] Before launching the pilot, officers must confirm the floor's transaction scope, map collection access, obtain ____, and agree staff responsibilities.",
        "answers": [
          "transport quotations",
          "quotations",
          "transport quotes"
        ],
        "model": "transport quotations",
        "explain": "Pre-launch steps include confirming floor scope, mapping access, obtaining transport quotations, agreeing staff responsibilities, and securing a costed plan/funding."
      },
      {
        "type": "choice",
        "question": "[KPIs / Review] How should performance targets and indicators be handled in the pilot?",
        "options": [
          "Establish a baseline for collector receipts and access first, monitor transparency, complaint resolution, participation, interruptions, and unit cost, and set numerical targets only after baseline collection",
          "Adopt a pre-set 50% income increase target before collecting any baseline data",
          "Collect full personal data of all collectors at every transaction"
        ],
        "answer": 0,
        "explain": "The model stresses collecting a baseline first (no numerical target is supplied in the file), avoiding unnecessary personal data, and reviewing at 6 months."
      },
      {
        "type": "choice",
        "question": "[Approval] On what condition should the Committee approve the pilot?",
        "options": [
          "Conditional on a costed plan and identified funding, rather than an assumed supplementary allocation",
          "Unconditional immediate launch with a blanket price top-up",
          "Permanent statutory price floor enforcement across all mills"
        ],
        "answer": 0,
        "explain": "Because no supplementary funding is approved in Doc C, pilot approval must depend on a costed plan and identified funding."
      }
    ]
  },
  "talent-scheme-evidence-2026-11-17": {
    "sort": [
      {
        "type": "choice",
        "question": "[Role / Audience / Task] What is your role and core analytical boundary in this paper?",
        "options": [
          "An AO in the Labour and Talent Bureau preparing a 500–800 word paper for the Labour and Talent Committee without asserting proven job displacement",
          "An Immigration officer setting a mandatory annual cap of 25,000 entrants",
          "A university career officer publishing unverified graduate unemployment rates"
        ],
        "answer": 0,
        "explain": "You are an AO in the Labour and Talent Bureau writing for the Committee; the Data File supplies no displacement rate, unemployment figure, or option cost."
      },
      {
        "type": "choice",
        "question": "[P1 / P2] Which two problems are framed in the Data File?",
        "options": [
          "Proven displacement of 320,000 local jobs, and declining employer demand for specialist skills",
          "Graduate employment concerns requiring a practical response, and evidence gaps/missing denominators that prevent setting a defensible numerical cap",
          "Excessive entry-level job-matching capacity and over-collection of aggregate employment data"
        ],
        "answer": 1,
        "explain": "The task asks for employment concerns requiring a response and evidence gaps obstructing sound decisions, without asserting proven displacement."
      },
      {
        "type": "blank",
        "question": "[Options] Which option maintains uncapped entry while piloting accessible job-matching support through existing channels and collecting comparable occupation-level vacancy and employment evidence? ____",
        "answers": [
          "Option C",
          "C",
          "Retain uncapped entry while piloting graduate support and collecting evidence",
          "Option C — Retain uncapped entry while piloting graduate support and collecting evidence"
        ],
        "model": "Option C",
        "explain": "Option C retains uncapped entry, pilots graduate support where capacity permits, and builds comparable occupation-level evidence."
      },
      {
        "type": "choice",
        "question": "[Objections / Constraints] What competing stakeholder concerns are listed in Doc B?",
        "options": [
          "Local graduates want accessible recruitment support for entry-level roles; employers warn a broad cap could restrict specialist skills; entrants warn rule uncertainty disrupts career planning",
          "Employers demand an immediate general cap, while graduates oppose all job-matching services",
          "Both graduates and employers agree the 2018 working-population peak proves current shortages"
        ],
        "answer": 0,
        "explain": "Doc B sets out distinct concerns from local graduates (fair, accessible entry-level support), employers (specialist skills), and entrants (rule certainty)."
      },
      {
        "type": "blank",
        "question": "[Delivery] Doc A reports over ____ arrivals through talent schemes, but does not supply the period, current presence, or employment status.",
        "answers": [
          "320,000",
          "320000"
        ],
        "model": "320,000",
        "explain": "Doc A lists 'Over 320,000' arrivals through talent schemes and warns this is not a current employed stock or count of displaced jobs."
      }
    ],
    "problems": [
      {
        "type": "choice",
        "question": "[P1] Why should the bureau respond to graduate employment concerns even without proof of displacement?",
        "options": [
          "If graduates see recruitment support as inaccessible or unfair, confidence weakens; proportionate assistance and barrier investigation are needed without confusing service participation with employment gains",
          "Because the 320,000 arrivals figure proves every graduate lost a job to an entrant",
          "Because measuring support uptake alone proves placement success"
        ],
        "answer": 0,
        "explain": "The model notes that perceived unfairness weakens confidence, so proportionate support is warranted—while avoiding causal claims or confusing participation with sustained employment."
      },
      {
        "type": "blank",
        "question": "[P2] Why can the 'About ____' IANG figure NOT be added directly to the 'Over 320,000' talent-scheme arrivals figure?",
        "answers": [
          "25,000",
          "25000"
        ],
        "model": "25,000",
        "explain": "Doc A warns that the relationship of the ~25,000 IANG figure to the >320,000 total and their periods are not specified, so adding them risks double-counting overlap."
      },
      {
        "type": "choice",
        "question": "[Implication] What risk arises if the Committee sets a numerical cap based on the current table (including 'Working population peaked in 2018')?",
        "options": [
          "A cap without occupation-level shortage or employment-effect data could restrict needed specialist skills while failing to address actual barriers faced by graduates",
          "It guarantees 100% graduate employment within six months",
          "It eliminates the need for any allocation rules or exemptions"
        ],
        "answer": 0,
        "explain": "The 2018 peak provides no current level or occupation-level shortage; setting an arbitrary cap risks harming specialist recruitment without helping graduates."
      }
    ],
    "options": [
      {
        "type": "choice",
        "question": "[Criteria] Which considerations should guide the comparison of Options A, B, and C?",
        "options": [
          "Effectiveness in addressing graduate concerns and evidence gaps, access to needed skills, administrative/resource feasibility, and fairness/certainty for stakeholders",
          "Speed of imposing an arbitrary numerical cap regardless of employer skill needs",
          "Expanding services without checking staff capacity or budget"
        ],
        "answer": 0,
        "explain": "The options are weighed on responsiveness to graduate concerns, evidence quality, skill access, and confirmed capacity/budget."
      },
      {
        "type": "choice",
        "question": "[Trade-off] Why are Option A (status quo) and Option B (general cap) both less suitable than Option C?",
        "options": [
          "Option A leaves graduate concerns and evidence gaps unanswered, while Option B lacks a defensible cap level, needs allocation/exemption administration, and risks restricting specialist skills",
          "Option A is too expensive to administer, while Option B requires no exemptions or costing",
          "Option A imposes a cap, while Option B removes all employment services"
        ],
        "answer": 0,
        "explain": "Option A fails to demonstrate effectiveness or build evidence; Option B has no defensible numerical basis in the file and risks skill bottlenecks."
      },
      {
        "type": "blank",
        "question": "[Choice + objection] Critics may argue Option C is an inadequate response to job competition; the bureau should answer by publishing the ____, providing accessible support, and stating when the policy will be reviewed.",
        "answers": [
          "evidence gaps",
          "the evidence gaps",
          "gaps"
        ],
        "model": "evidence gaps",
        "explain": "The model answers fairness/competition objections transparently by publishing the evidence gaps, offering accessible support, and committing to a six-month review."
      },
      {
        "type": "choice",
        "question": "[Budget check] What resource condition applies to Option C before any new matching or research service is promised?",
        "options": [
          "It requires confirmed staff capacity, a costed proposal, and budget approval, and offers no guaranteed placement gains",
          "It can be launched immediately with unlimited unbudgeted staffing",
          "It is funded by charging fees to local graduates"
        ],
        "answer": 0,
        "explain": "Docs B and C state the bureau must identify funding and staff capacity first, and additional services require a costed proposal and approval."
      }
    ],
    "recommend": [
      {
        "type": "choice",
        "question": "[Who / When / Where] Who should coordinate the proposed six-month pilot, and what pre-launch steps are needed?",
        "options": [
          "Labour and Talent Bureau coordinates with employment-service teams, education institutions, and willing employers—mapping existing provision, consulting graduates on barriers, and confirming staff capacity first",
          "Employers run the pilot alone without consulting graduates or education institutions",
          "Launch a new statutory cap immediately alongside the six-month pilot"
        ],
        "answer": 0,
        "explain": "The model assigns coordination to the Labour and Talent Bureau with employment-service teams, education institutions, and willing employers after mapping provision and confirming capacity."
      },
      {
        "type": "blank",
        "question": "[Resources / Support] New evidence collection should distinguish admission flows from the current resident and employed population, collect only necessary information, and report ____.",
        "answers": [
          "aggregates",
          "aggregate reporting",
          "in aggregates"
        ],
        "model": "aggregates",
        "explain": "Doc B and the model specify collecting only necessary information and using aggregate reporting, while confirming the scope of each admission category."
      },
      {
        "type": "choice",
        "question": "[KPIs / Review] Which indicators should the six-month review track against pre-delivery baselines?",
        "options": [
          "Support uptake, interviews, placements, whether placements are sustained (using comparable cohorts), occupation-level vacancies, delivery cost per participant, and participant feedback",
          "Total cumulative arrivals since 2018 only",
          "Number of employers fined for hiring talent-scheme entrants"
        ],
        "answer": 0,
        "explain": "Tracking interviews and sustained placements (not uptake alone) alongside comparable cohorts, vacancies, and unit cost ensures rigorous evaluation."
      },
      {
        "type": "choice",
        "question": "[Approval] How should numerical success targets and any future cap be handled?",
        "options": [
          "Agree numerical targets only after baselines are established; use the six-month review to decide whether to expand support or reconsider entry arrangements, with any later cap requiring a separate evidence-based appraisal",
          "Set a 90% placement target and a 50% cap before collecting baselines",
          "Make the pilot permanent after one month without reviewing cohort differences"
        ],
        "answer": 0,
        "explain": "No baseline or target is supplied in the file; targets must follow baseline collection, and any later cap would require a separate evidence-based appraisal."
      }
    ]
  },
  "loop-link-resumption-2026-10-30": {
    "sort": [
      {
        "type": "choice",
        "question": "[Role / Audience / Task] What is your role, audience, and core objective in this paper?",
        "options": [
          "An AO in the Development Bureau preparing a 500–800 word internal discussion paper for the Permanent Secretary / senior management on eastern Loop link resumption and formed-land delivery",
          "A main-works tenderer submitting a claim for idle plant costs",
          "A District Council member proposing to cancel the 2030 Loop opening target"
        ],
        "answer": 0,
        "explain": "You are an AO in the Development Bureau writing an internal discussion paper for the Permanent Secretary / senior management."
      },
      {
        "type": "choice",
        "question": "[P1 / P2] Which two major problems are evidenced in Docs A, B, and G?",
        "options": [
          "Resumption without ready sites (41% formed/ready vs 70% target; 19-month vs 14-month possession), and thin settlement with weak cross-departmental join-up (71% household / 54% firm take-up; rare recovery actions)",
          "Low gazettal coverage (only 41% under notice) and excessive rehousing slots in all districts",
          "Over-sequencing of utilities advance works before resumption notices"
        ],
        "answer": 0,
        "explain": "94% of lots are under notice, but possession is 62% and formed/ready sites 41% (vs 70% target), while compensation take-up lags (71% households; 54% firms) and only 2 of 6 quarterly meetings issued recovery actions."
      },
      {
        "type": "blank",
        "question": "[Options] Which option keeps the 2030 opening target, releases works packages only when each segment hits ready-site criteria, and publishes a joint timetable with Development Bureau as lead and quarterly recovery triggers? ____",
        "answers": [
          "Option 2",
          "2",
          "Lock resumption to formed-land milestones + named lead",
          "Option 2 — Lock resumption to formed-land milestones + named lead"
        ],
        "model": "Option 2",
        "explain": "Option 2 locks works-package release to ready-site milestones under Development Bureau leadership with quarterly recovery triggers."
      },
      {
        "type": "choice",
        "question": "[Objections / Constraints] What do the Residents & Traders Alliance (Doc C) and Treasury (Doc E) both oppose?",
        "options": [
          "Doc C opposes clearance surges without rehousing/SME slots and measuring progress by gazettal counts; Doc E opposes large permanent ex-gratia top-ups and open-ended claim contingencies",
          "Doc C demands awarding main works in Q1 2027, while Doc E prefers permanent ex-gratia ceiling increases",
          "Both demand pausing utilities advance works indefinitely"
        ],
        "answer": 0,
        "explain": "Doc C demands ready-site KPIs, settlement before clearance, and a named lead; Doc E resists permanent ceiling top-ups but accepts HK$180–260M over 3 years if works disbursement is locked to ready-site milestones."
      },
      {
        "type": "blank",
        "question": "[Delivery] Under Doc A, about ____ hectares still require statutory land resumption and clearance, with ~920 households and ~210 operating firms still on site.",
        "answers": [
          "38",
          "38 hectares",
          "38 ha"
        ],
        "model": "38",
        "explain": "Doc A states about 38 hectares still require statutory land resumption and clearance ahead of the 2030 opening target."
      }
    ],
    "problems": [
      {
        "type": "choice",
        "question": "[P1] How does the eastern Loop corridor's land-readiness performance compare with internal milestones and peer corridors?",
        "options": [
          "Possession is 62% (vs 85% target), formed/ready sites are 41% (vs 70% end-2026 milestone), 3 of 8 packages are handed over, and gazette→possession is tracking 19 months (vs 14 months median)",
          "Possession is 94%, formed sites are 85%, and gazette→possession is 14 months",
          "All 5 segments have sequenced utilities advance works ready for main-works tender"
        ],
        "answer": 0,
        "explain": "Docs A, B, and G show 62% possession, 41% formed land, 3/8 handovers, 19-month vs 14-month median, and utilities unsequenced in 3 of 5 segments."
      },
      {
        "type": "blank",
        "question": "[P2] In Doc B, household compensation take-up is 71% (target 90%) and firm relocation packages signed stand at ____ (target 80%), while only 2 of 6 quarterly joint meetings issued a written recovery action.",
        "answers": [
          "54%",
          "54 percent"
        ],
        "model": "54%",
        "explain": "Doc B shows firm relocation packages at 54% (SMEs cite unclear timelines), and Doc G shows only 2 of 6 quarterly joint meetings issued written recovery actions when KPIs slipped."
      },
      {
        "type": "choice",
        "question": "[Implication] What happens if main works are tendered before formed-land packages and settlements are ready?",
        "options": [
          "Contractors warn of inflated claims and idle plant costs, SMEs face uncoordinated disruption, and public trust reads the slippage as a policy-delivery gap",
          "Claim costs fall automatically because contractors absorb idle plant expenses",
          "Rehousing slots in the two tight districts expand immediately"
        ],
        "answer": 0,
        "explain": "Doc D warns of inflated claims and idle plant costs, while Doc C highlights community backlash and a 'policy-delivery gap' if clearance surges outpace rehousing and SME relocation."
      }
    ],
    "options": [
      {
        "type": "choice",
        "question": "[Criteria] Which criteria should guide the comparison of Options 1, 2, and 3?",
        "options": [
          "Raising works-ready site share on time, lifting household and firm settlement rates, and containing claim/fiscal risks within Treasury limits",
          "Maximising gazettal counts regardless of formed-land readiness",
          "Awarding Q1 2027 contracts regardless of 71% compensation take-up"
        ],
        "answer": 0,
        "explain": "The model evaluates options on works-ready site delivery, household/firm settlement rates, and claim/fiscal containment."
      },
      {
        "type": "choice",
        "question": "[Trade-off] Why is neither Option 1 alone nor Option 3 alone sufficient?",
        "options": [
          "Option 1 invites contractor claims and backlash at 71% take-up, while Option 3 raises trust but alone does not fix utilities/access bottlenecks on formed land",
          "Option 1 is too slow to start, while Option 3 permanently raises ex-gratia ceilings",
          "Option 1 locks packages to ready sites, while Option 3 cancels the 2030 target"
        ],
        "answer": 0,
        "explain": "Doc F notes Option 1 clashes with claim discipline and take-up, whereas Option 3's compensation surge alone does not solve utilities/access bottlenecks—making an Option 2 + targeted Option 3 hybrid strongest."
      },
      {
        "type": "blank",
        "question": "[Choice + objection] To answer Doc C's critique that the public dashboard only counts gazettals, the hybrid replaces gazette-only reporting with a joint resumption-to-formed-land timetable and district-level ____ and compensation take-up KPIs.",
        "answers": [
          "ready-site",
          "formed-land",
          "ready-site KPIs",
          "formed-land KPIs"
        ],
        "model": "ready-site",
        "explain": "Doc C demanded district-level ready-site KPIs and compensation dashboards; the model reports both within six months."
      },
      {
        "type": "choice",
        "question": "[Budget check] How does the hybrid (Option 2 milestone gates + targeted Option 3 surge) fit Treasury's note in Doc E?",
        "options": [
          "It stays within the time-limited HK$180–260 million 3-year envelope for rehousing, SME grants, and utilities advance works, while locking works disbursement to ready-site milestones",
          "It relies on open-ended contingency funds for contractor claims",
          "It enacts large permanent increases to ex-gratia compensation ceilings"
        ],
        "answer": 0,
        "explain": "Doc E accepts HK$180–260M over 3 years (~HK$200M surge) if targeted, time-bound, audited for take-up, and paired with milestone-locked works disbursement."
      }
    ],
    "recommend": [
      {
        "type": "choice",
        "question": "[Who / When / Where] Who is the named lead bureau and what is the phased rollout?",
        "options": [
          "Development Bureau as single lead bureau; immediate dashboard + utilities sequencing; Q1–Q2 rehousing/SME relocation surge; 12-month review",
          "Three departments share equal uncoordinated oversight with no named lead",
          "Delay utilities sequencing until after all main-works contracts are awarded in Q1 2027"
        ],
        "answer": 0,
        "explain": "The model names Development Bureau as lead, starting with immediate dashboard/utilities sequencing, a Q1–Q2 compensation/relocation surge, and a 12-month review."
      },
      {
        "type": "blank",
        "question": "[Resources / Support] The time-limited rehousing facilitation, SME relocation grants, and utilities advance works should be funded within Treasury's ____ million three-year envelope.",
        "answers": [
          "HK$180–260",
          "180–260",
          "HK$180-260",
          "180-260"
        ],
        "model": "HK$180–260",
        "explain": "Doc E and the model specify a time-limited HK$180–260 million envelope over three years, keeping recurrent administration lean."
      },
      {
        "type": "choice",
        "question": "[KPIs / Review] Which KPIs should be tracked quarterly and at the 12-month review?",
        "options": [
          "Formed-land percentage, household and firm compensation take-up (reported by district within 6 months), tender-ready packages (out of 8), and quarterly written recovery actions",
          "Gazettal notices issued only",
          "Total number of idle-plant contractor claims settled"
        ],
        "answer": 0,
        "explain": "The model tracks formed-land %, take-up by district (within 6 months), tender-ready packages, and quarterly recovery triggers."
      },
      {
        "type": "choice",
        "question": "[Approval] How does the recommendation manage residual risks such as short-term date slips or judicial-review noise?",
        "options": [
          "Keep ready-site gates before releasing works packages and publish transparent quarterly recovery plans rather than awarding main works on unready segments",
          "Award main works on all unready segments immediately to deter judicial reviews",
          "Suspend all public reporting of KPIs for 12 months"
        ],
        "answer": 0,
        "explain": "The closing states that short-term slips and judicial-review noise are mitigated through transparent recovery plans rather than awarding main works on unready segments."
      }
    ]
  },
  "maintenance-tender-support-2026-11-16": {
    "sort": [
      {
        "type": "choice",
        "question": "[Role / Audience / Task] Who are you advising, and what is your role in this paper?",
        "options": [
          "AO in the Development Bureau advising the Building Renewal Committee on Phase 1 of the Maintenance Support Office",
          "Chief Building Surveyor issuing a statutory enforcement order to owners' committees",
          "Procurement manager in the Jade Small Works Federation bidding for a central contract"
        ],
        "answer": 0,
        "explain": "The task sets you as an Administrative Officer in the Development Bureau advising the Building Renewal Committee on the first phase of a proposed Maintenance Support Office."
      },
      {
        "type": "choice",
        "question": "[P1 / P2] Which two distinct procurement problems emerge from the 60-tender review in Doc A?",
        "options": [
          "Apparent competition overstating real choice (common ownership) and combined professional roles lacking independent scope review",
          "Excessive tender deposits and a shortage of licensed contractors citywide",
          "Delayed fee refunds and mandatory electronic-only bid submissions"
        ],
        "answer": 0,
        "explain": "Doc A shows 24 tenders had <3 compliant bids and 9 more fell below 3 independent bidders after common ownership checks, while 7 of 17 combined assessment/supervision contracts lacked independent scope review."
      },
      {
        "type": "blank",
        "question": "[Options] Option 3 provides free templates, separate rolling lists, and managed scoring for up to ____ projects, including fee relief for eligible committees.",
        "answers": [
          "40",
          "forty"
        ],
        "model": "40",
        "explain": "Doc C specifies managed scoring for up to 40 projects under Option 3 (at $6.6 million, opening in ten weeks)."
      },
      {
        "type": "choice",
        "question": "[Objections / Constraints] What funding and launch-time ceilings bind the Committee in Doc C?",
        "options": [
          "Up to $7 million and opening within 12 weeks, with owners retaining the final award decision",
          "Up to $11 million and opening within 18 weeks, with the Office selecting contractors",
          "Up to $2 million and opening within 6 weeks, with enforcement transferred to the Office"
        ],
        "answer": 0,
        "explain": "Doc C states the Committee can allocate up to $7 million, support must open within 12 weeks, owners retain the final award decision, and the regulator keeps enforcement."
      },
      {
        "type": "blank",
        "question": "[Delivery] Under Doc D, prequalification lists should allow applications every ____ and issue written reasons for refusal with an independent review.",
        "answers": [
          "quarter",
          "3 months",
          "three months"
        ],
        "model": "quarter",
        "explain": "Doc D advises allowing applications every quarter, issuing written refusal reasons, and providing a review by someone outside the original assessment."
      }
    ],
    "problems": [
      {
        "type": "choice",
        "question": "[P1] In Doc A, how many of the 60 reviewed tenders had fewer than three independent bidders despite receiving at least three bids?",
        "options": [
          "24 tenders",
          "9 tenders",
          "17 tenders"
        ],
        "answer": 1,
        "explain": "Doc A notes 24 tenders received fewer than three compliant bids, and a separate group of 9 tenders received at least three bids but fewer than three independent bidders once common ownership was checked."
      },
      {
        "type": "blank",
        "question": "[P2] Among the 17 consultant contracts combining condition assessment, specification writing, and works supervision, ____ files lacked a documented independent review of the scope.",
        "answers": [
          "7",
          "seven"
        ],
        "model": "7",
        "explain": "Doc A reports that 7 of the 17 combined consultant contracts lacked a documented independent scope review, weakening scrutiny of whether repair scopes were excessive."
      },
      {
        "type": "choice",
        "question": "[Implication] Why does the fee structure in Doc A matter alongside weak scope scrutiny?",
        "options": [
          "13 of the 22 committees wanting evaluation help said the standard fee would be hard to pay without a waiver, deterring those most in need",
          "All 40 surveyed committees refused to use free templates without a cash rebate",
          "Consultants cannot submit bids unless committees pay the standard evaluation fee upfront"
        ],
        "answer": 0,
        "explain": "Without fee relief, resource-poor committees (13 of 22 wanting evaluation help) may skip independent evaluation support even when facing concentrated roles or limited competition."
      }
    ],
    "options": [
      {
        "type": "choice",
        "question": "[Criteria] Which four evaluation criteria does the task specify for comparing the three proposals?",
        "options": [
          "Competition, independence, affordability, and delivery",
          "Speed of enforcement, centralisation, revenue generation, and publicity",
          "Staff headcount, legal penalties, digital maturity, and export potential"
        ],
        "answer": 0,
        "explain": "The task explicitly instructs comparing the three proposals on competition, independence, affordability, and delivery."
      },
      {
        "type": "choice",
        "question": "[Trade-off] Why is Option 1 ($1.4m, 6 weeks) insufficient on its own despite being cheap and fast?",
        "options": [
          "Requiring a prior public contract restricts new firms, and resource-poor committees are left to verify conflicts and score bids themselves",
          "It exceeds the $7 million budget ceiling and takes 18 weeks to launch",
          "It removes owners' final award discretion and centralises all supervision"
        ],
        "answer": 0,
        "explain": "Option 1 requires a public contract completed in the last three years (excluding capable private-sector entrants) and leaves conflict checks and scoring to owners."
      },
      {
        "type": "blank",
        "question": "[Choice + objection] To address the Jade Small Works Federation's concern about entry barriers, Option 3 should assess independently verified ____ work of comparable size and complexity against the same published standards.",
        "answers": [
          "private",
          "private-sector",
          "private sector"
        ],
        "model": "private",
        "explain": "Doc B (Jade Small Works Federation) urges accepting independently verified private work of comparable size and complexity so competent new firms are not excluded."
      },
      {
        "type": "choice",
        "question": "[Budget check] How do Options 2 and 3 compare against the Committee's $7 million and 12-week limits?",
        "options": [
          "Option 2 ($11m, 18 weeks) breaches both limits and removes owner discretion; Option 3 ($6.6m, 10 weeks) fits within both",
          "Both Option 2 and Option 3 exceed $7 million and require an 18-week lead time",
          "Option 2 fits the budget at $6.6 million while Option 3 costs $11 million"
        ],
        "answer": 0,
        "explain": "Option 2 costs $11 million and takes 18 weeks (exceeding $7m and 12 weeks), whereas Option 3 costs $6.6 million and opens in 10 weeks."
      }
    ],
    "recommend": [
      {
        "type": "blank",
        "question": "[Who / When / Where] Under the recommended Option 3, the Maintenance Support Office should publish entry criteria, scoring weights, and sample documents by week ____.",
        "answers": [
          "10",
          "ten"
        ],
        "model": "10",
        "explain": "Option 3 opens within ten weeks, and the model paper specifies publishing entry criteria, scoring weights, and sample documents by week ten."
      },
      {
        "type": "choice",
        "question": "[Resources / Support] How should conflict checks and role independence be structured on assisted projects?",
        "options": [
          "Assign ownership and declaration checks to an officer outside the scoring panel, replace conflicted assessors, and keep the surveyor and supervision consultant independent",
          "Let the scoring panel self-certify conflicts and allow one firm to handle inspection, design, and supervision",
          "Transfer all enforcement powers from the regulator to the Maintenance Support Office"
        ],
        "answer": 0,
        "explain": "Doc D and the model paper require ownership checks outside the scoring panel, substituting conflicted assessors, referring possible collusion to the regulator, and separating surveyor and supervision roles."
      },
      {
        "type": "choice",
        "question": "[KPIs / Review] Which set of indicators should the Committee examine at the six-month review?",
        "options": [
          "Independent compliant bids per tender, new-firm entry/rejection rates, conflicts resolved before scoring, fee-relief uptake, re-tendering reasons, and time to award",
          "Total fines collected by the Office and total number of central contractor appointments",
          "Number of templates downloaded without tracking bid independence or award delays"
        ],
        "answer": 0,
        "explain": "The model closing sets out these six-month indicators to verify whether credible choice increased without excessive delays or excluding smaller firms."
      },
      {
        "type": "choice",
        "question": "[Approval] How does the recommendation protect owners' decision-making when competition is thin?",
        "options": [
          "Give owners a comparative score summary and shortlist rationale, including the option to re-tender if competition is insufficient",
          "Require owners to accept the single highest-scoring bid without explanation",
          "Allow the Office to sign the repair contract on the committee's behalf"
        ],
        "answer": 0,
        "explain": "Doc B (Neighbourhood Owners Panel), Doc C, and Doc D support giving owners a comparative score summary, reasons for the recommendation, and the right to re-tender."
      }
    ]
  },
  "multilingual-app-access-2026-11-16": {
    "sort": [
      {
        "type": "choice",
        "question": "[Role / Audience / Task] What is your role and target audience in this paper?",
        "options": [
          "AO in the Digital Services Bureau writing an internal discussion paper for the Public Services Committee on ethnic minority app access",
          "Community centre caseworker requesting extra overtime from the Treasury",
          "Software vendor proposing a citywide rebuild of all twelve government apps"
        ],
        "answer": 0,
        "explain": "The task places you as an Administrative Officer in the Digital Services Bureau advising the Public Services Committee."
      },
      {
        "type": "choice",
        "question": "[P1 / P2] What are the two main barriers to completing applications shown in Docs A and B?",
        "options": [
          "Language support stops at landing pages before forms/errors, and application steps are hard to recover from when uploads or sessions fail",
          "Smartphone ownership is zero among participants and community centres refuse to offer appointments",
          "Eligibility rules ban ethnic minority residents from applying for transport allowances"
        ],
        "answer": 0,
        "explain": "Doc A shows translated landing pages link to untranslated forms/validation messages, while failed uploads, repeated fields, and expiring sessions block completion across both groups."
      },
      {
        "type": "blank",
        "question": "[Options] Option 3 phases in assisted appointments and an interpreted callback service by week ____, followed by translated key steps and simpler uploads by week 12.",
        "answers": [
          "6",
          "six"
        ],
        "model": "6",
        "explain": "Doc C specifies that Option 3 starts assisted appointments and an interpreted callback service by week six, meeting the eight-week start requirement."
      },
      {
        "type": "choice",
        "question": "[Objections / Constraints] Which resource and governance limits apply to the six-month pilot in Doc C?",
        "options": [
          "Up to $5 million budget, start at least one improvement within 8 weeks, and the two service departments retain identity and eligibility checks",
          "Up to $6.4 million budget, 16-week minimum start, and centres take over eligibility decisions",
          "No pilot budget limit, provided all 12 service apps are rebuilt simultaneously"
        ],
        "answer": 0,
        "explain": "Doc C caps spending at $5 million, requires starting at least one improvement within 8 weeks, and keeps identity and eligibility checks with the two service departments."
      },
      {
        "type": "blank",
        "question": "[Delivery] Under Doc D, apps and pilot centres can link restarts and assisted submissions using the same randomly generated ____ with applicants' agreement.",
        "answers": [
          "reference",
          "reference number"
        ],
        "model": "reference",
        "explain": "Doc D recommends using the same randomly generated reference for each started application (with consent) so restarts and channel switches are not miscounted."
      }
    ],
    "problems": [
      {
        "type": "choice",
        "question": "[P1] In Doc A's task test, how did completion rates compare between participants who preferred an available language and those who preferred another language?",
        "options": [
          "75% (60 of 80) completed when preferring an available language, versus 35% (42 of 120) when preferring another language",
          "90% (72 of 80) completed versus 65% (78 of 120)",
          "50% in both groups because neither could find the application form"
        ],
        "answer": 0,
        "explain": "Using total group size as denominator: 60/80 = 75% for available-language preference vs 42/120 = 35% for another language (with non-random group assignment noted)."
      },
      {
        "type": "blank",
        "question": "[P2] Over four weeks, the three centres logged 160 help requests: staff helped 96 submit on first contact, booked follow-ups for 40, and could not secure an interpreter that week for ____.",
        "answers": [
          "24",
          "twenty-four"
        ],
        "model": "24",
        "explain": "Doc B states 96 completed on first contact, 40 booked follow-ups, and 24 could not secure an interpreter that week."
      },
      {
        "type": "choice",
        "question": "[Implication] Why does Doc A caution against attributing the 75% vs 35% completion gap solely to language?",
        "options": [
          "Groups were not randomly assigned, and both groups also faced failed uploads, repeated address fields, and expiring sessions",
          "The 120 participants who preferred another language were ineligible for the test benefits",
          "All translated landing pages already contained full error-message translations"
        ],
        "answer": 0,
        "explain": "Doc A notes groups were not randomly assigned and both groups suffered usability/recovery barriers, so tests cannot isolate the effect of each barrier."
      }
    ],
    "options": [
      {
        "type": "choice",
        "question": "[Criteria] Which criteria does the task ask you to use when comparing the three proposals?",
        "options": [
          "Likely improvement in completion, accessibility, cost, and delivery time",
          "Number of languages on FAQs alone and software vendor profit",
          "Removal of identity checks and elimination of all in-person centres"
        ],
        "answer": 0,
        "explain": "The task specifies comparing likely improvement in completion, accessibility, cost, and delivery time."
      },
      {
        "type": "choice",
        "question": "[Trade-off] Why do Option 1 and Option 2 fall short of the Committee's requirements?",
        "options": [
          "Option 1 ($2.2m, 6 weeks) only translates summaries/FAQs and leaves forms/errors untranslated; Option 2 ($6.4m, 16 weeks) breaches both cost and 8-week limits and lacks assisted service",
          "Option 1 costs $6.4 million while Option 2 only translates landing pages",
          "Option 2 finishes in 6 weeks but removes save-and-return functionality"
        ],
        "answer": 0,
        "explain": "Option 1 improves discovery but not form completion; Option 2 exceeds the $5m ceiling ($6.4m) and 8-week start limit (16 weeks) and omits assisted service."
      },
      {
        "type": "blank",
        "question": "[Choice + objection] To address Riverside Residents Network's reluctance to show documents to a neighbour, Option 3 offers trained ____ by appointment or callback for languages beyond the three digital ones.",
        "answers": [
          "interpreters",
          "advisers",
          "trained interpreters"
        ],
        "model": "interpreters",
        "explain": "Option 3 keeps interpreted appointments/callbacks available with trained interpreters so residents do not have to rely on neighbours or friends."
      },
      {
        "type": "choice",
        "question": "[Budget check] How does Option 3 fit the Committee's budget and capacity parameters?",
        "options": [
          "It costs $4.8 million (within the $5m ceiling), starts assisted service by week 6, and funds bilingual review plus 50 appointments per week across the three centres",
          "It costs $5.2 million and requires rebuilding all twelve public service apps",
          "It costs $2.2 million and funds 500 appointments per week citywide"
        ],
        "answer": 0,
        "explain": "Doc C states Option 3 costs $4.8 million, starts by week 6, translates 3 demand-selected languages by week 12, and covers 50 appointments/week across the 3 centres."
      }
    ],
    "recommend": [
      {
        "type": "choice",
        "question": "[Who / When / Where] How should responsibilities be divided when implementing Option 3?",
        "options": [
          "Digital Services Bureau coordinates the two service departments and three centres; service owners approve translated eligibility wording; residents test the flow before release",
          "Community centres rewrite eligibility rules and replace the two service departments",
          "Translators launch revised forms without service-owner approval"
        ],
        "answer": 0,
        "explain": "Doc D and the model paper keep eligibility wording approval with service owners, coordination with the Bureau, and user testing with residents."
      },
      {
        "type": "blank",
        "question": "[Resources / Support] The Bureau should review interpreter demand and waiting times weekly and rebalance the ____ weekly appointments across the three pilot centres.",
        "answers": [
          "50",
          "fifty"
        ],
        "model": "50",
        "explain": "Doc C budgets 50 appointments per week across the three centres; the model paper recommends weekly monitoring and rebalancing."
      },
      {
        "type": "choice",
        "question": "[KPIs / Review] How should completion be measured at the six-month review?",
        "options": [
          "Share of distinct started applications completed and acknowledged within 14 days (linked by consented reference), abandonment by step, time to interpreted support, compared against a 4-week baseline and 2 non-pilot centres",
          "Raw session counts without linking restarts or assisted submissions",
          "Total page views on translated landing pages alone"
        ],
        "answer": 0,
        "explain": "Doc D and the model paper specify distinct started applications completed within 14 days, 4-week baseline, 2 comparison centres, and short interviews for non-starters."
      },
      {
        "type": "choice",
        "question": "[Approval] What condition should govern whether to expand Option 3 after six months?",
        "options": [
          "Expand components that raise completion without widening gaps or exceeding the $4.8m budget, and revise those leaving barriers unresolved",
          "Automatically expand all components citywide regardless of cost or abandonment data",
          "Cancel assisted appointments immediately once digital landing pages are translated"
        ],
        "answer": 0,
        "explain": "The model closing ties expansion to demonstrated completion gains without widening gaps or exceeding budget."
      }
    ]
  },
  "new-industrial-2026-10-29": {
    "sort": [
      {
        "type": "choice",
        "question": "[Role / Audience / Task] Who are you writing for and what is your role?",
        "options": [
          "AO in the Innovation and Technology Bureau preparing a 500–800 word internal discussion paper for the Permanent Secretary and senior management",
          "Director of a university TTO lobbying for basic research grants only",
          "Treasury officer auditing tax receipts for retail chains"
        ],
        "answer": 0,
        "explain": "The task sets you as an AO in the Innovation and Technology Bureau preparing an internal discussion paper (500–800 words) for senior management / Permanent Secretary."
      },
      {
        "type": "choice",
        "question": "[P1 / P2] Which two core problems emerge from Docs A, B, and G?",
        "options": [
          "Weak post-award scene validation and slow disbursement leaving SMEs/micro-firms behind, plus thin R&D commercialisation and 18-month talent outflow",
          "Over-subscription of micro-firm grants and excessive university licensing speed",
          "Zero demand for shared pilot-plant bookings and 100% retention of subsidised hires"
        ],
        "answer": 0,
        "explain": "Only 34% of small-scheme awardees had scene validation within 9 months (disbursement avg 5.2 months; micro-firms 22% of awards vs 41% of stock), while only 7.5% of disclosures closed licences and 39% of subsidised hires exited by 18 months."
      },
      {
        "type": "blank",
        "question": "[Options] Option 2 keeps ceilings near current levels (~HK$2.8m / ~HK$15m) but holds ____% of funds until verified scene validation, while adding shared pilot-plant capacity.",
        "answers": [
          "40",
          "forty"
        ],
        "model": "40",
        "explain": "Doc F describes releasing 40% of funds only after verified scene validation under Option 2."
      },
      {
        "type": "choice",
        "question": "[Objections / Constraints] What is the Treasury / Financial Services Bureau's stance in Doc E?",
        "options": [
          "Opposes permanent ceiling expansion, but accepts time-limited HK$180–250m top-ups over 3 years for shared pilot plants/audits if recurrent admin stays lean",
          "Approves raising all small-scheme ceilings to HK$3.5m permanently with open-ended headcount",
          "Rejects milestone-based disbursement and prefers unconditional upfront grants"
        ],
        "answer": 0,
        "explain": "Doc E resists permanent ceiling expansion but is open to HK$180–250m time-limited top-ups over 3 years for shared pilot plants and scene-validation audits, plus time-bound talent top-ups with clawback rules."
      },
      {
        "type": "blank",
        "question": "[Delivery] Under the model recommendation, ITB should publish uptake and 18-month retention by firm size within ____ months, while TID ring-fences micro-firm pilot-plant slots.",
        "answers": [
          "6",
          "six"
        ],
        "model": "6",
        "explain": "The model recommendation assigns ITB to publish uptake and 18-month retention by firm size within six months, and TID to ring-fence micro-firm pilot-plant slots."
      }
    ],
    "problems": [
      {
        "type": "choice",
        "question": "[P1] What do Docs B and G reveal about small-scheme delivery and micro-firm (<20 staff) participation?",
        "options": [
          "Only 34% had a documented scene-validation visit within 9 months, first disbursement averaged 5.2 months (target 3), and micro-firms got 22% of awards vs 41% of eligible stock",
          "90% had scene validation within 3 months and micro-firms received 60% of awards",
          "First disbursement took 1.5 months and shared pilot plants had zero waiting time"
        ],
        "answer": 0,
        "explain": "Doc G gives 34% scene-validation coverage within 9 months, 5.2 months to first disbursement (vs 3-month target), and 22% micro-firm award share vs 41% of eligible stock."
      },
      {
        "type": "blank",
        "question": "[P2] Public labs recorded ~1,140 disclosures in 2025 but closed only 86 licensing deals (about ____%), while 39% of subsidised I&T hires exited within 18 months.",
        "answers": [
          "7.5",
          "7.5%"
        ],
        "model": "7.5",
        "explain": "Doc A reports 86 licensing deals out of ~1,140 disclosures (~7.5%), and 61% talent retention at 18 months (39% exit rate in Doc B)."
      },
      {
        "type": "choice",
        "question": "[Implication] Why do these gaps threaten New Industrialisation outcomes?",
        "options": [
          "Public funds may buy idle equipment, micro-firms and new-town SMEs (9% Industry 4.0 use vs 18% urban) fall behind, and acceleration projects slip when talent exits mid-pilot",
          "Universities will stop filing any research disclosures",
          "Treasury will be forced to double permanent recurrent headcount immediately"
        ],
        "answer": 0,
        "explain": "Idle equipment, widening SME/new-town gaps (9% vs 18%), hesitant co-investment, and mid-pilot slippage on acceleration projects are the core implications."
      }
    ],
    "options": [
      {
        "type": "choice",
        "question": "[Criteria] Which criteria best align with Docs C, E, and F for comparing the options?",
        "options": [
          "Verified early adoption/scene validation, commercialisation and talent retention, and lean recurrent spending",
          "Maximising headline award counts regardless of validation",
          "Eliminating co-investment requirements for acceleration projects"
        ],
        "answer": 0,
        "explain": "The model opening and learnPoints frame the criteria around verified SME uptake/validation, commercialisation pathways, and tight recurrent limits."
      },
      {
        "type": "choice",
        "question": "[Trade-off] Why does Option 1 (raise ceilings to ~HK$3.5m and cut 30% of form fields) fail the criteria?",
        "options": [
          "It risks soft-money awards without scene validation or co-investment and faces resistance from both Jade Manufacturers Alliance (Doc C) and Treasury (Doc E)",
          "It takes too long because it requires building new university labs",
          "It forces 40% milestone holds that slow down all small-scheme applications"
        ],
        "answer": 0,
        "explain": "Both Doc C and Doc E oppose raising headline ceilings without validation, co-investment, and quality checks."
      },
      {
        "type": "blank",
        "question": "[Choice + objection] Combining Option 2 with selected Option 3 elements addresses Doc D's warning against '____ licences' by pairing TTO KPIs with industry co-investment and factory-floor pilot capacity.",
        "answers": [
          "forced",
          "forced licences"
        ],
        "model": "forced",
        "explain": "Doc D warns that pushing commercialisation KPIs without IP clarity and industry co-investment produces 'forced licences' with little factory uptake."
      },
      {
        "type": "choice",
        "question": "[Budget check] How do Option 2 (~HK$200m over 3 years) and Option 3 (~HK$90m pilot) relate to Doc E's fiscal envelope?",
        "options": [
          "Option 2's ~HK$200m capital for shared pilot plants fits Treasury's HK$180–250m 3-year envelope, while Option 3's retention top-ups must be time-bound with exit/clawback rules",
          "Both options violate Treasury's ceiling because they permanently expand grant caps",
          "Treasury forbids any funding for shared pilot plants or scene-validation audits"
        ],
        "answer": 0,
        "explain": "Doc E accepts HK$180–250m over 3 years for shared pilot plants/audits and requires time-bound retention top-ups with clear exit and clawback rules."
      }
    ],
    "recommend": [
      {
        "type": "choice",
        "question": "[Who / When / Where] What phased rollout does the model recommendation set out?",
        "options": [
          "Q1 design and audit protocol; Q2–Q3 pilot in two manufacturing clusters; ITB publishes uptake/retention by firm size in 6 months; TID ring-fences micro-firm pilot-plant slots",
          "Immediate citywide mandate across all sectors in Month 1 with no audit protocol",
          "Defer all pilot-plant bookings for 3 years until TTO median licence time drops below 6 months"
        ],
        "answer": 0,
        "explain": "The model recommendation specifies Q1 design + audit protocol, Q2–Q3 pilot in two clusters, ITB dashboard within 6 months, and TID ring-fenced slots."
      },
      {
        "type": "blank",
        "question": "[Resources / Support] To mitigate the residual risk of audit bottlenecks and slower headline awards, the model recommends a small dedicated ____ team rather than new open-ended grant ceilings.",
        "answers": [
          "validation",
          "scene-validation",
          "audit"
        ],
        "model": "validation",
        "explain": "The model closing identifies audit capacity as the residual risk, mitigated with a small dedicated validation team."
      },
      {
        "type": "choice",
        "question": "[KPIs / Review] When should the pilot be reviewed and against which KPIs?",
        "options": [
          "Review at 12–18 months against scene-validation coverage, micro-firm uptake, and 18-month retention KPIs",
          "Review at 3 months based solely on total grant dollars disbursed",
          "Review at 5 years using only total patent disclosures"
        ],
        "answer": 0,
        "explain": "The model recommendation sets a 12–18 month review against validation coverage, micro-firm uptake, and retention KPIs."
      },
      {
        "type": "choice",
        "question": "[Approval] Which element of Option 3 should be kept in the recommended hybrid package?",
        "options": [
          "Time-limited retention/TTO KPI pilot with exit and clawback rules, alongside Option 2's milestone holds and shared pilot-plant capacity",
          "Unlimited permanent housing subsidies for all manufacturing workers",
          "Raising small-scheme ceilings to HK$3.5m without validation"
        ],
        "answer": 0,
        "explain": "A time-limited retention/TTO KPI pilot aligns with Doc E's clawback/exit requirement and complements Option 2's factory-floor focus."
      }
    ]
  },
  "minimum-wage-compliance-2026-11-25": {
    "sort": [
      {
        "type": "choice",
        "question": "[Role / Audience / Task] What is your role and audience for this discussion paper?",
        "options": [
          "AO in the Labour Bureau preparing an internal discussion paper for the Committee on Wage Compliance",
          "Payroll software vendor pitching a mandatory digital platform to small retailers",
          "Union representative filing a complaint against an individual shop"
        ],
        "answer": 0,
        "explain": "The task sets you as an Administrative Officer in the Labour Bureau advising the Committee on Wage Compliance."
      },
      {
        "type": "choice",
        "question": "[P1 / P2] Which two compliance problems are identified in Doc A after the wage-floor increase?",
        "options": [
          "Omitted compulsory opening/closing duties (with only planned rosters kept) and employers confusing the monthly record-keeping threshold with a wage level or exemption",
          "Excessive digital reporting burdens and over-payment of overtime allowances",
          "Refusal of banks to process payrolls and lack of a statutory hourly wage floor"
        ],
        "answer": 0,
        "explain": "Doc A highlights omitted opening/closing hours (depression of effective hourly pay) and misinterpreting the monthly hours-recording threshold as a wage level or exemption."
      },
      {
        "type": "blank",
        "question": "[Options] Option 3 publishes paper and spreadsheet tools citywide and reassigns officers to check employers with ____ discrepancy complaints, supported by a confidential reporting channel.",
        "answers": [
          "repeat",
          "repeated",
          "recurring"
        ],
        "model": "repeat",
        "explain": "Doc C describes Option 3 as targeting employers with repeat discrepancy complaints using reassigned officers and a confidential reporting channel."
      },
      {
        "type": "choice",
        "question": "[Objections / Constraints] What delivery constraints bind the Bureau in Doc C?",
        "options": [
          "The next payroll cycle is the earliest start for revised guidance; officers can be reassigned from routine advisory work, but there is no approval for a new payroll platform",
          "A new mandatory digital payroll platform is already funded and approved",
          "Inspectors cannot be reassigned from routine advisory work for a pilot"
        ],
        "answer": 0,
        "explain": "Doc C notes the next cycle is the earliest opportunity, advisory officers can be reassigned, and there is no approval for a new payroll platform."
      },
      {
        "type": "blank",
        "question": "[Delivery] Under Doc D, targeted pilot findings and any later ____ sample must be reported separately.",
        "answers": [
          "representative"
        ],
        "model": "representative",
        "explain": "Doc A notes complaint-led inspections are not representative, so Doc D requires reporting targeted findings separately from any later representative sample."
      }
    ],
    "problems": [
      {
        "type": "choice",
        "question": "[P1] Why does a correct hourly rate on a payslip fail to guarantee compliance in Doc A?",
        "options": [
          "Compulsory opening and closing duties were omitted from payroll, and planned shift rosters did not reflect swaps or actual finishing times",
          "Employers were barred from paying monthly salaries",
          "Workers refused to sign digital timesheets"
        ],
        "answer": 0,
        "explain": "Omitting compulsory opening/closing duties lowers effective hourly pay, and relying on planned rosters forces inspectors to reconstruct actual hours from multiple records."
      },
      {
        "type": "blank",
        "question": "[P2] Several employers mistakenly treated the revised monthly record-keeping threshold as a wage level or as an ____ from the hourly wage floor.",
        "answers": [
          "exemption"
        ],
        "model": "exemption",
        "explain": "Doc A states some employers treated the monthly record-keeping threshold as a wage level and others treated it as an exemption from the hourly wage floor."
      },
      {
        "type": "choice",
        "question": "[Implication] What does Doc A note as a limitation of the complaint-led inspection evidence?",
        "options": [
          "Because most inspected firms were selected following complaints, the Bureau cannot estimate how common these problems are across Jade",
          "Complaint-led inspections prove that 100% of small retailers are non-compliant",
          "Inspectors found no discrepancies in any complaint-led files"
        ],
        "answer": 0,
        "explain": "Doc A and the model paper note that complaint-led reviews identify risks but cannot estimate citywide prevalence without a representative sample."
      }
    ],
    "options": [
      {
        "type": "choice",
        "question": "[Criteria] Which concerns must the option comparison specifically address per the task and Docs B–D?",
        "options": [
          "Staff capacity, workers' willingness to report, accessibility for paper-based firms, and delivery feasibility before the next cycle",
          "Cost of building a new payroll app and export competitiveness",
          "Replacing all shift rosters with biometric scanners"
        ],
        "answer": 0,
        "explain": "The task asks to address staff capacity and workers' willingness to report, while Doc B–D highlight paper-roster accessibility and platform constraints."
      },
      {
        "type": "choice",
        "question": "[Trade-off] Why is Option 2 (immediate digital return) unfeasible now?",
        "options": [
          "It requires an unapproved new platform, implementation authority, and staff training, and places the heaviest burden on paper-based small shops",
          "It costs less than Option 1 but takes only one day to deploy",
          "It fails to collect standardised payroll and hours data"
        ],
        "answer": 0,
        "explain": "Doc C states the Bureau has no approval for a new payroll platform, and Doc B (Small Retailers Federation) notes paper-based shops cannot replace payroll systems immediately."
      },
      {
        "type": "blank",
        "question": "[Choice + objection] To address Shift Workers Network's concern that staff hesitate to flag their own manager, Option 3 provides a ____ reporting channel and lets workers and employers request corrections.",
        "answers": [
          "confidential"
        ],
        "model": "confidential",
        "explain": "Doc C and the model recommendation include a confidential reporting/referral route before the next payroll closes."
      },
      {
        "type": "choice",
        "question": "[Budget check] How does Option 3 handle staff capacity without new platform funding?",
        "options": [
          "It reassigns existing officers from routine advisory work to target repeat-discrepancy employers, while issuing paper and spreadsheet logs citywide",
          "It hires 200 permanent inspectors and buys a new central payroll system",
          "It relies entirely on guidance with zero officer follow-up"
        ],
        "answer": 0,
        "explain": "Doc C allows reassigning officers from routine advisory work for a targeted pilot, avoiding unapproved platform or headcount costs."
      }
    ],
    "recommend": [
      {
        "type": "choice",
        "question": "[Who / When / Where] When should the Labour Bureau release the revised logs and open the confidential referral route?",
        "options": [
          "Release paper and spreadsheet logs clearly separating the hourly rate and monthly threshold, and open the confidential referral route before the next payroll closes",
          "Wait until after three payroll cycles to publish guidance",
          "Deploy the tools only to firms that already use digital payroll software"
        ],
        "answer": 0,
        "explain": "The model recommendation specifies releasing paper/spreadsheet logs before the next cycle and opening the confidential referral route before the next payroll closes."
      },
      {
        "type": "blank",
        "question": "[Resources / Support] Under Doc D, inspectors should compare actual hours with payroll entries, treating planned ____ as supporting material and seeking clarification when entries conflict.",
        "answers": [
          "rosters",
          "shift rosters"
        ],
        "model": "rosters",
        "explain": "Doc D advises treating planned rosters as supporting material and seeking clarification from employers and workers when entries conflict."
      },
      {
        "type": "choice",
        "question": "[KPIs / Review] Which indicators should be reviewed after the pilot cycle?",
        "options": [
          "Corrected payrolls, repeat discrepancies, and time to remedy (with targeted results reported separately from any representative check)",
          "Number of digital returns uploaded to the unapproved platform",
          "Total number of advisory officers transferred away from compliance"
        ],
        "answer": 0,
        "explain": "Doc D and the model closing list corrected payrolls, repeat discrepancies, and time to remedy."
      },
      {
        "type": "choice",
        "question": "[Approval] What further authorisation should the Bureau seek before drawing citywide conclusions?",
        "options": [
          "Authorisation for a representative sample check of establishments",
          "Authorisation to abolish the monthly hours-recording threshold",
          "Authorisation to ban paper shift rosters immediately"
        ],
        "answer": 0,
        "explain": "The model closing recommends seeking authorisation for a representative check before drawing a citywide conclusion."
      }
    ]
  },
  "sugar-levy-options-2026-11-25": {
    "sort": [
      {
        "type": "choice",
        "question": "[Role / Audience / Task] Who are you advising and from which bureau?",
        "options": [
          "AO in the Health Bureau preparing an internal discussion paper for the Working Group on Sugary Drinks",
          "Treasury officer drafting a statutory beverage tax bill with a fixed rate",
          "Retailer representative opposing all voluntary sugar labels"
        ],
        "answer": 0,
        "explain": "The task sets you as an Administrative Officer in the Health Bureau advising the Working Group on Sugary Drinks."
      },
      {
        "type": "choice",
        "question": "[P1 / P2] Which two barriers to lowering sugar purchased in drinks are shown in Doc A?",
        "options": [
          "Inconsistent/unclear sugar information on made-to-order drinks, and meal-deal bundle pricing/larger default portions steering price-sensitive shoppers",
          "A total ban on bottled drinks and mandatory sugar taxes already in force",
          "Over-reporting of substitution data by all non-participating retailers"
        ],
        "answer": 0,
        "explain": "Doc A distinguishes comparability of sugar info (especially made-to-order drinks) from price/default-portion incentives (cheapest meal bundles with larger servings)."
      },
      {
        "type": "blank",
        "question": "[Options] Option 2 pilots labels and reformulation by adding recipe guidance, smaller ____ portions, price monitoring, and tracking of alternatives shoppers actually buy.",
        "answers": [
          "default"
        ],
        "model": "default",
        "explain": "Doc C describes Option 2 as adding recipe guidance, smaller default portions, price monitoring, and recording actual alternative purchases."
      },
      {
        "type": "choice",
        "question": "[Objections / Constraints] What is the current status of a beverage levy in Doc A and Doc C?",
        "options": [
          "Jade has made no decision to impose a levy and specified no rate or start date; any levy requires a separate decision and implementation process",
          "A 20% beverage levy is already scheduled to start next month",
          "The Health Bureau can impose a levy unilaterally using existing staff without consultation"
        ],
        "answer": 0,
        "explain": "Doc A explicitly states Jade has made no decision to impose a levy and has no rate or start date; Doc C notes a levy requires a separate decision and process."
      },
      {
        "type": "blank",
        "question": "[Delivery] Under Doc D, evaluators must record sugar per serving, serving sizes, price, and purchases together, because sugar per serving can fall while total sugar purchased stays high if shoppers buy more ____.",
        "answers": [
          "servings"
        ],
        "model": "servings",
        "explain": "Doc D warns that sugar per serving can fall while total sugar purchased stays high if shoppers buy more servings."
      }
    ],
    "problems": [
      {
        "type": "choice",
        "question": "[P1] Why does the existing voluntary label in Doc A have limited impact on everyday drink choices?",
        "options": [
          "Households can compare bottled products more easily than made-to-order drinks, where shops post sweetness choices but leave sugar content unclear",
          "Bottled drinks are prohibited from displaying any nutrition information",
          "Made-to-order drinks contain zero sugar across all outlets"
        ],
        "answer": 0,
        "explain": "Doc A notes voluntary labels make bottled products easier to compare, whereas made-to-order shops often post sweetness choices without clear sugar content."
      },
      {
        "type": "blank",
        "question": "[P2] Retailer sales returns do not cover all outlets and contain little information about ____ — what shoppers buy in place of a sugary drink.",
        "answers": [
          "substitution",
          "substitutes",
          "alternatives"
        ],
        "model": "substitution",
        "explain": "Doc A notes returns lack information on what shoppers buy in place of a sugary drink, and Doc B (Treasury Branch) calls for a plan to monitor substitution."
      },
      {
        "type": "choice",
        "question": "[Implication] Who is most exposed to bundle pricing and potential levy price effects according to Docs A and B?",
        "options": [
          "Price-sensitive households/shoppers who choose the cheapest meal bundle first, and small beverage shops that lack resources to test recipes or estimate sugar",
          "Only large international bottlers with dedicated R&D labs",
          "Outlets that sell exclusively unsweetened bottled water"
        ],
        "answer": 0,
        "explain": "Doc A/B highlight price-sensitive shoppers choosing cheap bundles (and facing higher costs under a levy without cheap lower-sugar options) and small traders needing practical estimation tools."
      }
    ],
    "options": [
      {
        "type": "choice",
        "question": "[Criteria] Which considerations must the option comparison cover per the task?",
        "options": [
          "Affordability, business adjustment, and evidence gaps",
          "Export tariffs, customs clearance, and tourism arrivals",
          "Mandatory kitchen renovations and daily fines"
        ],
        "answer": 0,
        "explain": "The task instructs comparing labelling, reformulation support, and a possible levy while addressing affordability, business adjustment, and evidence gaps."
      },
      {
        "type": "choice",
        "question": "[Trade-off] Why is Option 1 (expand labels alone) weaker than Option 2 (pilot labels and reformulation)?",
        "options": [
          "Option 1 leaves existing recipes and meal-bundle promotions unchanged, whereas Option 2 tackles default serving sizes, reformulation, and substitution data",
          "Option 1 requires a new tax law while Option 2 does not",
          "Option 1 bans made-to-order drinks from participating"
        ],
        "answer": 0,
        "explain": "Doc C states Option 1 leaves existing recipes and promotions in place; Option 2 adds recipe guidance, smaller defaults, price monitoring, and substitution tracking."
      },
      {
        "type": "blank",
        "question": "[Choice + objection] To help small beverage shops adjust under Option 2, the Health Bureau should provide a practical ____ and display template for estimating sugar in made-to-order drinks.",
        "answers": [
          "recipe"
        ],
        "model": "recipe",
        "explain": "Doc B (Small Beverage Traders Association) and Doc C / model paper specify a recipe and display template for smaller shops."
      },
      {
        "type": "choice",
        "question": "[Budget check] Why does the model reject moving straight to Option 3 (a levy) right now?",
        "options": [
          "Current evidence is insufficient on product definitions, pass-through to prices, and substitution, whereas Option 2 can be tested now using existing staff and willing outlets",
          "Treasury has already rejected any future study of a levy",
          "Option 2 requires passing primary tax legislation before recruiting outlets"
        ],
        "answer": 0,
        "explain": "Doc C allows testing labels/recipes now with existing staff and willing outlets, while Treasury (Doc B) and the model note current evidence is insufficient for a levy decision."
      }
    ],
    "recommend": [
      {
        "type": "choice",
        "question": "[Who / When / Where] What immediate implementation steps should the Health Bureau take under Option 2?",
        "options": [
          "Recruit a mix of willing retailers, collect baseline prices and sales, retain comparable non-pilot outlets for evaluation, and launch the combined label-and-reformulation pilot",
          "Mandate all retailers nationwide to reformulate recipes within 24 hours",
          "Impose a provisional levy on participating outlets only"
        ],
        "answer": 0,
        "explain": "The model recommendation sets out recruiting a mix of retailers, collecting baseline prices/sales, keeping comparable outlets, and launching the combined pilot."
      },
      {
        "type": "blank",
        "question": "[Resources / Support] Participating shops should be asked to keep ____ lower-sugar choices visible so price-sensitive shoppers have accessible alternatives.",
        "answers": [
          "affordable",
          "cheaper"
        ],
        "model": "affordable",
        "explain": "Doc B (Consumers Panel), Doc D, and the model recommendation stress keeping affordable lower-sugar choices visible."
      },
      {
        "type": "choice",
        "question": "[KPIs / Review] Which metrics should the pilot monitor and report after implementation?",
        "options": [
          "Reach, affordability, serving size, total sugar purchased, price changes/promotions, and shifts to uncovered drinks",
          "Only the number of posters printed by the Health Bureau",
          "Levy revenue collected before any levy is enacted"
        ],
        "answer": 0,
        "explain": "Doc D and the model recommendation/closing require tracking serving size, sugar purchased, prices/promotions, reach, affordability, and substitution."
      },
      {
        "type": "choice",
        "question": "[Approval] Under what condition should the Bureau seek approval to study a levy (Option 3) after the pilot?",
        "options": [
          "If significant barriers persist after the pilot, seek approval to study a levy's product coverage and distributional effects",
          "Enact a levy automatically at the end of the pilot without further approval",
          "Rule out studying a levy permanently regardless of pilot results"
        ],
        "answer": 0,
        "explain": "The model closing recommends seeking approval to study a levy's coverage and distributional effects only if significant barriers persist after the pilot."
      }
    ]
  },
  "personalised-ticketing-2026-11-25": {
    "sort": [
      {
        "type": "choice",
        "question": "[Role / Audience / Task] What is your role and target audience?",
        "options": [
          "AO in the Culture and Events Bureau preparing an internal discussion paper for the Public Venue Ticketing Panel",
          "Concert promoter requesting exemption from all resale controls",
          "Privacy commissioner drafting new legislation for private ticketing sites"
        ],
        "answer": 0,
        "explain": "The task sets you as an Administrative Officer in the Culture and Events Bureau advising the Public Venue Ticketing Panel."
      },
      {
        "type": "choice",
        "question": "[P1 / P2] Which two distinct problems are diagnosed in Doc A?",
        "options": [
          "Unfair checkout rush/early sell-outs (with unverified repeat attempts), and marked-up resale alongside lack of a return/reissue route and entry-queue delays from manual name checks",
          "Low public demand for concerts and too many empty seats at public venues",
          "Excessive ticket returns flooding the central reissue portal"
        ],
        "answer": 0,
        "explain": "Doc A separates purchase-window unfairness (rapid repeat attempts, early sell-outs) from post-purchase resale/lack of return routes and entry-queue disruption during name checks."
      },
      {
        "type": "blank",
        "question": "[Options] Option 2 pilots personalised tickets at ____-risk shows, combining a registration ballot, controlled return and reissue, assisted registration, and a separate entry help point.",
        "answers": [
          "high"
        ],
        "model": "high",
        "explain": "Doc C describes Option 2 as piloting personalised tickets at high-risk shows."
      },
      {
        "type": "choice",
        "question": "[Objections / Constraints] What platform and staffing constraints apply in Doc C?",
        "options": [
          "The existing platform already supports registration ballots and flagging reissued tickets, and venues can fund limited help-desk cover from current staffing, while new identity infrastructure needs separate approval",
          "Venues have unlimited budget to build new biometric identity gates immediately",
          "The existing platform cannot run registration ballots or flag reissued tickets"
        ],
        "answer": 0,
        "explain": "Doc C notes the existing platform supports ballots and ticket flagging, limited help-desk cover fits current staffing, and new identity infrastructure needs separate approval."
      },
      {
        "type": "blank",
        "question": "[Delivery] Under Doc D, the Panel must set a written ____ limit for identity data and restrict access to staff resolving identity exceptions.",
        "answers": [
          "retention"
        ],
        "model": "retention",
        "explain": "Doc D (and Doc B Privacy Office) require a written retention limit and restricted staff access for identity exception resolution."
      }
    ],
    "problems": [
      {
        "type": "choice",
        "question": "[P1] What limitation does Doc A note about the platform's rapid repeat checkout data?",
        "options": [
          "The platform recorded rapid repeat attempts but cannot reliably map each attempt to a different person or distinguish distinct buyers from automated accounts",
          "The platform proved that 100% of repeat attempts were from overseas bots",
          "The platform blocked all repeat attempts automatically before checkout"
        ],
        "answer": 0,
        "explain": "Doc A and the model paper note that rapid repeat attempts flag a distribution problem, though the data cannot map attempts to distinct buyers vs automated accounts."
      },
      {
        "type": "blank",
        "question": "[P2] In the closed rehearsal trial of manual name checks, several ____ corrections moved to the main queue because staff had no separate help point.",
        "answers": [
          "spelling"
        ],
        "model": "spelling",
        "explain": "Doc A reports that several spelling corrections moved to the main queue when staff lacked a separate help point."
      },
      {
        "type": "choice",
        "question": "[Implication] Why would universal entry checks without a reissue route harm legitimate buyers?",
        "options": [
          "Buyers whose plans change could not hand tickets back, penalising legitimate fans while pushing routine corrections into main venue queues",
          "It would allow unlimited marked-up resale of bearer tickets",
          "It would eliminate the need for any front-of-house venue staff"
        ],
        "answer": 0,
        "explain": "Doc A and the model paper explain that universal checks with no reissue route penalise legitimate buyers with changed plans and slow down main entry queues."
      }
    ],
    "options": [
      {
        "type": "choice",
        "question": "[Criteria] What must the option comparison take into account per the task and Docs B–D?",
        "options": [
          "Fair access at purchase, resale deterrence, accessibility (including offline/shift workers), queueing/staffing, and privacy safeguards",
          "Maximising secondary-market resale prices",
          "Replacing all venue staff with unassisted turnstiles"
        ],
        "answer": 0,
        "explain": "The task specifies accessibility and queueing, alongside purchase fairness, resale control, staffing (Doc B/C), and privacy (Doc B/D)."
      },
      {
        "type": "choice",
        "question": "[Trade-off] Why do Option 1 (all-show named tickets) and Option 3 (ballots only) each solve only half the problem?",
        "options": [
          "Option 1 leaves the online sales rush intact and burdens low-risk shows without a transfer route; Option 3 eases purchase rush but leaves bearer tickets readily transferable",
          "Option 1 bans registration ballots while Option 3 requires new identity infrastructure",
          "Option 1 is cheaper than Option 3 and eliminates all entry queues"
        ],
        "answer": 0,
        "explain": "Option 1 doesn't fix the checkout rush and spreads checks to low-risk shows; Option 3 fixes checkout rush via ballots but leaves bearer tickets transferable."
      },
      {
        "type": "blank",
        "question": "[Choice + objection] To address the Privacy Office's concern, Option 2 should define minimum ____ fields, restrict staff access, and set a written deletion/retention schedule before launch.",
        "answers": [
          "data",
          "identifier",
          "identifiers"
        ],
        "model": "data",
        "explain": "Doc B (Privacy Office) and the model paper specify defining minimum data fields/identifiers, access restrictions, and retention limits before launch."
      },
      {
        "type": "choice",
        "question": "[Budget check] How does Option 2 remain feasible within current platform and staffing limits?",
        "options": [
          "It targets only high-risk shows, uses existing platform balloting/flagging features, and funds limited help-desk cover from current venue staffing",
          "It requires building new national identity infrastructure before the next booking cycle",
          "It applies blanket manual checks to every low-risk programme citywide"
        ],
        "answer": 0,
        "explain": "Doc C confirms the existing platform supports ballots and ticket flagging, and limited help-desk cover can be funded from current staffing."
      }
    ],
    "recommend": [
      {
        "type": "choice",
        "question": "[Who / When / Where] How should roles be assigned for the next booking cycle under Option 2?",
        "options": [
          "Bureau selects high-risk shows on demand/complaints, publishes rules, and offers assisted registration; promoters manage controlled returns/reissue; venue staff run a separate entry help point",
          "Promoters run entry security checks while the Privacy Office manages ticket refunds",
          "Fans Union selects which shows get ballots and operates the venue turnstiles"
        ],
        "answer": 0,
        "explain": "The model recommendation assigns show selection/assisted registration to the Bureau, controlled returns/reissue to promoters, and separate help points/logging to venue staff."
      },
      {
        "type": "blank",
        "question": "[Resources / Support] To address Fans Union's accessibility concern for people who cannot register online, the Bureau should offer ____ registration alongside the online ballot window.",
        "answers": [
          "assisted"
        ],
        "model": "assisted",
        "explain": "Option 2 and the model recommendation include assisted registration for applicants who cannot register online."
      },
      {
        "type": "choice",
        "question": "[KPIs / Review] Which indicators should be tracked separately across pilot venues?",
        "options": [
          "Completed allocations, reported resale, successful reissues, entry queue length, rejected admissions, and access complaints",
          "Only total gross box-office revenue",
          "Number of spelling errors corrected in the main queue without a help point"
        ],
        "answer": 0,
        "explain": "Doc D and the model paper require tracking purchasing and entry outcomes separately, including allocations, resale, reissues, queue delays, and access complaints."
      },
      {
        "type": "choice",
        "question": "[Approval] What threshold governs expanding personalised ticketing after the cycle review?",
        "options": [
          "Expand only if tests show material gains in access and resale reduction within staffing and privacy limits",
          "Expand to all public-venue shows immediately regardless of queue delays",
          "Discontinue all registration ballots even if they improved shift-worker access"
        ],
        "answer": 0,
        "explain": "The model closing conditions expansion on material gains within staffing and privacy limits."
      }
    ]
  },
  "public-museum-venue-hire-2026-11-25": {
    "sort": [
      {
        "type": "choice",
        "question": "[Role / Audience / Task] Who are you advising and in what capacity?",
        "options": [
          "AO in the Museums and Heritage Bureau preparing an internal discussion paper for the Museum Services Committee",
          "Private event operator bidding to lease all museum galleries",
          "Senior conservator cancelling all public education sessions"
        ],
        "answer": 0,
        "explain": "The task sets you as an Administrative Officer in the Museums and Heritage Bureau advising the Museum Services Committee."
      },
      {
        "type": "choice",
        "question": "[P1 / P2] Which two problems must the Committee address regarding closure-day hires in Doc A?",
        "options": [
          "Closure days are already used for essential collection care, changeovers, and education (with shared corridors/lifts at some sites), and quoted hire income omits security overtime, cleaning, and reinstatement costs",
          "Museums have no closure days and zero demand from private function hirers",
          "All museums already have surplus capital budgets for building new loading lifts"
        ],
        "answer": 0,
        "explain": "Doc A highlights competing essential closure-day activities/shared routes and overstated financial returns due to omitted incremental costs."
      },
      {
        "type": "blank",
        "question": "[Options] Option 2 tenders a closure-day pilot in ____ rooms, publishing permitted rooms, blocked dates, charges, and reinstatement rules.",
        "answers": [
          "segregated",
          "separated"
        ],
        "model": "segregated",
        "explain": "Doc C describes Option 2 as a closure-day pilot in segregated rooms where the operator funds additional staffing and clean-up."
      },
      {
        "type": "choice",
        "question": "[Objections / Constraints] What capital and operational constraints bind the Committee in Docs A and C?",
        "options": [
          "No capital allocation for altering loading routes or access controls; museums must be able to block essential work dates and recover incremental event costs before the next programming cycle",
          "Full capital funding is available to rebuild loading routes at every museum",
          "Operators are guaranteed access on every closure day with no blocked dates"
        ],
        "answer": 0,
        "explain": "Doc A states there is no capital allocation for route/access changes; Doc C requires starting procurement before the next annual cycle, blocking essential dates, and recovering incremental costs."
      },
      {
        "type": "blank",
        "question": "[Delivery] Under Doc D, the ____ museum manager must have authority to stop unsafe activity and record any cost or schedule variation.",
        "answers": [
          "duty"
        ],
        "model": "duty",
        "explain": "Doc D and the model recommendation assign the duty museum manager authority to stop unsafe activity."
      }
    ],
    "problems": [
      {
        "type": "choice",
        "question": "[P1] Why do closure-day hires pose operational risks to museums in Docs A and B?",
        "options": [
          "Shared corridors/lifts with collection-handling teams and overrun events can disrupt collection checks, exhibition changeovers, education sessions, and next-day reopening",
          "Private functions are only allowed outdoors in public parks",
          "Education teams never use closed galleries for accessible sessions"
        ],
        "answer": 0,
        "explain": "Doc A and Doc B (conservators, Education Forum) explain that shared routes and overruns threaten collection work, school/accessible sessions, and next-day reopening."
      },
      {
        "type": "blank",
        "question": "[P2] Quoted hire income from the expression-of-interest exercise overstated financial gain because it excluded security ____, post-event cleaning, and equipment reinstatement.",
        "answers": [
          "overtime"
        ],
        "model": "overtime",
        "explain": "Doc A notes quoted hire income excluded security overtime, post-event cleaning, and the cost of reinstating equipment."
      },
      {
        "type": "choice",
        "question": "[Implication] What happens if incremental event costs remain with museums?",
        "options": [
          "More bookings can actually increase pressure on museum operating budgets rather than generating net income",
          "Net income automatically doubles with every booking",
          "Operators will voluntarily pay for capital alterations to loading lifts"
        ],
        "answer": 0,
        "explain": "The model paper points out that if security, cleaning, and reinstatement costs stay with museums, more bookings increase operating budget pressure."
      }
    ],
    "options": [
      {
        "type": "choice",
        "question": "[Criteria] On which four criteria does the task require comparing the three models?",
        "options": [
          "Net income, collection protection, public access, and delivery",
          "Gross revenue only, staff reductions, ticket price cuts, and catering variety",
          "Capital construction speed, overseas marketing, and gift-shop sales"
        ],
        "answer": 0,
        "explain": "The task specifies comparing the three models on net income, collection protection, public access, and delivery."
      },
      {
        "type": "choice",
        "question": "[Trade-off] Why are Option 1 (retain current arrangements) and Option 3 (broad opening) less suitable than Option 2?",
        "options": [
          "Option 1 yields little evidence on whether hires can cover incremental costs; Option 3 relies on unbudgeted route/security alterations and exposes more collection routes",
          "Option 1 costs more than Option 3 and requires rebuilding loading lifts",
          "Option 3 restricts hires to opening hours only"
        ],
        "answer": 0,
        "explain": "Option 1 tests nothing new on closure days, while Option 3 needs unbudgeted site alterations (Doc A) and puts collection routes at risk."
      },
      {
        "type": "blank",
        "question": "[Choice + objection] To help potential operators price security and cleaning accurately under Option 2, the tender should publish protected dates, allowed uses, and explicit ____ responsibilities before evaluation.",
        "answers": [
          "cost"
        ],
        "model": "cost",
        "explain": "Doc B (Potential operators) and the model paper advise publishing protected dates, allowed uses, and explicit cost responsibilities."
      },
      {
        "type": "choice",
        "question": "[Budget check] How does Option 2 ensure the pilot stays financially net-positive without capital spending?",
        "options": [
          "It uses only existing rooms with separate access (no capital works) and requires the operator to fund additional staffing, cleaning, and reinstatement",
          "It uses museum operating budgets to subsidise operator overtime",
          "It charges zero fees to operators during the first programming cycle"
        ],
        "answer": 0,
        "explain": "Option 2 avoids capital alterations by using segregated rooms and requires operators to cover incremental staffing, clean-up, and reinstatement."
      }
    ],
    "recommend": [
      {
        "type": "choice",
        "question": "[Who / When / Where] What pre-tender steps should the Bureau take before the next annual programming cycle?",
        "options": [
          "Ask museum managers and conservators to nominate rooms with separate access, reserve education and maintenance slots, and embed restoration/overtime recovery in tender terms",
          "Open all galleries across the network immediately without consulting conservators",
          "Allow operators to choose any date without advance notice to education teams"
        ],
        "answer": 0,
        "explain": "The model recommendation has managers and conservators nominate separated rooms, reserves education/maintenance slots, and embeds cost recovery in terms."
      },
      {
        "type": "blank",
        "question": "[Resources / Support] Tender bids must explain how the operator will clear the venue before scheduled ____ so next-day public access is not delayed.",
        "answers": [
          "reopening",
          "re-opening",
          "opening"
        ],
        "model": "reopening",
        "explain": "Doc B (conservators) and the model recommendation require bids to explain how the operator will clear the venue before scheduled reopening."
      },
      {
        "type": "choice",
        "question": "[KPIs / Review] What should the Committee evaluate after the first programming cycle?",
        "options": [
          "Net income per booking (after supervision, cleaning, reinstatement), delayed reopenings, and disruptions to education and collection work",
          "Gross hire receipts before deducting overtime and cleaning",
          "Total number of private guests attending functions"
        ],
        "answer": 0,
        "explain": "Doc D and the model closing require tracking net income per booking, delayed reopenings, and collection/education disruptions."
      },
      {
        "type": "choice",
        "question": "[Approval] Under what condition should closure-day hires be expanded beyond the pilot?",
        "options": [
          "Expand only where museums can meet the same segregation, protection, and net-income safeguards",
          "Expand to shared-corridor galleries immediately regardless of conservator vetoes",
          "Remove duty-manager stop-work authority after the first cycle"
        ],
        "answer": 0,
        "explain": "The model closing restricts expansion to sites that can meet the same safeguards."
      }
    ]
  },
  "stray-dog-management-2026-11-25": {
    "sort": [
      {
        "type": "choice",
        "question": "[Role / Audience / Task] Who are you advising and from which bureau?",
        "options": [
          "AO in the Animal Welfare and Control Bureau preparing an internal discussion paper for the District Animal Management Panel",
          "Shelter manager requesting capital funding to build new kennels",
          "Patrol supervisor proposing to eliminate all adoption partner transfers"
        ],
        "answer": 0,
        "explain": "The task places you as an Administrative Officer in the Animal Welfare and Control Bureau advising the District Animal Management Panel."
      },
      {
        "type": "choice",
        "question": "[P1 / P2] Which two problems are identified in street-level response and shelter-to-adoption flow in Doc A?",
        "options": [
          "Mixed-severity patrol queues distorted by duplicate sighting counts and inconsistent triage, plus post-clearance transfer waits caused by lacking isolation/assessment capacity despite vacant kennels",
          "Zero public sightings of stray dogs and excessive isolation capacity at partner shelters",
          "All unclaimed dogs are adopted on the same day without holding checks"
        ],
        "answer": 0,
        "explain": "Doc A separates street triage/duplicate-report distortion from shelter transfer bottlenecks (usable isolation/assessment capacity vs nominal vacant kennels)."
      },
      {
        "type": "blank",
        "question": "[Options] Option 3 pilots common triage and managed transfers, assigning patrols by ____ and repeat incidents and agreeing transfer slots based on usable capacity.",
        "answers": [
          "severity"
        ],
        "model": "severity",
        "explain": "Doc C states Option 3 uses severity and repeat incidents to assign patrols and agrees transfer slots based on usable capacity."
      },
      {
        "type": "choice",
        "question": "[Objections / Constraints] What resource limits bind the Bureau in Doc C?",
        "options": [
          "Shifts can be redeployed in existing patrol zones and a weekly capacity return agreed with shelters, but new kennels and permanent posts are outside the current allocation",
          "The Panel has approved funding for new regional kennels and 50 permanent patrol posts",
          "Partner shelters are forbidden from reporting weekly capacity"
        ],
        "answer": 0,
        "explain": "Doc C allows redeploying existing shifts and agreeing weekly shelter capacity returns, while excluding new kennels and permanent posts."
      },
      {
        "type": "blank",
        "question": "[Delivery] Under Doc D, evaluators must distinguish reports, unique incidents, and confirmed ____ incidents.",
        "answers": [
          "serious"
        ],
        "model": "serious",
        "explain": "Doc D requires distinguishing total reports, unique incidents, and confirmed serious incidents so duplicate sightings do not distort demand."
      }
    ],
    "problems": [
      {
        "type": "choice",
        "question": "[P1] Why does the current patrol register and call queue misallocate street-level response?",
        "options": [
          "Multiple residents reporting the same encounter are counted individually, and injury/aggression calls sit in the same queue as calm sightings with inconsistent escalation criteria",
          "Emergency injury calls always jump ahead of calm sightings under a uniform citywide rule",
          "The register deletes all repeat reports near schools automatically"
        ],
        "answer": 0,
        "explain": "Doc A notes duplicate sighting counts inflate area demand while mixed-severity queues and inconsistent criteria delay urgent cases."
      },
      {
        "type": "blank",
        "question": "[P2] A partner shelter may have a vacant kennel while still lacking ____ or assessment capacity, causing suitability-cleared dogs to wait for transfer.",
        "answers": [
          "isolation"
        ],
        "model": "isolation",
        "explain": "Doc A explains that nominal vacant kennels overstate usable capacity when isolation or assessment capacity is lacking."
      },
      {
        "type": "choice",
        "question": "[Implication] What risk arises if referrals are accelerated without matching usable shelter capacity and adopter support?",
        "options": [
          "Shelters face higher pressure with less room for new urgent cases, and rapid placement without support can lead to post-adoption returns",
          "Urgent street response times will immediately drop to zero",
          "Holding checks and suitability assessments will no longer be legally required"
        ],
        "answer": 0,
        "explain": "Doc B (Shelter Partnership) and the model paper warn that faster referrals without usable capacity/support strain shelters and risk post-adoption returns."
      }
    ],
    "options": [
      {
        "type": "choice",
        "question": "[Criteria] On which four criteria does the task require comparing the options?",
        "options": [
          "Public safety, welfare, capacity, and speed of delivery",
          "Capital construction cost, media coverage, and kennel size",
          "Number of publicity posters and total fines issued"
        ],
        "answer": 0,
        "explain": "The task specifies comparing the proposed options on public safety, welfare, capacity, and speed of delivery."
      },
      {
        "type": "choice",
        "question": "[Trade-off] Why do Option 1 (even patrol increases) and Option 2 (adoption publicity) fall short?",
        "options": [
          "Option 1 spreads scarce shifts across low- and high-risk areas without fixing shelter throughput; Option 2 does not improve urgent street response and depends on screening/capacity",
          "Option 1 requires building new kennels while Option 2 bans shelter transfers",
          "Option 2 introduces common risk triage but ignores adoption"
        ],
        "answer": 0,
        "explain": "The model paper notes even patrols waste scarce shifts and ignore rehoming bottlenecks, while publicity alone does not fix urgent response or assessment capacity."
      },
      {
        "type": "blank",
        "question": "[Choice + objection] To address Shelter Partnership's concern about unprepared transfers, Option 3 uses a standard case ____ so partners receive assessment records and support details before transfer.",
        "answers": [
          "handover",
          "referral form",
          "form"
        ],
        "model": "handover",
        "explain": "Doc C specifies a standard case handover (short referral form) and accepting transfers only when the required type of place is available."
      },
      {
        "type": "choice",
        "question": "[Budget check] How does Option 3 address District Patrol Supervisors' concern about prolonged surges without new permanent posts?",
        "options": [
          "It uses joint triage to target existing shifts by severity/repeat incidents while monitoring routine welfare case backlogs alongside urgent response",
          "It hires new permanent patrol officers across all districts",
          "It stops responding to all routine welfare cases permanently"
        ],
        "answer": 0,
        "explain": "Option 3 redeploys existing shifts via common triage and Doc D explicitly monitors whether routine welfare cases build up."
      }
    ],
    "recommend": [
      {
        "type": "choice",
        "question": "[Who / When / Where] What roles should the Bureau and partner shelters take under Option 3?",
        "options": [
          "Bureau assigns a duty lead to review urgency, link duplicate reports, and keep a clear emergency route; partners submit usable capacity weekly, receive assessment records pre-handover, and schedule post-adoption contact",
          "Shelters manage street patrol shifts while district supervisors conduct home assessments",
          "Residents Group operates the weekly capacity return for all shelters"
        ],
        "answer": 0,
        "explain": "The model recommendation assigns triage/linking to a Bureau duty lead and weekly usable-capacity returns/pre-handover records/post-adoption contact to partners."
      },
      {
        "type": "blank",
        "question": "[Resources / Support] Under Doc D, transfers should be reviewed whenever isolation or ____ resources approach their safe limit.",
        "answers": [
          "assessment"
        ],
        "model": "assessment",
        "explain": "Doc D requires reviewing transfers when isolation or assessment resources approach their safe limit."
      },
      {
        "type": "choice",
        "question": "[KPIs / Review] Which indicators should the Panel review at the end of the pilot?",
        "options": [
          "Serious-incident response time, routine welfare backlog, time from suitability clearance to transfer, usable capacity, and post-adoption returns",
          "Total raw sighting calls without deduplication and nominal empty kennel counts",
          "Number of publicity leaflets distributed alone"
        ],
        "answer": 0,
        "explain": "Doc D and the model closing list urgent response, routine backlog, clearance-to-transfer time, usable capacity, and post-adoption returns."
      },
      {
        "type": "choice",
        "question": "[Approval] How should the Panel use the pilot review data to adjust operations?",
        "options": [
          "Adjust patrol shift allocation or transfer volumes where data show pressure, and keep transfers tied to usable capacity",
          "Remove triage criteria and return to a single mixed call queue",
          "Transfer all cleared dogs regardless of isolation capacity"
        ],
        "answer": 0,
        "explain": "The model closing recommends adjusting patrol allocation or transfer volumes where the data show pressure."
      }
    ]
  },
  "mega-event-economic-value-2026-11-25": {
    "sort": [
      {
        "type": "choice",
        "question": "[Role / Audience / Task] Who are you writing to, and what decision is needed?",
        "options": [
          "Public Events Funding Panel — recommend funding and evaluation conditions for event subsidy renewals.",
          "Organisers Association — negotiate ticket prices for upcoming festivals.",
          "District Trade Forum — compensate all street traders for traffic diversions."
        ],
        "answer": 0,
        "explain": "Lock in Role (AO, Tourism and Events Bureau), Audience (Public Events Funding Panel) and Task in the first minute."
      },
      {
        "type": "blank",
        "question": "[P1 / P2] One festival’s exit survey asked where visitors stayed, but did not ask whether the festival influenced their ____ decision.",
        "answers": [
          "travel",
          "trip"
        ],
        "model": "travel",
        "explain": "Circle this attribution gap for P1: citywide arrivals and repeat gate counts cannot isolate trips induced by the event."
      },
      {
        "type": "choice",
        "question": "[Options] Which summary of the three options is accurate?",
        "options": [
          "O1 relies on entrance counts and headline tourism trends; O2 offers a limited initial tranche with further payment conditional on verified reporting; O3 defers all renewals pending a full study that concludes after key bookings.",
          "O1 funds an independent study; O2 withholds all funds until next year; O3 uses entrance counts alone.",
          "All three options release full multi-year grants before the booking window."
        ],
        "answer": 0,
        "explain": "Keep each option’s mechanism, timing against the booking cycle and evidence requirement distinct during the sort."
      },
      {
        "type": "blank",
        "question": "[Objections / Constraints] The Panel can offer a limited award within the existing ____ before the next booking cycle.",
        "answers": [
          "envelope"
        ],
        "model": "envelope",
        "explain": "Note the existing-envelope and booking-cycle constraints alongside Treasury’s call to count other departments’ operating costs and Organisers’ call for proportionate reporting."
      },
      {
        "type": "choice",
        "question": "[Delivery] Which evaluation requirement from Document D should be built into your delivery plan?",
        "options": [
          "Report venue admissions, visitor trips and estimated additional spending separately, alongside displaced trade and public operating costs.",
          "Merge repeat gate counts and citywide arrivals into a single headline figure.",
          "Exclude cleansing and crowd-management costs funded by other departments."
        ],
        "answer": 0,
        "explain": "Document D specifies reporting admissions separately from incremental spending, with displacement, public operating costs and survey limitations."
      }
    ],
    "problems": [
      {
        "type": "choice",
        "question": "[P1] Which statement frames Problem 1 without confusing scale with incremental value?",
        "options": [
          "Citywide arrivals reflect multiple campaigns and gate counts include repeat entries, while the exit survey did not test whether visitors would have travelled without the event.",
          "Visitor trips rose and the festival sold tickets.",
          "Organisers want predictable awards before booking venues."
        ],
        "answer": 0,
        "explain": "Separate overall scale (citywide arrivals, repeat admissions) from causality (whether the subsidy induced extra trips and spending)."
      },
      {
        "type": "blank",
        "question": "[P2] The subsidy file lists payments to organisers, but omits some public costs for crowd management and additional ____.",
        "answers": [
          "cleansing",
          "cleaning"
        ],
        "model": "cleansing",
        "explain": "Pair omitted cross-departmental operating costs (crowd management and cleansing) with unmeasured trade displacement on traffic-restricted streets."
      },
      {
        "type": "choice",
        "question": "[Implication] What is the main public-spending implication if both evidence gaps persist?",
        "options": [
          "The Panel risks subsidising attendance that would have occurred anyway while overlooking displaced local trade and hidden public costs when comparing bids.",
          "Traffic restrictions will automatically increase sales for all nearby streets.",
          "Organisers will stop holding festivals without a multi-year guarantee."
        ],
        "answer": 0,
        "explain": "Connect both gaps to value for money: paying for non-incremental activity and misjudging net economic and fiscal impact."
      }
    ],
    "options": [
      {
        "type": "choice",
        "question": "[Criteria] Which criteria best drive the comparison in this case?",
        "options": [
          "Evidence of incremental economic value, timely deliverability before bookings, administrative proportionality and full public-cost accounting.",
          "Number of concurrent travel campaigns.",
          "Total entrance count regardless of repeat visits."
        ],
        "answer": 0,
        "explain": "Pick criteria that balance public-value rigour with the practical booking window and small-team capacity."
      },
      {
        "type": "choice",
        "question": "[Trade-off] Why do Option 1 and Option 3 fall short?",
        "options": [
          "O1 is quick and predictable but gives little incentive to collect incremental-value evidence; O3 strengthens evidence standards but misses the booking window and puts viable events at risk.",
          "O1 misses the booking window; O3 relies only on gate counts.",
          "Both O1 and O3 exceed the existing funding envelope."
        ],
        "answer": 0,
        "explain": "Show the clear trade-off: O1 sacrifices accountability for speed, while O3 sacrifices deliverability for a delayed study."
      },
      {
        "type": "choice",
        "question": "[Choice + objection] How should you address the Organisers Association’s concern about reporting burden under Option 2?",
        "options": [
          "Provide common short survey and cost templates and have the Bureau handle event/non-event comparisons centrally.",
          "Drop all survey and cost reporting for smaller events.",
          "Defer all funding until organisers hire external consultants."
        ],
        "answer": 0,
        "explain": "Address proportionality directly inside Option 2 using standardised templates and central Bureau evaluation capacity."
      },
      {
        "type": "blank",
        "question": "[Budget check] Under Option 2, an initial tranche covers essential commitments within the existing envelope, while further payment is ____ on agreed reporting.",
        "answers": [
          "conditional",
          "tied"
        ],
        "model": "conditional",
        "explain": "Staged release protects essential bookings while ensuring public funds are tied to verifiable cost and visitor-activity records."
      }
    ],
    "recommend": [
      {
        "type": "choice",
        "question": "[Who / When / Where] Which implementation arrangement is most concrete?",
        "options": [
          "Tourism and Events Bureau leads with partner departments; issue conditional pilot awards within the existing envelope before the next booking cycle.",
          "Wait until after the booking cycle to design a survey.",
          "Ask street traders to collect visitor exit surveys."
        ],
        "answer": 0,
        "explain": "Name the lead Bureau, partner departments for operating costs, funding envelope and timing before bookings are due."
      },
      {
        "type": "choice",
        "question": "[Resources / Support] How do the Bureau’s actions address both P1 and P2?",
        "options": [
          "Short trip-purpose/spending surveys and event vs non-event comparisons tackle P1; trader surveys on displaced custom and cross-departmental cost templates tackle P2.",
          "Counting repeat admissions tackles P1 and P2 together.",
          "Issuing larger grants without templates resolves cost gaps."
        ],
        "answer": 0,
        "explain": "Map incremental-activity measurement to P1 and displacement plus full public-cost tracking to P2."
      },
      {
        "type": "blank",
        "question": "[KPIs / Review] After the event cycle, publish admissions separately from estimated incremental spending, with uncertainty and ____.",
        "answers": [
          "displacement",
          "displaced trade"
        ],
        "model": "displacement",
        "explain": "Document D requires publishing admissions separately from incremental spending alongside displacement, public costs and survey limits."
      },
      {
        "type": "choice",
        "question": "[Approval] Which closing line states clearly what the Panel is asked to endorse?",
        "options": [
          "Members are invited to endorse the conditional-funding pilot within the existing envelope and renew future funding only where evidence meets the Panel’s public-value criteria.",
          "Please consider supporting festivals in general.",
          "We will renew all grants automatically next year."
        ],
        "answer": 0,
        "explain": "End with a crisp endorsement request tying the conditional pilot to a clear renewal gate."
      }
    ]
  },
  "owners-proxy-pilot-2026-11-16": {
    "sort": [
      {
        "type": "choice",
        "question": "[Role / Audience / Task] Who is your audience and what must your paper cover?",
        "options": [
          "Building Governance Committee — diagnose voting-arrangement weaknesses, compare three options and explain how to run, evaluate and use pilot findings.",
          "Estate Secretaries Association — draft new statutory legislation.",
          "Owners at a single building — appoint proxies for tomorrow’s meeting."
        ],
        "answer": 0,
        "explain": "Lock in Role (AO, Home Affairs Bureau), Audience (Building Governance Committee) and all three task bullets."
      },
      {
        "type": "blank",
        "question": "[P1 / P2] Of 1,200 paper appointments reviewed across 18 meetings, 144 were flagged and ____ remained invalid or unresolved at the opening bell.",
        "answers": [
          "48"
        ],
        "model": "48",
        "explain": "Combine 32 ruled invalid + 16 unresolved at opening bell = 48 (out of 144 flagged / 1,200 lodged), noting a flag is not a finding of fraud."
      },
      {
        "type": "choice",
        "question": "[Options] Which summary of the three pilot proposals is accurate?",
        "options": [
          "O1: $0.9M, 1 month (paper checks only); O2: $5.2M, 6 months (digital-only + unapproved 5-proxy cap); O3: $3.2M, 3 months (parallel electronic pilot at 6 estates, staffed paper desk, step-free/weekend trials).",
          "O1: $3.2M, 3 months; O2: $0.9M, 1 month; O3: $5.2M, 6 months.",
          "All three options start within 3 months and cost under $3.5M."
        ],
        "answer": 0,
        "explain": "Check each option against the binding limits: start within 4 months, cost <= $3.5M, preserve paper access."
      },
      {
        "type": "blank",
        "question": "[Objections / Constraints] The pilot must start within four months, cost no more than $____ million and preserve paper access.",
        "answers": [
          "3.5"
        ],
        "model": "3.5",
        "explain": "Record the $3.5M ceiling, 4-month start limit, paper-access requirement and legal limit (paper remains operative; no cap authority)."
      },
      {
        "type": "choice",
        "question": "[Delivery] Which legal boundary in Document B must be respected in the pilot?",
        "options": [
          "Paper documents remain the legally operative record; the platform does not cast votes or count remote attendance as in-person participation.",
          "Electronic records immediately replace paper under the draft bill.",
          "The pilot automatically caps every proxy holder at five units."
        ],
        "answer": 0,
        "explain": "The draft bill is not enacted; the pilot only tests appointment and verification in parallel with paper."
      }
    ],
    "problems": [
      {
        "type": "choice",
        "question": "[P1] Which statement frames Problem 1 without overclaiming fraud?",
        "options": [
          "Verification is too often unresolved at opening (48 of 1,200 appointments invalid or unresolved); while flags do not establish fraud, administrative errors can delay decisions or let disputed appointments influence votes.",
          "144 owners committed proxy fraud across 18 meetings.",
          "The largest proxy holder with 38 units definitely ignored owner instructions."
        ],
        "answer": 0,
        "explain": "Distinguish flagged/unresolved forms from proven fraud, and note the audit did not determine how the 38-unit holder was instructed."
      },
      {
        "type": "blank",
        "question": "[P2] In a sample of eight meetings on high-value resolutions, seven met the 10% quorum, but only ____ would have met the draft 20% in-person threshold.",
        "answers": [
          "3",
          "three"
        ],
        "model": "3",
        "explain": "Pair 7/8 quorum vs 3/8 in-person threshold with the survey finding that 48 of 72 owners struggling with weekday evening meetings cited mobility, caring or travel."
      },
      {
        "type": "choice",
        "question": "[Implication] Why do these two weaknesses matter together?",
        "options": [
          "Unresolved proxy disputes undermine confidence in vote integrity, while barriers to physical attendance mean a future 20% in-person threshold could stall high-value resolutions unless meetings become more accessible.",
          "Electronic proxy appointment will automatically satisfy the 20% in-person threshold.",
          "Paper forms will no longer be needed once the pilot starts."
        ],
        "answer": 0,
        "explain": "Link integrity/dispute delays (P1) and accessibility/quorum masking barriers (P2) without conflating proxy voting with in-person turnout."
      }
    ],
    "options": [
      {
        "type": "choice",
        "question": "[Criteria] Which criteria are specified in the Task prompt?",
        "options": [
          "Verification, accessibility, cost and delivery.",
          "Only software speed.",
          "Reducing the number of owners’ meetings."
        ],
        "answer": 0,
        "explain": "Address all four criteria named in the prompt: verification, accessibility, cost and delivery."
      },
      {
        "type": "choice",
        "question": "[Trade-off] Why do Option 1 and Option 2 fail the Committee’s requirements?",
        "options": [
          "O1 ($0.9M, 1 month) is fast and cheap but uses separate estate records and tests no electronic verification; O2 ($5.2M, 6 months) breaches both cost and time limits, excludes non-digital owners and assumes ungranted cap authority.",
          "O1 costs $5.2M; O2 preserves paper access.",
          "Both O1 and O2 test a common register across six estates."
        ],
        "answer": 0,
        "explain": "Contrast O1’s lack of electronic/cross-estate evidence with O2’s breach of budget, timeline, accessibility and legal authority."
      },
      {
        "type": "choice",
        "question": "[Choice + objection] How should you address the Estate Secretaries Association’s concern about conflicting online and paper records under Option 3?",
        "options": [
          "Have the independent returning officer reconcile electronic entries against operative paper documents before issuing ballots, under a published review procedure.",
          "Delete paper records whenever an online entry exists.",
          "Wait until after ballots are counted to check conflicts."
        ],
        "answer": 0,
        "explain": "Resolve channel conflicts before ballots are issued using a single register, returning-officer reconciliation and a published review procedure."
      },
      {
        "type": "blank",
        "question": "[Budget check] Option 3 costs $____ million and launches in three months, fitting within the $3.5 million and four-month limits.",
        "answers": [
          "3.2"
        ],
        "model": "3.2",
        "explain": "Confirm Option 3 ($3.2M, 3 months) sits within both the $3.5M budget ceiling and 4-month start window."
      }
    ],
    "recommend": [
      {
        "type": "choice",
        "question": "[Who / When / Where] Which rollout plan is most concrete?",
        "options": [
          "Home Affairs Bureau recruits six pilot estates with varied attendance patterns and launches within three months, with independent returning officers and a staffed paper desk.",
          "Launch citywide next week without a staffed paper desk.",
          "Wait for the draft bill to pass before testing verification."
        ],
        "answer": 0,
        "explain": "Name the Bureau, 6-estate scope, 3-month launch, returning officers and staffed paper service desk."
      },
      {
        "type": "choice",
        "question": "[Resources / Support] How does Option 3 address both verification (P1) and accessibility (P2) within $3.2M?",
        "options": [
          "Common register, ownership matching, time-stamped receipts and confidential objection deadline tackle P1; staffed paper desk, step-free venues and weekend sessions tackle P2.",
          "Imposing a five-proxy cap solves both P1 and P2.",
          "Online-only submission removes the need for step-free venues."
        ],
        "answer": 0,
        "explain": "Map register/reconciliation safeguards to P1 and staffed paper + step-free/weekend access to P2, all funded within $3.2M."
      },
      {
        "type": "blank",
        "question": "[KPIs / Review] Track failed verifications per 100 appointments by channel, disputes resolved before ballots are issued, in-person turnout and proxy ____ separately.",
        "answers": [
          "concentration"
        ],
        "model": "concentration",
        "explain": "Measure proxy concentration separately from verification and turnout, plus non-voter barriers, to inform any future cap proposal."
      },
      {
        "type": "choice",
        "question": "[Approval] Which closing line clearly states how to use the pilot findings?",
        "options": [
          "Members are invited to endorse Option 3 ($3.2M, 3 months) and use its channel, turnout and concentration data to decide on platform extension and whether a separate proxy-cap proposal merits consultation.",
          "Please enact a five-proxy cap immediately without pilot data.",
          "We will review the pilot only if fraud is proven."
        ],
        "answer": 0,
        "explain": "Tie endorsement directly to Option 3’s scope and the two downstream decisions (platform extension and separate cap consultation)."
      }
    ]
  },
  "youth-employment-2026-11-09": {
    "sort": [
      {
        "type": "choice",
        "question": "[Role / Audience / Task] Who are you writing to, and what is your role?",
        "options": [
          "Administrative Officer in the Labour and Skills Bureau writing to the Interdepartmental Committee on Youth Employment.",
          "Small Business Council writing to northern-district schools.",
          "Treasury Branch writing to trainees."
        ],
        "answer": 0,
        "explain": "Lock in Role (AO, Labour and Skills Bureau) and Audience (Interdepartmental Committee on Youth Employment) first."
      },
      {
        "type": "blank",
        "question": "[P1 / P2] Training enrolment rose 22% in three years, but only ____% of completers entered a related job within six months.",
        "answers": [
          "46"
        ],
        "model": "46",
        "explain": "Pair 8.4% youth unemployment (vs 4.1% overall) and 46% related-job entry for P1, with 29% mentor coverage, 52% retention and 57% transport barriers for P2."
      },
      {
        "type": "choice",
        "question": "[Options] Which summary of the three options is accurate?",
        "options": [
          "O1: $780M/yr recurrent allowance (3 months); O2: $1.6B capital campus (4–6 years, 90 staff); O3: $24M setup + $132M/yr recurrent paid placement compact (2 districts in 6 months).",
          "O1: $132M/yr; O2: 6 months; O3: $1.6B capital.",
          "All three options include workplace mentors and accredited modules."
        ],
        "answer": 0,
        "explain": "Keep capital vs recurrent figures, lead times and staffing needs distinct during the sort."
      },
      {
        "type": "blank",
        "question": "[Objections / Constraints] Treasury Branch caps annual recurrent youth-employment spending at $____ million.",
        "answers": [
          "150"
        ],
        "model": "150",
        "explain": "Note the $150M recurrent ceiling alongside Small Business Council’s concerns over paperwork, timely wage support and worker displacement."
      },
      {
        "type": "choice",
        "question": "[Delivery] Which item in Document A should be dropped as irrelevant noise?",
        "options": [
          "The bureau dragon-boat team trial scheduled for May.",
          "38% of northern-district employers reporting vacancies in digital operations, logistics and health support.",
          "57% of northern-district jobseekers lacking transport for evening placements."
        ],
        "answer": 0,
        "explain": "Drop the dragon-boat team trial; keep the northern-district vacancy and transport data for targeting the pilot."
      }
    ],
    "problems": [
      {
        "type": "choice",
        "question": "[P1] Which statement frames Problem 1 using Evidence → Interpretation?",
        "options": [
          "Training participation is not reliably leading to relevant jobs: enrolment rose 22%, yet only 46% of completers entered a related job within six months while youth unemployment stands at 8.4% (vs 4.1% overall).",
          "A dragon-boat trial is scheduled for May.",
          "Option 1 pays $3,000 a month."
        ],
        "answer": 0,
        "explain": "Connect rising enrolment (22%) with weak related-job transition (46%) and high youth unemployment (8.4% vs 4.1%)."
      },
      {
        "type": "blank",
        "question": "[P2] Only ____% of current placements include a named workplace mentor, and six-month retention is 52%.",
        "answers": [
          "29"
        ],
        "model": "29",
        "explain": "Combine 29% mentor coverage, 52% retention and 57% northern-district evening transport barriers to frame Problem 2."
      },
      {
        "type": "choice",
        "question": "[Implication] What is the main implication if both gaps persist?",
        "options": [
          "Public training funds are wasted on credentials without job prospects, local vacancies remain unfilled and district and income gaps widen for young people lacking transport or mentoring.",
          "Employers will stop reporting vacancies in digital operations and logistics.",
          "Youth unemployment will automatically fall to 4.1%."
        ],
        "answer": 0,
        "explain": "Show the dual consequence: wasted public training investment and persistent unfilled vacancies / widening district inequality."
      }
    ],
    "options": [
      {
        "type": "choice",
        "question": "[Criteria] Which criteria best evaluate the three options?",
        "options": [
          "Job outcomes, recurrent affordability (<$150M), delivery speed/staffing and fair access.",
          "Number of campus buildings constructed.",
          "Size of monthly cash handouts."
        ],
        "answer": 0,
        "explain": "Use job outcomes, fiscal cap compliance, speed and accessibility to separate the options cleanly."
      },
      {
        "type": "choice",
        "question": "[Trade-off] Why do Option 1 and Option 2 fall short?",
        "options": [
          "O1 ($780M/yr) far exceeds the $150M cap without ensuring training or job matching; O2 ($1.6B capital, 4–6 years, 90 staff) delays support and concentrates it in one central site.",
          "O1 takes 4–6 years; O2 costs $780M/yr.",
          "Both O1 and O2 fit under the $150M recurrent cap."
        ],
        "answer": 0,
        "explain": "Highlight O1’s fiscal breach and lack of matching, and O2’s 4–6 year lag, 90-staff demand and centralisation."
      },
      {
        "type": "choice",
        "question": "[Choice + objection] How should you address the Small Business Council’s concerns inline under Option 3?",
        "options": [
          "Use a one-page claim process, prompt wage reimbursement and a rule barring placements from replacing existing posts.",
          "Eliminate all employer reporting and wage checks.",
          "Switch to Option 1 so employers are not involved."
        ],
        "answer": 0,
        "explain": "Answer paperwork, payment-delay and displacement objections directly inside Option 3’s comparison paragraph."
      },
      {
        "type": "blank",
        "question": "[Budget check] Option 3 requires $____ million in setup funding and $132 million recurrently, staying within Treasury’s $150 million recurrent cap.",
        "answers": [
          "24"
        ],
        "model": "24",
        "explain": "Separate the one-off $24M setup cost from the $132M annual recurrent cost ($18M below the $150M cap)."
      }
    ],
    "recommend": [
      {
        "type": "choice",
        "question": "[Who / When / Where] Which delivery plan is most specific?",
        "options": [
          "Labour and Skills Bureau leads with accredited training providers and employers in two northern districts within six months, prioritising sectors with documented vacancies.",
          "Launch citywide in 4–6 years after building a central campus.",
          "Pay $3,000 monthly allowances without employer involvement."
        ],
        "answer": 0,
        "explain": "Target the two northern districts where 38% of employers report vacancies and 57% of jobseekers face transport barriers."
      },
      {
        "type": "choice",
        "question": "[Resources / Support] How do Option 3’s components map to P1 and P2?",
        "options": [
          "Paid placements with short accredited modules link training to employer vacancies (P1), while named workplace mentors and local northern-district placements reduce drop-off and transport barriers (P2).",
          "A central campus solves evening transport barriers in northern districts.",
          "Cash allowances replace the need for workplace mentors."
        ],
        "answer": 0,
        "explain": "Show how employer-linked modules tackle the training-to-job gap (P1) and mentors + local access tackle retention/transport (P2)."
      },
      {
        "type": "blank",
        "question": "[KPIs / Review] Track completion, related-job placement within six months, six-month ____ and substantiated displacement complaints; review after 12 months.",
        "answers": [
          "retention"
        ],
        "model": "retention",
        "explain": "Treasury and the model answer both require tracking completion, placement, 6-month retention and displacement complaints."
      },
      {
        "type": "choice",
        "question": "[Approval] Which closing line clearly states what Members are asked to endorse?",
        "options": [
          "Members are invited to endorse the two-district paid placement pilot ($24 million setup; $132 million recurrent cap) with a 12-month review based on verified job quality and retention.",
          "Please approve Option 1 and Option 2 together.",
          "We will expand the pilot based on enrolment numbers alone."
        ],
        "answer": 0,
        "explain": "State the exact pilot, funding envelope and 12-month retention-based review gate."
      }
    ]
  },
  "tourism-culture-2026-11-09": {
    "sort": [
      {
        "type": "choice",
        "question": "[Role / Audience / Task] Who are you writing to, and what is your role?",
        "options": [
          "Administrative Officer in the Culture, Tourism and Commerce Bureau writing to the Task Group on Sustainable Visitor Economy.",
          "Central District Residents’ Group writing to cultural operators.",
          "Treasury Branch writing to heritage-street shops."
        ],
        "answer": 0,
        "explain": "Confirm Role (AO, Culture, Tourism and Commerce Bureau) and Audience (Task Group on Sustainable Visitor Economy)."
      },
      {
        "type": "blank",
        "question": "[P1 / P2] Jade received 31 million visitor trips (+18%), and ____% of overnight visitors used three central districts as their main base.",
        "answers": [
          "72"
        ],
        "model": "72",
        "explain": "Pair 72% central concentration and 90-minute peak safety threshold breaches for P1 with 64% spare weekday capacity and 21% non-core awareness for P2."
      },
      {
        "type": "choice",
        "question": "[Options] Which summary of the three options is accurate?",
        "options": [
          "O1: $200 coupon, $620M/yr, 4 months; O2: $2.8B capital, 6–8 years, $185M/yr + 140 staff; O3: $36M setup + $108M/yr recurrent culture-pass pilot across 4 districts in 8 months.",
          "O1: $108M/yr; O2: 8 months; O3: $2.8B capital.",
          "All three options cost under $120M recurrently."
        ],
        "answer": 0,
        "explain": "Record cost, lead time, staffing and crowd-management features accurately for each option."
      },
      {
        "type": "blank",
        "question": "[Objections / Constraints] Treasury caps new recurrent visitor-management spending at $____ million yearly.",
        "answers": [
          "120"
        ],
        "model": "120",
        "explain": "Note the $120M recurrent cap alongside residents’ crowd-limit concerns and cultural operators’ demand for transparent commissions, coach access and data."
      },
      {
        "type": "choice",
        "question": "[Delivery] Which detail in Document A is unrelated noise to drop?",
        "options": [
          "The government archive’s stamp-collecting day in June.",
          "The 17% rise in annual maintenance costs for the waterfront promenade.",
          "64% of surveyed cultural venues outside the central cluster having spare weekday capacity."
        ],
        "answer": 0,
        "explain": "Drop the stamp-collecting day; keep the 17% waterfront promenade maintenance rise as a funding note in closing."
      }
    ],
    "problems": [
      {
        "type": "choice",
        "question": "[P1] Which statement frames Problem 1 effectively?",
        "options": [
          "Visitor pressure is heavily concentrated: 72% of overnight visitors base themselves in three central districts, and two heritage streets exceed safe pedestrian-flow thresholds for ~90 minutes on peak weekends.",
          "31 million visitor trips occurred last year.",
          "The archive’s stamp-collecting day is in June."
        ],
        "answer": 0,
        "explain": "Link geographic concentration (72% in 3 central districts) to concrete peak-weekend crowd-safety breaches (~90 minutes)."
      },
      {
        "type": "blank",
        "question": "[P2] Outside the central cluster, 64% of surveyed cultural venues have spare weekday capacity, yet only ____% of visitors can name an attraction outside the core.",
        "answers": [
          "21"
        ],
        "model": "21",
        "explain": "Pair 64% spare capacity and 21% awareness with fragmented ticketing and uncertain coach access."
      },
      {
        "type": "choice",
        "question": "[Implication] What is the main implication of both problems?",
        "options": [
          "Residents and small local shops face disruption and crowd-safety risks in the core, while public cultural assets and smaller operators outside the core remain underused.",
          "Visitors will naturally discover outer districts without transport or ticketing links.",
          "Promenade maintenance costs will fall by 17%."
        ],
        "answer": 0,
        "explain": "Show the dual harm: central crowding/safety/local-trade loss (P1) and wasted non-core cultural capacity (P2)."
      }
    ],
    "options": [
      {
        "type": "choice",
        "question": "[Criteria] Which criteria best separate the three options?",
        "options": [
          "Visitor dispersal and crowd safety, recurrent affordability (<$120M), delivery speed and small-operator access.",
          "Coupon face value per visitor.",
          "Floor area of convention halls."
        ],
        "answer": 0,
        "explain": "Use dispersal/safety, fiscal cap, speed and small-operator fairness as the core decision criteria."
      },
      {
        "type": "choice",
        "question": "[Trade-off] Why do Option 1 and Option 2 fall short?",
        "options": [
          "O1 ($620M/yr) is fast but blows past the $120M cap, subsidises planned trips and adds no crowd management; O2 ($2.8B capital, $185M/yr, 6–8 years, 140 staff) exceeds the cap and cannot ease current crowding.",
          "O1 takes 6–8 years; O2 costs $108M/yr.",
          "Both O1 and O2 provide peak-day crowd stewards."
        ],
        "answer": 0,
        "explain": "Identify each option’s decisive failure against the $120M cap, lead time and crowd-management need."
      },
      {
        "type": "choice",
        "question": "[Choice + objection] How should you address operators’ and residents’ objections inline under Option 3?",
        "options": [
          "Use published fee rules, opt-in participation and aggregated data reporting for operators, plus timed entry and peak-day crowd stewards for residents.",
          "Mandate participation and share raw operator data publicly.",
          "Remove timed entry so more coaches enter heritage streets."
        ],
        "answer": 0,
        "explain": "Address both the Cultural Venue Network (fees/data) and Central District Residents’ Group (timed entry/stewards) inside Option 3."
      },
      {
        "type": "blank",
        "question": "[Budget check] Option 3 requires $____ million in setup funding and $108 million in annual recurrent costs, within the $120 million recurrent ceiling.",
        "answers": [
          "36"
        ],
        "model": "36",
        "explain": "Separate the $36M setup cost from the $108M annual recurrent cost ($12M below Treasury’s $120M cap)."
      }
    ],
    "recommend": [
      {
        "type": "choice",
        "question": "[Who / When / Where] Which pilot setup is most concrete?",
        "options": [
          "Culture, Tourism and Commerce Bureau leads with transport agencies, district offices and venue operators; launch in eight months across two central and two under-visited districts.",
          "Wait 6–8 years for a new convention complex.",
          "Issue universal $200 coupons at the airport."
        ],
        "answer": 0,
        "explain": "Name the Bureau, partner agencies, 8-month timeline and balanced 2-central + 2-under-visited district scope."
      },
      {
        "type": "choice",
        "question": "[Resources / Support] How does Option 3 tackle both P1 and P2?",
        "options": [
          "Timed entry and peak-day stewards manage central crowding (P1), while bundled ticketing, transport/coach info and small-venue offers boost non-core weekday visits (P2).",
          "Universal coupons manage central street crowding.",
          "Closing non-core venues saves promenade maintenance."
        ],
        "answer": 0,
        "explain": "Map crowd stewards/timed entry to P1 and bundled ticketing/coach access to P2, with promenade maintenance funded explicitly."
      },
      {
        "type": "blank",
        "question": "[KPIs / Review] Track peak pedestrian flow, non-core venue visits, small-operator participation and local ____; review after one full visitor season.",
        "answers": [
          "complaints"
        ],
        "model": "complaints",
        "explain": "Track crowd flow, dispersal (non-core visits), SME participation and local complaints over one full visitor season."
      },
      {
        "type": "choice",
        "question": "[Approval] Which closing line clearly states the approval sought?",
        "options": [
          "Members are invited to endorse the four-district culture-pass pilot ($36 million setup; $108 million recurrent cap) with explicit promenade-maintenance funding and a one-season review.",
          "Please build the $2.8 billion complex immediately.",
          "We will expand the pass regardless of crowd-flow results."
        ],
        "answer": 0,
        "explain": "Close with a clear endorsement request naming the pilot, funding limits and one-season review gate."
      }
    ]
  },
  "gba-services-2026-11-09": {
    "sort": [
      {
        "type": "choice",
        "question": "[Role / Audience / Task] Who are you writing to, and what is your role?",
        "options": [
          "Administrative Officer in the Constitutional and Mainland Affairs Bureau writing to the Cross-boundary Service Coordination Committee.",
          "Privacy Commissioner’s Office writing to district liaison counters.",
          "Cross-boundary Families Network writing to Treasury."
        ],
        "answer": 0,
        "explain": "Lock in Role (AO, Constitutional and Mainland Affairs Bureau) and Audience (Cross-boundary Service Coordination Committee)."
      },
      {
        "type": "blank",
        "question": "[P1 / P2] In a survey of 4,200 users, ____% had repeated an eligibility assessment and 27% had missed a follow-up.",
        "answers": [
          "34"
        ],
        "model": "34",
        "explain": "Use 34% repeated assessments and 27% missed follow-ups for P1, alongside 41% older/chronic-care trips, 29% digital-help need and 44% first-contact resolution for P2."
      },
      {
        "type": "choice",
        "question": "[Options] Which summary of the three options is accurate?",
        "options": [
          "O1: $1,000 voucher (~$510M/yr recurrent); O2: $2.1B capital centre (5–7 years, 230 staff, $190M/yr); O3: $42M setup + $126M/yr navigator pilot across 3 corridors in 6 months.",
          "O1: $126M/yr; O2: 6 months; O3: $2.1B capital.",
          "O3 builds a central cross-boundary database immediately."
        ],
        "answer": 0,
        "explain": "Keep costs, timelines, staffing and Treasury’s ban on premature central databases clear during the sort."
      },
      {
        "type": "blank",
        "question": "[Objections / Constraints] Treasury caps recurrent coordination spending at $____ million and bars building a central database before a pilot proves need.",
        "answers": [
          "140"
        ],
        "model": "140",
        "explain": "Note the $140M recurrent cap, no-central-database rule and Privacy Commissioner’s consent/minimisation/correction requirements."
      },
      {
        "type": "choice",
        "question": "[Delivery] Which item in Document A should be dropped as noise?",
        "options": [
          "The interdepartmental dragon boat regatta planned for August.",
          "44% first-contact resolution at existing district liaison counters.",
          "29% of surveyed users needing help with digital forms."
        ],
        "answer": 0,
        "explain": "Drop the August dragon boat regatta; keep the 44% resolution rate and 29% digital-support figure for P2 and KPIs."
      }
    ],
    "problems": [
      {
        "type": "choice",
        "question": "[P1] Which statement frames Problem 1 accurately?",
        "options": [
          "Service navigation is fragmented across boundaries: 34% of surveyed users repeated an eligibility assessment and 27% missed a follow-up due to uncoordinated records and appointments.",
          "86,000 residents travel across the boundary every month.",
          "The regatta takes place in August."
        ],
        "answer": 0,
        "explain": "Show how uncoordinated records/appointments cause duplicated assessments (34%) and missed follow-ups (27%)."
      },
      {
        "type": "blank",
        "question": "[P2] Older users and people with chronic conditions make 41% of reported service trips, while existing liaison counters resolve only ____% of enquiries at first contact.",
        "answers": [
          "44"
        ],
        "model": "44",
        "explain": "Combine 41% vulnerable users, 29% needing help with digital forms and 44% first-contact resolution to frame the accessibility gap."
      },
      {
        "type": "choice",
        "question": "[Implication] What is the main implication if both gaps continue?",
        "options": [
          "Older and medically vulnerable residents face avoidable delays, interrupted care and wasted journeys, or abandon services altogether.",
          "All 12,000 annual liaison enquiries will shift online smoothly.",
          "Cross-boundary trips will stop growing."
        ],
        "answer": 0,
        "explain": "Connect duplicated checks and low accessibility to interrupted care, extra travel burdens and service drop-off."
      }
    ],
    "options": [
      {
        "type": "choice",
        "question": "[Criteria] Which criteria best drive the option comparison?",
        "options": [
          "Continuity and accessibility, recurrent affordability (<$140M), delivery speed and privacy safeguards.",
          "Size of a single checkpoint building.",
          "Number of vouchers printed."
        ],
        "answer": 0,
        "explain": "Align criteria with user continuity, vulnerable-group access, fiscal cap, speed and privacy compliance."
      },
      {
        "type": "choice",
        "question": "[Trade-off] Why do Option 1 and Option 2 fail the Committee’s constraints?",
        "options": [
          "O1 (~$510M/yr) exceeds the $140M cap and leaves duplicated assessments intact; O2 ($2.1B capital, 5–7 years, 230 staff, $190M/yr) breaches both the cost ceiling and timeline.",
          "O1 takes 5–7 years; O2 costs $126M/yr.",
          "Both O1 and O2 stay under $140M recurrently."
        ],
        "answer": 0,
        "explain": "Contrast O1’s untargeted overspend with O2’s excessive capital, 5–7 year lag and $190M/yr recurrent cost."
      },
      {
        "type": "choice",
        "question": "[Choice + objection] How should you address the Privacy Commissioner’s and digital-access concerns under Option 3?",
        "options": [
          "Use informed consent, minimum necessary record summaries, access logging and clear correction procedures, while retaining paper and in-person routes.",
          "Build a central database without user consent to speed up referrals.",
          "Require all users to submit digital forms only."
        ],
        "answer": 0,
        "explain": "Build consent, data minimisation, correction rights and non-digital access directly into Option 3."
      },
      {
        "type": "blank",
        "question": "[Budget check] Option 3 requires $42 million in setup funding and $____ million in annual recurrent costs, within the $140 million ceiling.",
        "answers": [
          "126"
        ],
        "model": "126",
        "explain": "Keep $42M one-off setup separate from $126M annual recurrent spending (within the $140M cap)."
      }
    ],
    "recommend": [
      {
        "type": "choice",
        "question": "[Who / When / Where] Which rollout plan is most concrete?",
        "options": [
          "Constitutional and Mainland Affairs Bureau leads with health, social-service and district teams; launch within six months in three high-use corridors and run for one year.",
          "Build a $2.1B checkpoint centre before coordinating appointments.",
          "Leave liaison counters unchanged with no referral support."
        ],
        "answer": 0,
        "explain": "Name the lead Bureau, partner teams, 3-corridor scope, 6-month launch and 1-year pilot duration."
      },
      {
        "type": "choice",
        "question": "[Resources / Support] How does Option 3 address both P1 and P2?",
        "options": [
          "Appointment coordination and consent-based record summaries reduce repeated checks (P1), while staffed navigation desks and paper/in-person help assist older and non-digital users (P2).",
          "Universal $1,000 vouchers fix uncoordinated medical appointments.",
          "Removing staffed counters improves first-contact resolution."
        ],
        "answer": 0,
        "explain": "Map referral/summary coordination to P1 and staffed navigation + non-digital access to P2."
      },
      {
        "type": "blank",
        "question": "[KPIs / Review] Measure first-contact resolution, repeated assessments, missed follow-ups, user access and ____ complaints at the 12-month review.",
        "answers": [
          "privacy"
        ],
        "model": "privacy",
        "explain": "Track both service continuity/access KPIs and privacy complaints before considering any shared digital system."
      },
      {
        "type": "choice",
        "question": "[Approval] Which closing line clearly states the approval sought?",
        "options": [
          "Members are invited to endorse the three-corridor navigator pilot ($42 million setup; $126 million recurrent cap) with consent-based summaries and a 12-month review before any central system is considered.",
          "Please approve a central cross-boundary database today.",
          "We will expand to all districts without evaluating privacy outcomes."
        ],
        "answer": 0,
        "explain": "State the exact pilot, funding caps and the 12-month evidence gate required by Treasury."
      }
    ]
  },
  "family-support-2026-11-09": {
    "sort": [
      {
        "type": "choice",
        "question": "[Role / Audience / Task] Who are you writing to, and what is your role?",
        "options": [
          "Administrative Officer in the Labour and Family Bureau writing to the Task Force on Family and Childcare Support.",
          "Parents’ Association writing to NGOs.",
          "Early Childhood Providers Council writing to Treasury."
        ],
        "answer": 0,
        "explain": "Lock in Role (AO, Labour and Family Bureau) and Audience (Task Force on Family and Childcare Support)."
      },
      {
        "type": "blank",
        "question": "[P1 / P2] For children under three, subsidised full-day places cover ____% of assessed demand, with an 11-month median wait in four outer districts.",
        "answers": [
          "58"
        ],
        "model": "58",
        "explain": "Pair 58% under-3 coverage and 11-month outer-district wait (plus 44% citing cost/availability) for P1, with 23% mothers’ hours drop, 14% staff vacancy and 39% post-6 p.m. unused places for P2."
      },
      {
        "type": "choice",
        "question": "[Options] Which summary of the three policy options is accurate?",
        "options": [
          "O1: $20,000 newborn grant ($648M/yr, 4 months); O2: 12 public centres ($1.5B capital, 4–6 years, 310 staff); O3: $28M setup + $146M/yr care-hours partnership (2 districts in 7 months).",
          "O1: $146M/yr; O2: 7 months; O3: $1.5B capital.",
          "All three options expand evening childcare hours within 7 months."
        ],
        "answer": 0,
        "explain": "Keep each option’s cost, lead time, staffing requirement and childcare-hour impact distinct."
      },
      {
        "type": "blank",
        "question": "[Objections / Constraints] Treasury caps annual recurrent family-service additions at $____ million.",
        "answers": [
          "160"
        ],
        "model": "160",
        "explain": "Note the $160M recurrent cap alongside Parents’ call for late-shift hours/simple rules and Providers’ call for predictable contracts and safe staffing."
      },
      {
        "type": "choice",
        "question": "[Delivery] Which item in Document A should be dropped as noise?",
        "options": [
          "The bureau’s staff family fun day planned for July.",
          "39% of subsidised places unused after 6 p.m. due to mismatched opening hours.",
          "14% vacancy in qualified early-childhood staff."
        ],
        "answer": 0,
        "explain": "Drop the staff family fun day; keep the post-6 p.m. mismatch and 14% staff vacancy for P2 and Option 3 design."
      }
    ],
    "problems": [
      {
        "type": "choice",
        "question": "[P1] Which statement frames Problem 1 without overlapping P2?",
        "options": [
          "Affordable childcare supply falls short of demand: subsidised under-three places cover only 58% of assessed demand, with an 11-month median wait in four outer districts.",
          "39% of places are unused after 6 p.m.",
          "The staff family fun day is in July."
        ],
        "answer": 0,
        "explain": "Keep P1 focused on overall supply shortage and outer-district waiting times; save opening-hour and staffing mismatches for P2."
      },
      {
        "type": "blank",
        "question": "[P2] Among mothers returning from parental leave, ____% did not resume previous hours, while 39% of subsidised places are unused after 6 p.m.",
        "answers": [
          "23"
        ],
        "model": "23",
        "explain": "Combine 23% mothers’ reduced hours, 39% post-6 p.m. unused places and 14% qualified staff vacancies to show unusable nominal capacity."
      },
      {
        "type": "choice",
        "question": "[Implication] What is the main implication of these two gaps?",
        "options": [
          "Parents—especially in outer districts or on shift work—face constrained work choices and lower household income, while existing subsidised places sit unused in the evening.",
          "Newborn grants will automatically eliminate the 14% staff vacancy.",
          "Outer-district waits will disappear without extra places."
        ],
        "answer": 0,
        "explain": "Link supply shortage and schedule mismatch to lost maternal employment/income, fertility barriers (44%) and wasted evening capacity."
      }
    ],
    "options": [
      {
        "type": "choice",
        "question": "[Criteria] Which criteria best evaluate the three options?",
        "options": [
          "Targeted access and parental employment impact, recurrent affordability (<$160M), speed/staffing feasibility and provider sustainability.",
          "One-off cash per birth.",
          "Number of new buildings opened in 6 years."
        ],
        "answer": 0,
        "explain": "Choose criteria that test whether options actually unlock usable childcare hours within fiscal and staffing limits."
      },
      {
        "type": "choice",
        "question": "[Trade-off] Why do Option 1 and Option 2 fall short?",
        "options": [
          "O1 ($648M/yr) breaches the $160M cap and adds no childcare places or evening hours; O2 ($1.5B capital, 4–6 years, 310 qualified staff) is too slow and faces severe staffing hurdles.",
          "O1 takes 4–6 years; O2 costs $146M/yr.",
          "Both O1 and O2 fit under the $160M cap."
        ],
        "answer": 0,
        "explain": "Show O1’s fiscal breach and zero supply impact, and O2’s 4–6 year lag and 310-staff constraint amid a 14% vacancy rate."
      },
      {
        "type": "choice",
        "question": "[Choice + objection] How should you address the Providers Council’s and Parents’ objections inline under Option 3?",
        "options": [
          "Use multi-year service contracts, safe staffing standards and a retention allowance tied to audited coverage, paired with simple means-tested credits.",
          "Issue one-year unpredictable grants and complex means-testing forms.",
          "Close centres at 6 p.m. to save staffing costs."
        ],
        "answer": 0,
        "explain": "Meet provider recruitment concerns with multi-year contracts and retention support, and parent concerns with simple rules and flexible hours."
      },
      {
        "type": "blank",
        "question": "[Budget check] Option 3 requires $28 million in setup funding and $____ million in annual recurrent spending, within Treasury’s $160 million cap.",
        "answers": [
          "146"
        ],
        "model": "146",
        "explain": "Separate $28M setup from $146M recurrent spending ($14M below the $160M recurrent cap)."
      }
    ],
    "recommend": [
      {
        "type": "choice",
        "question": "[Who / When / Where] Which rollout arrangement is most concrete?",
        "options": [
          "Labour and Family Bureau leads with accredited NGOs, district offices and employers; launch in two outer districts within seven months, prioritising long-wait and shift-work families.",
          "Wait 4–6 years to build 12 public centres before helping shift workers.",
          "Launch universal newborn grants without targeting lower-income households."
        ],
        "answer": 0,
        "explain": "Name the Bureau, partners, 2 outer districts (11-month waits), 7-month timeline and target families."
      },
      {
        "type": "choice",
        "question": "[Resources / Support] How do Option 3’s measures map to P1 and P2?",
        "options": [
          "Purchasing places from accredited NGOs with means-tested credits expands affordable access (P1), while flexible evening hours and staff retention allowances unlock post-6 p.m. capacity (P2).",
          "A $20,000 newborn grant fixes post-6 p.m. opening hours.",
          "Cutting staff retention reduces outer-district waits."
        ],
        "answer": 0,
        "explain": "Map NGO place purchases + credits to P1 and flexible hours + staff retention to P2."
      },
      {
        "type": "blank",
        "question": "[KPIs / Review] Track median wait, evening place utilisation, household eligibility take-up and ____-to-work hours at the one-year review.",
        "answers": [
          "return"
        ],
        "model": "return",
        "explain": "Treasury explicitly requires reporting take-up and parental employment (return-to-work) outcomes alongside waits and evening utilisation."
      },
      {
        "type": "choice",
        "question": "[Approval] Which closing line clearly states the approval sought?",
        "options": [
          "Members are invited to endorse the two-district care-hours partnership ($28 million setup; $146 million recurrent cap) with a one-year review of safe staffing and actual take-up.",
          "Please approve 12 new centres and a universal newborn grant.",
          "We will expand based on places announced rather than utilisation."
        ],
        "answer": 0,
        "explain": "Close with a crisp endorsement request naming the pilot, funding limits and one-year staffing/access review."
      }
    ]
  },
  "platform-work-2026-11-09": {
    "sort": [
      {
        "type": "choice",
        "question": "[Role / Audience / Task] Who are you writing to, and what is your role?",
        "options": [
          "Administrative Officer in the Labour and Skills Bureau writing to the Task Group on Platform Work Standards.",
          "Courier Union writing to Digital Platforms Association.",
          "Insurance regulator writing to small restaurants."
        ],
        "answer": 0,
        "explain": "Confirm Role (AO, Labour and Skills Bureau) and Audience (Task Group on Platform Work Standards)."
      },
      {
        "type": "blank",
        "question": "[P1 / P2] Of ~46,000 active couriers, 61% rely on platform work for at least half their income, while ____% lack clear accident-coverage information.",
        "answers": [
          "42"
        ],
        "model": "42",
        "explain": "Pair 37% unpredictable weekly earnings, 26% injury rate and 42% unclear coverage for P1 with 7.5 unpaid waiting hours and 18-day appeal times for P2."
      },
      {
        "type": "choice",
        "question": "[Options] Which summary of the three options is accurate?",
        "options": [
          "O1: $120/active-hr guarantee ($920M/yr); O2: 10 centres ($1.1B capital, 5 years, 180 staff, $170M/yr); O3: $20M setup + $112M/yr portable protection & transparency code (6 months).",
          "O1: $112M/yr; O2: 6 months; O3: $920M/yr.",
          "All three options are funded entirely by general taxation without levies."
        ],
        "answer": 0,
        "explain": "Keep public costs, capital/staffing lags and Option 3’s shared platform-levy model distinct."
      },
      {
        "type": "blank",
        "question": "[Objections / Constraints] Treasury caps new recurrent protection spending at $____ million and requires co-funding.",
        "answers": [
          "125"
        ],
        "model": "125",
        "explain": "Note the $125M recurrent ceiling, co-funding rule, Courier Union’s deduction/appeal concerns and Platforms’ small-operator levy concern."
      },
      {
        "type": "choice",
        "question": "[Delivery] Which item in Document A should be dropped as noise?",
        "options": [
          "The Labour Bureau’s annual sports day scheduled for September.",
          "Disputed account suspensions taking 18 days to resolve on average.",
          "78% of couriers preferring flexible hours."
        ],
        "answer": 0,
        "explain": "Drop the September sports day; keep the 18-day appeal time and 78% flexibility preference."
      }
    ],
    "problems": [
      {
        "type": "choice",
        "question": "[P1] Which statement frames Problem 1 without overlapping P2?",
        "options": [
          "Couriers cannot reliably assess earnings or protection: 61% depend substantially on platform income, yet 37% face unpredictable weekly earnings, 26% reported an injury and 42% lack clear coverage information.",
          "Disputed account suspensions take 18 days to resolve.",
          "The Labour Bureau’s sports day is in September."
        ],
        "answer": 0,
        "explain": "Focus P1 on income volatility and unclear accident protection; keep unpaid waits and slow suspension appeals in P2."
      },
      {
        "type": "blank",
        "question": "[P2] Couriers spend a median of 7.5 hours weekly waiting unpaid between orders, and disputed account suspensions take ____ days on average to resolve.",
        "answers": [
          "18"
        ],
        "model": "18",
        "explain": "Use 7.5 unpaid waiting hours and 18-day appeal resolution to show opaque, slow platform decision-making."
      },
      {
        "type": "choice",
        "question": "[Implication] What is the main implication of both gaps?",
        "options": [
          "Injured workers risk uncompensated financial loss, delayed appeals abruptly interrupt household income and opaque deductions erode trust and enforcement.",
          "All couriers will give up flexible hours immediately.",
          "Smaller platforms will automatically double their margins."
        ],
        "answer": 0,
        "explain": "Connect unclear cover and slow/opaque appeals to financial vulnerability, interrupted income and weak accountability."
      }
    ],
    "options": [
      {
        "type": "choice",
        "question": "[Criteria] Which criteria best weigh the three options?",
        "options": [
          "Worker protection and transparency, public affordability (<$125M), delivery speed/capacity and operator viability.",
          "Number of physical rest buildings.",
          "Eliminating flexible working hours."
        ],
        "answer": 0,
        "explain": "Balance worker protection and fiscal limits with preservation of flexible work and small-operator viability."
      },
      {
        "type": "choice",
        "question": "[Trade-off] Why do Option 1 and Option 2 fail the Task Group’s needs?",
        "options": [
          "O1 ($920M/yr) blows past the $125M cap, risks under-reporting of hours and ignores safety; O2 ($1.1B capital, 5 years, 180 staff, $170M/yr) breaches the cap and takes five years.",
          "O1 takes five years; O2 costs $112M/yr.",
          "Both O1 and O2 use platform levies."
        ],
        "answer": 0,
        "explain": "Show O1’s fiscal/incentive flaw and safety omission, and O2’s 5-year lag and $170M/yr recurrent breach."
      },
      {
        "type": "choice",
        "question": "[Choice + objection] How should you address the Digital Platforms Association’s concern about levies driving out small operators under Option 3?",
        "options": [
          "Introduce a phased levy rate, consistent rules across platforms and a temporary co-funding tier for smaller firms, reviewed annually.",
          "Exempt all platforms from accident coverage permanently.",
          "Impose the maximum levy rate on small operators on day one."
        ],
        "answer": 0,
        "explain": "Address small-operator margins directly inside Option 3 using staged rates, common rules and a temporary co-funding tier."
      },
      {
        "type": "blank",
        "question": "[Budget check] Option 3 requires $____ million in setup funding and $112 million in annual recurrent administration and premium support, within the $125 million cap.",
        "answers": [
          "20"
        ],
        "model": "20",
        "explain": "Separate the $20M one-off setup cost from the $112M annual recurrent cost ($13M below the $125M cap)."
      }
    ],
    "recommend": [
      {
        "type": "choice",
        "question": "[Who / When / Where] Which rollout arrangement is most concrete?",
        "options": [
          "Labour and Skills Bureau leads with the insurance regulator, worker representatives and participating platforms; start in six months with platforms covering the highest courier volumes.",
          "Wait five years to build 10 public courier centres first.",
          "Guarantee $120 per active hour without safety training."
        ],
        "answer": 0,
        "explain": "Name the Bureau, insurance regulator, worker reps and high-volume platforms, launching in 6 months."
      },
      {
        "type": "choice",
        "question": "[Resources / Support] How do Option 3’s measures map to P1 and P2?",
        "options": [
          "Safety training, shared accident cover and standard earnings statements tackle P1, while rapid account-appeal channels and clear deduction rules tackle P2.",
          "Building rest centres resolves 18-day suspension appeals.",
          "Removing earnings statements improves transparency."
        ],
        "answer": 0,
        "explain": "Map accident cover + earnings statements to P1 and rapid appeal channels + deduction clarity to P2."
      },
      {
        "type": "blank",
        "question": "[KPIs / Review] Measure verified accident coverage, statement compliance, injury rates and median ____ resolution time at the one-year review.",
        "answers": [
          "appeal",
          "dispute"
        ],
        "model": "appeal",
        "explain": "Track safety/coverage and dispute-resolution KPIs before adjusting any levy rate."
      },
      {
        "type": "choice",
        "question": "[Approval] Which closing line clearly states the endorsement sought?",
        "options": [
          "Members are invited to endorse the six-month portable protection and transparency pilot ($20 million setup; $112 million recurrent cap) with a one-year review before any levy adjustment.",
          "Please set a $920 million universal earnings guarantee.",
          "We will raise the levy before collecting safety data."
        ],
        "answer": 0,
        "explain": "End with a clear endorsement request tying the pilot and funding envelope to published one-year data."
      }
    ]
  },
  "public-space-2026-11-09": {
    "sort": [
      {
        "type": "choice",
        "question": "[Role / Audience / Task] Who are you writing to, and what is your role?",
        "options": [
          "Administrative Officer in the Environment and Public Realm Bureau writing to the Interdepartmental Task Group on Neighbourhood Open Space.",
          "Access for All Coalition writing to district offices.",
          "Neighbourhood Operators’ Association writing to Treasury."
        ],
        "answer": 0,
        "explain": "Lock in Role (AO, Environment and Public Realm Bureau) and Audience (Interdepartmental Task Group on Neighbourhood Open Space)."
      },
      {
        "type": "blank",
        "question": "[P1 / P2] Older inner districts provide ____ square metres of open space per resident, compared with 6.4 square metres in newer districts.",
        "answers": [
          "1.8"
        ],
        "model": "1.8",
        "explain": "Pair 1.8 vs 6.4 m²/resident and 31%/24% 15-minute access barriers for P1 with 35% weekend over-capacity, 48h vs 96h repair times and 22% week-old open defects for P2."
      },
      {
        "type": "choice",
        "question": "[Options] Which summary of the three options is accurate?",
        "options": [
          "O1: $600 household credit ($540M/yr); O2: 3 regional parks ($3.2B capital, 7–10 years, $165M/yr, 240 staff); O3: $33M setup + $104M/yr neighbourhood compact (4 districts in 7 months).",
          "O1: $104M/yr; O2: 7 months; O3: $3.2B capital.",
          "All three options add peak-time stewards and step-free links within 7 months."
        ],
        "answer": 0,
        "explain": "Keep each option’s cost, lead time, staffing and operational focus distinct."
      },
      {
        "type": "blank",
        "question": "[Objections / Constraints] Treasury caps recurrent public-space spending at $____ million and requires prioritising districts with low provision and high unmet need.",
        "answers": [
          "115"
        ],
        "model": "115",
        "explain": "Note the $115M recurrent cap alongside Access for All’s no-smartphone-exclusion warning and Operators’ call for steward authority and repair-outcome contracts."
      },
      {
        "type": "choice",
        "question": "[Delivery] Which item in Document A should be dropped as noise?",
        "options": [
          "The municipal gardening showcase opening in November.",
          "Maintenance response averaging 48 hours in central sites and 96 hours in outer districts.",
          "Weekend use at 12 sites exceeding designed capacity by 35%."
        ],
        "answer": 0,
        "explain": "Drop the November gardening showcase; keep the 48h vs 96h repair gap and 35% over-capacity figures."
      }
    ],
    "problems": [
      {
        "type": "choice",
        "question": "[P1] Which statement frames Problem 1 without overlapping P2?",
        "options": [
          "Open-space access is geographically and physically unequal: older districts have 1.8 m² per resident (vs 6.4 m² in newer districts), and 31% of older people and 24% of mobility-limited residents cannot reach a park within 15 minutes.",
          "22% of reported defects remain open after one week.",
          "The municipal gardening showcase opens in November."
        ],
        "answer": 0,
        "explain": "Keep P1 focused on unequal spatial provision and physical 15-minute access barriers."
      },
      {
        "type": "blank",
        "question": "[P2] Weekend use at 12 waterfront and hillside sites exceeds designed capacity by 35%, while ____% of reported defects remain open after one week.",
        "answers": [
          "22"
        ],
        "model": "22",
        "explain": "Combine 35% weekend over-capacity, doubled litter/safety incidents, 48h vs 96h response times and 22% week-old open defects for P2."
      },
      {
        "type": "choice",
        "question": "[Implication] What is the main implication if both gaps persist?",
        "options": [
          "Older and mobility-limited residents lose recreation and social connection, while persistent crowding and slow repairs drive up safety incidents and erode public trust.",
          "Maintenance response times in outer districts will fall to 48 hours on their own.",
          "All residents will easily reach regional parks within 15 minutes."
        ],
        "answer": 0,
        "explain": "Connect unequal access to social exclusion and crowding/repair delays to safety risks and declining public confidence."
      }
    ],
    "options": [
      {
        "type": "choice",
        "question": "[Criteria] Which criteria best evaluate the three options?",
        "options": [
          "Equity and safety, recurrent affordability (<$115M), delivery speed/staffing and inclusive non-digital access.",
          "Size of household recreation credits.",
          "Number of regional parks built in 10 years."
        ],
        "answer": 0,
        "explain": "Use equity, safety, fiscal cap, speed and inclusive access to compare the options."
      },
      {
        "type": "choice",
        "question": "[Trade-off] Why do Option 1 and Option 2 fall short?",
        "options": [
          "O1 ($540M/yr) breaches the $115M cap and adds neither space nor maintenance; O2 ($3.2B capital, 7–10 years, 240 staff, $165M/yr) exceeds the cap and delays relief for up to a decade.",
          "O1 takes 7–10 years; O2 costs $104M/yr.",
          "Both O1 and O2 prioritise low-provision inner districts within a year."
        ],
        "answer": 0,
        "explain": "Contrast O1’s lack of physical/maintenance impact with O2’s $3.2B/10-year/240-staff scale and $165M/yr recurrent breach."
      },
      {
        "type": "choice",
        "question": "[Choice + objection] How should you address Access for All’s and Operators’ objections inline under Option 3?",
        "options": [
          "Retain walk-in access and telephone booking (no app-only gate), and write steward authority, training and repair-response standards into maintenance contracts.",
          "Make all park entry app-only to control crowds.",
          "Pay maintenance contractors for inspections regardless of repair speed."
        ],
        "answer": 0,
        "explain": "Address non-smartphone inclusion and contract-based steward/repair standards directly inside Option 3."
      },
      {
        "type": "blank",
        "question": "[Budget check] Option 3 requires $33 million in setup funding and $____ million in annual recurrent costs, within Treasury’s $115 million ceiling.",
        "answers": [
          "104"
        ],
        "model": "104",
        "explain": "Separate $33M setup funding from $104M annual recurrent costs ($11M below the $115M recurrent cap)."
      }
    ],
    "recommend": [
      {
        "type": "choice",
        "question": "[Who / When / Where] Which rollout plan is most concrete?",
        "options": [
          "Environment and Public Realm Bureau leads with district offices and accessibility groups; pilot in four low-provision districts within seven months and operate for one year.",
          "Wait 7–10 years for three regional parks before repairing defects.",
          "Send $600 credits to every household regardless of district provision."
        ],
        "answer": 0,
        "explain": "Name the Bureau, partners, 4 low-provision districts, 7-month launch and 1-year pilot period."
      },
      {
        "type": "choice",
        "question": "[Resources / Support] How does Option 3 address both P1 and P2?",
        "options": [
          "Small shaded rest areas and step-free links improve local inclusive access (P1), while peak-time stewards and outcome-based maintenance contracts tackle crowding and repair delays (P2).",
          "Household credits fix step-free links and outer-district repair delays.",
          "App-only reservations double outer-district open space."
        ],
        "answer": 0,
        "explain": "Map step-free links + shaded rest areas to P1 and stewards + repair-timed contracts to P2."
      },
      {
        "type": "blank",
        "question": "[KPIs / Review] Track step-free access, defects closed within ____ hours, peak crowd incidents and user feedback at the one-year review.",
        "answers": [
          "48"
        ],
        "model": "48",
        "explain": "Benchmark outer-district repairs against the 48-hour central response standard alongside step-free access, crowd incidents and user feedback."
      },
      {
        "type": "choice",
        "question": "[Approval] Which closing line clearly states the approval sought?",
        "options": [
          "Members are invited to endorse the four-district access and maintenance compact ($33 million setup; $104 million recurrent cap) with a one-year review based on safer, inclusive use and faster repairs.",
          "Please approve Option 2’s $3.2 billion regional parks immediately.",
          "We will expand the compact based on visitor counts alone."
        ],
        "answer": 0,
        "explain": "Close with a crisp endorsement request naming the 4-district compact, funding caps and outcome-based 1-year review."
      }
    ]
  },
  "digital-finance-2026-11-09": {
    "sort": [
      {
        "type": "choice",
        "question": "[Role / Audience / Task] Who are you writing to, and what is your task?",
        "options": [
          "Interdepartmental Committee on Digital Finance — recommend a controlled path for safe adoption of tokenised settlement and digital financial services.",
          "Digital Asset Association — draft binding technical specifications for private blockchain vendors.",
          "Treasury Branch — request an uncapped grant programme for all local exporters."
        ],
        "answer": 0,
        "explain": "Lock in Role (AO, Financial Services Bureau), Audience (Interdepartmental Committee on Digital Finance) and Task in the first minute."
      },
      {
        "type": "blank",
        "question": "[P1 / P2] Twenty-three local institutions tested tokenised settlement, but only ____ moved to limited commercial use and 42% of smaller firms cite integration cost as a barrier.",
        "answers": [
          "7",
          "seven"
        ],
        "model": "7",
        "explain": "Pair the 7/23 commercial conversion and 42% small-firm cost barrier for P1 with the 3 trial incidents and 36% exporter understanding for P2."
      },
      {
        "type": "choice",
        "question": "[Options] Which summary of the three options is accurate?",
        "options": [
          "O1: $480M recurrent grant (up to $100,000/firm); O2: $1.4B capital public network (5–7 yrs, 160 staff); O3: regulated sandbox and shared assurance ($54M setup, $86M recurrent, 12-month pilot).",
          "O1: $86M recurrent; O2: 12-month pilot; O3: $1.4B capital network.",
          "All three options fit within a $100M recurrent ceiling."
        ],
        "answer": 0,
        "explain": "Keep each option's cost, lead time, staffing and safeguard link distinct during the 0–5 minute sort."
      },
      {
        "type": "blank",
        "question": "[Objections / Constraints] Treasury caps new recurrent public support for digital finance at $____ million.",
        "answers": [
          "100"
        ],
        "model": "100",
        "explain": "Note the $100M recurrent cap alongside the Small Exporters' Council call for shared testing and the Digital Asset Association's warning against technology lock-in."
      },
      {
        "type": "choice",
        "question": "[Delivery] Which item in Document A should be dropped as noise when sorting?",
        "options": [
          "The three trial incidents involving failed reconciliation or delayed redemption.",
          "The Bureau's annual financial-services golf day in October.",
          "The drop in settlement time from one business day to under ten minutes."
        ],
        "answer": 1,
        "explain": "The October golf day is unrelated to tokenised settlement adoption or safeguards."
      }
    ],
    "problems": [
      {
        "type": "choice",
        "question": "[P1] Which statement best frames Problem 1 using Evidence → Interpretation?",
        "options": [
          "Settlement time fell to under ten minutes in trials, but only 7 of 23 institutions reached limited commercial use and 42% of smaller firms cite integration costs, limiting small-firm access.",
          "The Bureau's golf day is scheduled for October.",
          "Option 1 provides up to $100,000 per eligible firm."
        ],
        "answer": 0,
        "explain": "Contrast the technical speed gain with low commercial conversion (7/23) and small-firm integration cost barriers (42%)."
      },
      {
        "type": "blank",
        "question": "[P2] Only ____% of surveyed small exporters understand the difference between a regulated deposit token and an unregulated digital asset.",
        "answers": [
          "36"
        ],
        "model": "36",
        "explain": "Combine the 36% understanding figure with the 3 reconciliation/redemption trial incidents and inconsistent incident reporting to show trust and protection gaps."
      },
      {
        "type": "choice",
        "question": "[Implication] What is the clearest system and market implication if both gaps persist?",
        "options": [
          "Productivity gains concentrate among larger firms while inconsistent incident reporting and product confusion weaken confidence and leave customers unclear about protections.",
          "Small exporters will automatically build their own independent testing facilities.",
          "Unregulated digital assets will replace regulated deposit tokens without risk."
        ],
        "answer": 0,
        "explain": "Connect P1 to uneven competitiveness and P2 to customer protection and market trust."
      }
    ],
    "options": [
      {
        "type": "choice",
        "question": "[Criteria] Which criteria best separate the three options?",
        "options": [
          "Safe and useful adoption, recurrent affordability (<$100M), technical staffing/lead time and small-firm access.",
          "Number of institutions invited to the golf day.",
          "Total grant cheques issued regardless of safety."
        ],
        "answer": 0,
        "explain": "Select criteria that weigh both adoption/access and operational safeguards within Treasury's cap."
      },
      {
        "type": "choice",
        "question": "[Trade-off] Why do Option 1 and Option 2 fall short?",
        "options": [
          "O1 costs $480M recurrently (over the $100M cap) with weak links to safe use; O2 builds a common network but needs $1.4B capital, 5–7 years and 160 technical/compliance staff.",
          "O1 takes 5–7 years; O2 costs $86M recurrently.",
          "Both O1 and O2 are technology-neutral pilots within the $100M cap."
        ],
        "answer": 0,
        "explain": "State each option's appeal first, then show why cost, time, staffing or weak safety links rule it out."
      },
      {
        "type": "choice",
        "question": "[Choice + objection] How should you address the Digital Asset Association's concern about technology lock-in under Option 3?",
        "options": [
          "Use outcome-based, technology-neutral redemption and reconciliation standards with periodic review, alongside independent tests and clear redemption reporting.",
          "Mandate a single proprietary vendor platform for all banks and exporters.",
          "Remove all reconciliation and redemption reporting requirements."
        ],
        "answer": 0,
        "explain": "Answer the lock-in objection inline using technology-neutral, outcome-based standards while keeping independent testing and reporting."
      },
      {
        "type": "blank",
        "question": "[Budget check] Option 3 requires $54 million in setup funding and $____ million in recurrent public support, staying within Treasury's $100 million recurrent cap.",
        "answers": [
          "86"
        ],
        "model": "86",
        "explain": "Keep one-off setup ($54M) separate from annual recurrent support ($86M vs $100M cap)."
      }
    ],
    "recommend": [
      {
        "type": "choice",
        "question": "[Who / When / Where] Which delivery arrangement is most concrete?",
        "options": [
          "Financial Services Bureau leads with regulators, banks, payment providers and exporter groups in a 12-month sandbox and shared assurance pilot inviting diverse institutions and small firms.",
          "Launch a permanent public settlement network immediately without a pilot.",
          "Leave integration testing entirely to individual small exporters."
        ],
        "answer": 0,
        "explain": "Name the lead bureau, partner groups, 12-month pilot duration and target participants."
      },
      {
        "type": "choice",
        "question": "[Resources / Support] How do the core and complementary measures map to P1 and P2?",
        "options": [
          "Shared assurance facility, independent testing and assisted small-exporter onboarding ($54M setup, $86M recurrent) tackle P1; common redemption/reconciliation standards and incident reporting tackle P2.",
          "Give $100,000 grants to all firms without onboarding or testing.",
          "Recruit 160 staff to build a central government network first."
        ],
        "answer": 0,
        "explain": "Link shared testing/onboarding to P1 cost barriers and common standards/incident disclosure to P2 safeguards."
      },
      {
        "type": "blank",
        "question": "[KPIs / Review] Publish settlement reliability, ____ outcomes, incidents and small-firm participation, and review after 12 months before considering scale-up.",
        "answers": [
          "redemption"
        ],
        "model": "redemption",
        "explain": "Treasury and the model both require tracking settlement reliability, redemption performance, incidents and firm uptake."
      },
      {
        "type": "choice",
        "question": "[Approval] Which closing line clearly states what Members are asked to endorse?",
        "options": [
          "Members are invited to endorse the 12-month Option 3 sandbox and shared assurance pilot ($54 million setup; $86 million recurrent support) with technology-neutral standards and a 12-month review.",
          "Please consider digital finance in general.",
          "We will build the $1.4 billion network right away."
        ],
        "answer": 0,
        "explain": "End with one crisp sentence stating the pilot, funding envelope and 12-month review condition."
      }
    ]
  },
  "ai-public-services-2026-11-09": {
    "sort": [
      {
        "type": "choice",
        "question": "[Role / Audience / Task] Who are you writing to, and what decision is needed?",
        "options": [
          "Interdepartmental Committee on Responsible AI — recommend how to build safeguards into public-service AI decisions.",
          "Private AI vendors — negotiate software licence discounts across 20 services.",
          "Civil Service Choir — plan the 12 December concert."
        ],
        "answer": 0,
        "explain": "Confirm Role (AO, Digital Government and Administration Bureau), Audience (Interdepartmental Committee on Responsible AI) and Task first."
      },
      {
        "type": "blank",
        "question": "[P1 / P2] Across 8,600 reviewed cases, ____% of AI-flagged cases were later changed after human review, ranging from 5% to 23% by service.",
        "answers": [
          "12"
        ],
        "model": "12",
        "explain": "Pair the 12% overturned-flag rate (5%–23% spread) for P1 with 4/9 departments explaining appeals, 24-day appeal times and 68% of contracts lacking audit terms for P2."
      },
      {
        "type": "choice",
        "question": "[Options] Which summary of the three options is accurate?",
        "options": [
          "O1: automate 20 services ($260M setup + $175M/yr, 18 mos); O2: 500 manual officers ($235M/yr, 2–3 yrs); O3: human-reviewed 3-service pilot + assurance register ($48M setup + $92M/yr, 6 mos).",
          "O1: $92M/yr; O2: 6 months; O3: $260M setup.",
          "All three options stay below the $100M recurrent cap."
        ],
        "answer": 0,
        "explain": "Record setup vs recurrent costs, staffing and timelines accurately for each option."
      },
      {
        "type": "blank",
        "question": "[Objections / Constraints] Treasury caps annual recurrent AI governance spending at $____ million.",
        "answers": [
          "100"
        ],
        "model": "100",
        "explain": "Note the $100M recurrent cap alongside the Digital Rights Coalition's call for a named human contact/correction route and Managers' Association's concern over frontline workload."
      },
      {
        "type": "choice",
        "question": "[Delivery] Which item in Document A should be dropped as noise when sorting?",
        "options": [
          "The 68% of procurement contracts missing audit access, model-change notice or incident reporting.",
          "The annual civil-service choir concert on 12 December.",
          "The 24-day average appeal resolution time."
        ],
        "answer": 1,
        "explain": "The 12 December choir concert is a distractor unrelated to AI service governance."
      }
    ],
    "problems": [
      {
        "type": "choice",
        "question": "[P1] Which statement frames Problem 1 using Evidence → Interpretation?",
        "options": [
          "Although first-response time fell 21%, 12% of flagged cases (5%–23% across services) were changed after human review, showing inconsistent decision quality.",
          "Nine departments use automated tools.",
          "The civil-service choir concert is on 12 December."
        ],
        "answer": 0,
        "explain": "Balance the 21% speed gain against the 12% overturned-flag rate and wide inter-service variation."
      },
      {
        "type": "blank",
        "question": "[P2] Only four of nine departments publish how to challenge an AI-assisted decision, appeals average 24 days, and ____% of contracts omit audit access, model-change notice or incident reporting.",
        "answers": [
          "68"
        ],
        "model": "68",
        "explain": "Link the 4/9 transparency gap, 24-day appeal delay and 68% procurement contract gap to show weak accountability."
      },
      {
        "type": "choice",
        "question": "[Implication] What is the main implication of these two problems?",
        "options": [
          "Undetected errors can delay or distort service outcomes for residents, while weak challenge routes and missing audit terms erode public trust and accountability.",
          "All departments will stop using digital channels.",
          "Contractors will automatically add audit clauses without procurement reform."
        ],
        "answer": 0,
        "explain": "Connect P1 to unfair/delayed resident outcomes and P2 to weak accountability and public trust."
      }
    ],
    "options": [
      {
        "type": "choice",
        "question": "[Criteria] Which criteria best separate the options?",
        "options": [
          "Service speed and accuracy, recurrent cost (<$100M), workforce feasibility and fairness/accountability.",
          "Number of automated tools deployed regardless of error rate.",
          "Choir concert attendance."
        ],
        "answer": 0,
        "explain": "Use criteria that test both efficiency and human-oversight/fiscal constraints."
      },
      {
        "type": "choice",
        "question": "[Trade-off] Why do Option 1 and Option 2 fall short?",
        "options": [
          "O1 scales across 20 services but costs $175M/yr (above the $100M cap) before safeguards are ready; O2 costs $235M/yr, needs 500 recruits over 2–3 years and may restore longer queues.",
          "O1 takes 2–3 years to recruit; O2 costs $92M/yr.",
          "Both O1 and O2 fit within the $100M recurrent cap."
        ],
        "answer": 0,
        "explain": "Compare each option's benefit against its fiscal, staffing and safeguard limitations."
      },
      {
        "type": "choice",
        "question": "[Choice + objection] How should you address the Civil Service Managers' Association's workload concern inline under Option 3?",
        "options": [
          "Set risk-based review thresholds, provide staff training and fund dedicated appeal capacity within the pilot, while excluding high-impact final decisions from automation.",
          "Require manual review of every single enquiry without extra training or time.",
          "Remove human appeals so frontline staff are not slowed down."
        ],
        "answer": 0,
        "explain": "Address workload concerns with risk-based thresholds, training and funded appeal capacity rather than dropping oversight."
      },
      {
        "type": "blank",
        "question": "[Budget check] Option 3 requires $48 million for setup and $____ million in annual recurrent governance and support costs (within the $100 million cap).",
        "answers": [
          "92"
        ],
        "model": "92",
        "explain": "Keep $48M one-off setup separate from $92M annual recurrent spending, which stays below Treasury's $100M ceiling."
      }
    ],
    "recommend": [
      {
        "type": "choice",
        "question": "[Who / When / Where] Which delivery arrangement is most concrete?",
        "options": [
          "Digital Government and Administration Bureau leads with participating departments, procurement officers and user representatives; launch a 3-service pilot in low-risk triage within 6 months.",
          "Deploy vendor systems across all 20 services immediately.",
          "Wait 3 years to hire 500 manual officers before setting audit standards."
        ],
        "answer": 0,
        "explain": "Name the lead bureau, partners, 6-month timeline, 3-service scope and low-risk triage boundary."
      },
      {
        "type": "choice",
        "question": "[Resources / Support] How do the core and complementary measures map to P1 and P2?",
        "options": [
          "Human-reviewed low-risk triage and risk-based thresholds ($48M setup, $92M/yr) tackle P1; accessible human contact, correction rights, funded appeal capacity and mandatory audit/change/incident contract clauses tackle P2.",
          "Drop procurement audit clauses to speed up vendor onboarding.",
          "Spend $260M on licences before publishing an assurance register."
        ],
        "answer": 0,
        "explain": "Map human review/thresholds to P1 decision quality and appeal/audit rules to P2 accountability."
      },
      {
        "type": "blank",
        "question": "[KPIs / Review] Measure response time, changed flags, appeal resolution, user complaints and contract-audit compliance at the 12-month review, and ____ any tool that fails the audit threshold.",
        "answers": [
          "suspend"
        ],
        "model": "suspend",
        "explain": "The model pairs 12-month KPI tracking with a clear enforcement trigger: suspend any tool failing the audit threshold."
      },
      {
        "type": "choice",
        "question": "[Approval] Which closing line clearly states what Members are asked to endorse?",
        "options": [
          "Members are invited to endorse the six-month, three-service Option 3 pilot ($48 million setup; $92 million annual cap) with human appeal safeguards and a 12-month review.",
          "Please note the choir concert date.",
          "We will automate all 20 services next month."
        ],
        "answer": 0,
        "explain": "Close with a clear endorsement request naming the pilot, funding caps and 12-month review."
      }
    ]
  },
  "retirement-contributions-2026-11-16": {
    "sort": [
      {
        "type": "choice",
        "question": "[Role / Audience / Task] Who are you writing to, and what is your task?",
        "options": [
          "Director of Retirement Protection — write a memo diagnosing two recovery-process problems, comparing options against budget/deadline, answering objections and recommending a safeguarded package.",
          "Small Employers Federation — negotiate voluntary payroll software discounts.",
          "Staff Canteen Committee — plan the canteen relocation."
        ],
        "answer": 0,
        "explain": "Lock in Role (AO, Labour Bureau), Audience (Director of Retirement Protection) and Task first."
      },
      {
        "type": "blank",
        "question": "[P1 / P2] Of 6,000 overdue employer accounts at end-June, ____ accounts at least 90 days overdue held $36 million of the $60 million outstanding.",
        "answers": [
          "900"
        ],
        "model": "900",
        "explain": "Separate account count (900/6,000 = 15%) from balance share ($36M/$60M = 60%) for P1, and 46-day median notice / 1-in-4 payroll errors for P2."
      },
      {
        "type": "choice",
        "question": "[Options] Which summary of the three options is accurate?",
        "options": [
          "O1: uniform surcharge ($2M/yr, 3 mos, existing systems); O2: 14-day worker alert + correction window + 90-day surcharge ($3M setup, $6M/yr, 5 mos); O3: fast-track all cases ($4M setup, $11M/yr, 9 mos).",
          "O1: $6M/yr, 5 mos; O2: $11M/yr, 9 mos; O3: $2M/yr, 3 mos.",
          "All three options launch within 6 months and stay under $7M recurrent."
        ],
        "answer": 0,
        "explain": "Match each option's setup cost, recurrent cost and launch time accurately."
      },
      {
        "type": "blank",
        "question": "[Objections / Constraints] Treasury requires the pilot to start within ____ months, with setup capped at $4 million and annual recurrent spending capped at $7 million.",
        "answers": [
          "6",
          "six"
        ],
        "model": "6",
        "explain": "Note all three Treasury constraints (6-month start, $4M setup, $7M recurrent) plus Workers' Council and Small Employers Federation objections."
      },
      {
        "type": "choice",
        "question": "[Delivery] Which item in Document A should be dropped as noise when sorting?",
        "options": [
          "The one large trustee proposing to add enforcement costs to the standard member administration fee.",
          "The authority moving its staff canteen to a different floor next year.",
          "The one in four overdue cases requiring manual correction of payroll records."
        ],
        "answer": 1,
        "explain": "The canteen relocation is irrelevant noise; trustee fee pass-through and payroll errors are essential risks."
      }
    ],
    "problems": [
      {
        "type": "choice",
        "question": "[P1] Which statement frames Problem 1 accurately using the Data File figures?",
        "options": [
          "Accounts at least 90 days overdue represent 15% of overdue accounts (900 of 6,000) but hold 60% of the outstanding balance ($36M of $60M), showing persistent arrears drive most unpaid savings.",
          "All 6,000 overdue accounts are at least 90 days late.",
          "The staff canteen is moving floors next year."
        ],
        "answer": 0,
        "explain": "Use 900/6,000 for accounts and $36M/$60M for money outstanding without conflating the two."
      },
      {
        "type": "blank",
        "question": "[P2] Workers received their first notice a median of ____ days after the payment deadline, and one in four reviewed cases required manual correction of payroll records.",
        "answers": [
          "46"
        ],
        "model": "46",
        "explain": "Combine the 46-day notice delay with the 25% manual payroll correction rate (plus trustee fee pass-through risk)."
      },
      {
        "type": "choice",
        "question": "[Implication] What is the main implication of these two gaps for workers and enforcement?",
        "options": [
          "Late notice delays workers' ability to flag missed contributions and protect a large share of savings, while payroll errors mean immediate automatic sanctions could penalise employers unfairly.",
          "Workers will receive higher returns automatically if notice is delayed.",
          "Manual payroll errors eliminate the need for any worker alert."
        ],
        "answer": 0,
        "explain": "Link P1 to protecting concentrated arrears and P2 to timely worker verification and avoiding erroneous penalties."
      }
    ],
    "options": [
      {
        "type": "choice",
        "question": "[Criteria] Which criteria best compare the three options?",
        "options": [
          "Launch speed (<=6 months), recurrent/setup cost (<=$7M / <=$4M), proportionality and ability to recover contributions early.",
          "Whether the canteen relocation is delayed.",
          "Whether all cases are treated identically regardless of error."
        ],
        "answer": 0,
        "explain": "Compare all three options against Treasury's 6-month deadline, $4M/$7M caps, proportionality and recovery effectiveness."
      },
      {
        "type": "choice",
        "question": "[Trade-off] Why do Option 1 and Option 3 fall short?",
        "options": [
          "O1 is fast and cheap ($2M/yr, 3 mos) but leaves notice and reconciliation gaps untouched; O3 breaches both the 6-month deadline (9 mos) and the $7M recurrent cap ($11M/yr).",
          "O1 costs $11M/yr; O3 takes 3 months.",
          "O3 fits within the $7M recurrent cap."
        ],
        "answer": 0,
        "explain": "Option 1 fails on effectiveness; Option 3 fails on both time (9 vs 6 months) and recurrent budget ($11M vs $7M)."
      },
      {
        "type": "choice",
        "question": "[Choice + objection] How should Option 2 address the Small Employers Federation's and Workers' Council's objections inline?",
        "options": [
          "Provide a short, documented pause on escalation for credible payroll disputes (while reviewing repeat defaults separately), and run a finance audit to check member fees for trustee penalty pass-through.",
          "Impose automatic surcharges immediately on all disputed payroll records.",
          "Allow trustees to recover enforcement costs from standard member administration fees."
        ],
        "answer": 0,
        "explain": "Answer both employer-dispute fairness and worker fee-protection objections with concrete safeguards."
      },
      {
        "type": "blank",
        "question": "[Budget check] Option 2 launches in 5 months (within the 6-month limit), costs $____ million for setup (cap $4M) and $6 million a year for operations (cap $7M).",
        "answers": [
          "3"
        ],
        "model": "3",
        "explain": "Verify setup ($3M <= $4M), recurrent ($6M <= $7M) and launch time (5 <= 6 months)."
      }
    ],
    "recommend": [
      {
        "type": "choice",
        "question": "[Who / When / Where] Which delivery arrangement is most concrete?",
        "options": [
          "The Retirement Authority leads a five-month pilot with trustees sending 14-day worker alerts and offering a confidential record-correction route.",
          "Launch Option 3 after nine months without trustee involvement.",
          "Wait until the canteen moves before issuing worker alerts."
        ],
        "answer": 0,
        "explain": "Name the authority, 5-month launch, trustee alert duty and confidential correction route."
      },
      {
        "type": "choice",
        "question": "[Resources / Support] How do resources and safeguards support P1 and P2?",
        "options": [
          "$3M setup and $6M/yr operations fund 90-day targeted escalation (P1) plus 14-day alerts, dispute pause and a finance audit on trustee fees (P2).",
          "Use $11M/yr to refer every case on day one.",
          "Drop the finance audit to save administrative time."
        ],
        "answer": 0,
        "explain": "Map Option 2's funding to targeted arrears recovery and worker/employer safeguards."
      },
      {
        "type": "blank",
        "question": "[KPIs / Review] Review after 6 months of pilot operation, distinguishing days to notify a worker from value ____ to workers' accounts, plus 90-day arrears share and erroneous escalation rate.",
        "answers": [
          "credited"
        ],
        "model": "credited",
        "explain": "Distinguish notification speed from actual money credited to workers' accounts, and compare against a similar non-pilot group."
      },
      {
        "type": "choice",
        "question": "[Approval] Which closing line clearly states what is sought for endorsement?",
        "options": [
          "The Director is invited to endorse the five-month Option 2 pilot ($3 million setup; $6 million annual operation) with dispute-pause and fee-audit safeguards and a six-month operational review.",
          "Please review the canteen floor plan.",
          "We will expand Option 2 city-wide without a comparison group."
        ],
        "answer": 0,
        "explain": "State the exact pilot, funding within caps, key safeguards and 6-month review condition."
      }
    ]
  },
  "basic-housing-registration-2026-11-18": {
    "sort": [
      {
        "type": "choice",
        "question": "[Role / Audience / Task] What is your role, audience and task?",
        "options": [
          "AO in the Housing Bureau preparing an internal discussion paper for the Interdepartmental Administrative Review Committee on risk-based registration and transition support.",
          "Buildings Department inspector issuing immediate blanket eviction notices.",
          "Private landlord association drafting rent-control legislation."
        ],
        "answer": 0,
        "explain": "Lock in Role (AO, Housing Bureau), Audience (Interdepartmental Administrative Review Committee) and Task."
      },
      {
        "type": "blank",
        "question": "[P1 / P2] While 75,070 subdivided units have registered for the 36-month grace period, certification records show about 250 applications, 53 approvals and ____ units listed on the platform.",
        "answers": [
          "83"
        ],
        "model": "83",
        "explain": "Separate registration (75,070 units for the March 2027–Feb 2030 grace period) from certification (250 applications, 53 approvals, 83 listed units)."
      },
      {
        "type": "choice",
        "question": "[Options] Which summary of the three exercise options is accurate?",
        "options": [
          "O1: information only using existing processing; O2: uniform accelerated clearance across all cases (rehousing capacity unknown); O3: separate registration/certification records, prioritise assessed safety concerns and coordinate household support.",
          "O1: $50M grant; O2: risk-based support; O3: blanket clearance.",
          "All three options come with pre-approved rehousing budgets."
        ],
        "answer": 0,
        "explain": "Keep the three teaching proposals distinct and note that no option budgets or rehousing inventories are supplied."
      },
      {
        "type": "blank",
        "question": "[Objections / Constraints] No additional funding or staffing has been approved in this exercise; officers must obtain ____ delivery plans before committing resources.",
        "answers": [
          "costed"
        ],
        "model": "costed",
        "explain": "Note the zero pre-approved budget constraint plus stakeholder objections (owners fearing unequal treatment; tenants fearing displacement before support)."
      },
      {
        "type": "choice",
        "question": "[Delivery] Which evidence limit must be respected when planning delivery?",
        "options": [
          "The 53 approvals concern applications while 83 platform entries concern units, so dividing them does not give an approval rate, and registration totals do not measure safety compliance or rehousing supply.",
          "Dividing 53 by 83 proves a 64% unit approval rate.",
          "Kowloon's 49,100 registered units prove every unit in Kowloon is unsafe."
        ],
        "answer": 0,
        "explain": "Keep units of account separate (applications vs units) and do not treat registration counts as safety compliance or rehousing capacity."
      }
    ],
    "problems": [
      {
        "type": "choice",
        "question": "[P1] Which statement frames Problem 1 using Evidence → Interpretation?",
        "options": [
          "The 75,070 registrations show transition scale but do not certify safety, and the 250 applications, 53 approvals and 83 listed units reflect different stages and units of account that could mislead residents and distort workload planning if conflated.",
          "75,070 subdivided units represent 70% of 110,000.",
          "The registration deadline is 28 February 2027."
        ],
        "answer": 0,
        "explain": "Distinguish registration from certification and explain why conflating different stages/units risks false reassurance and poor workload planning."
      },
      {
        "type": "blank",
        "question": "[P2] Kowloon accounts for ____ registered units (reported 65%), supporting targeted outreach, but enforcement ignoring risk and rehousing could disrupt vulnerable households.",
        "answers": [
          "49,100",
          "49100"
        ],
        "model": "49,100",
        "explain": "Use Kowloon's 49,100 concentration for outreach/workload planning while noting enforcement must weigh safety risks, violations and public-housing supply."
      },
      {
        "type": "choice",
        "question": "[Implication] What is the main implication if both problems are not addressed?",
        "options": [
          "Residents may receive false reassurance from registration counts, while uncoordinated enforcement could either displace vulnerable households without rehousing or leave urgent hazards unresolved.",
          "All 75,070 units will be certified automatically before February 2027.",
          "Rehousing capacity will double without coordination."
        ],
        "answer": 0,
        "explain": "Link P1 to false reassurance/workload distortion and P2 to displacement vs unresolved safety hazards."
      }
    ],
    "options": [
      {
        "type": "choice",
        "question": "[Criteria] Which criteria best compare the three options?",
        "options": [
          "Effectiveness in managing safety and transition, cost/unconfirmed resource needs, stakeholder impact and operational feasibility.",
          "Speed of blanket eviction regardless of rehousing.",
          "Dividing 53 approvals by 83 units."
        ],
        "answer": 0,
        "explain": "Compare all three options by effectiveness, cost, stakeholder impact and feasibility while respecting evidence limits."
      },
      {
        "type": "choice",
        "question": "[Trade-off] Why do Option 1 and Option 2 fall short?",
        "options": [
          "O1 reduces misunderstanding but cannot resolve serious hazards or coordinate household support; O2 offers uniformity but may misdirect inspectors to lower-risk cases and overwhelm unverified rehousing capacity.",
          "O1 requires new legislation; O2 is already fully costed.",
          "O2 targets high-risk cases only."
        ],
        "answer": 0,
        "explain": "Show O1's operational limit and O2's misdirection/rehousing-capacity risk."
      },
      {
        "type": "choice",
        "question": "[Choice + objection] How should Option 3 answer owners' unequal-treatment objection and tenants' displacement fear inline?",
        "options": [
          "Publish risk criteria, record reasons and provide a review route (while acting on urgent hazards), and coordinate assisted registration and support referrals without promising unverified rehousing.",
          "Inspect every unit on the exact same day regardless of risk.",
          "Guarantee immediate public-housing rehousing to every registered tenant."
        ],
        "answer": 0,
        "explain": "Answer both objections with transparent risk criteria/review and honest support coordination."
      },
      {
        "type": "blank",
        "question": "[Budget check] Because no option budgets or staffing allocations are supplied in the Data File, additional inspection or support capacity requires a ____ delivery plan and separate approval.",
        "answers": [
          "costed"
        ],
        "model": "costed",
        "explain": "Never invent budgets for SCMP drills; state explicitly that workload costing and separate approval are required."
      }
    ],
    "recommend": [
      {
        "type": "choice",
        "question": "[Who / When / Where] Which delivery arrangement is most concrete?",
        "options": [
          "Housing Bureau leads with inspection, district and housing-support teams; before 28 February 2027, verify separate unit/application records, conduct lawful outreach and confirm inspection capacity.",
          "Begin immediate blanket clearance in all districts before checking capacity.",
          "Merge registration and certification into one list."
        ],
        "answer": 0,
        "explain": "Name the lead bureau, partner teams, pre-deadline actions and separate record verification."
      },
      {
        "type": "choice",
        "question": "[Resources / Support] How do the recommended measures map to P1 and P2 within resource limits?",
        "options": [
          "Distinct unit/application records and clear status explanations tackle P1; risk-based inspection criteria, review routes and coordinated support referrals (costed before approval) tackle P2.",
          "Promise unverified rehousing places to all Kowloon households.",
          "Hire extra inspectors immediately without costing workloads."
        ],
        "answer": 0,
        "explain": "Map record separation to P1 and risk-based support coordination to P2 without unverified promises."
      },
      {
        "type": "blank",
        "question": "[KPIs / Review] Propose a ____-month operational review after registration, tracking registration completeness, certification processing time, unresolved urgent hazards and support referrals (separate from completed rehousing).",
        "answers": [
          "6",
          "six"
        ],
        "model": "6",
        "explain": "Set the 6-month post-registration review and keep referrals separate from completed rehousing."
      },
      {
        "type": "choice",
        "question": "[Approval] Which closing line properly frames the study recommendation?",
        "options": [
          "Members are invited to endorse Option 3 for further preparation, subject to a costed delivery plan, baseline data collection and separate approval for any extra resources or policy change.",
          "Approve immediate blanket clearance with a $500 million budget.",
          "Set numerical rehousing targets before collecting baseline data."
        ],
        "answer": 0,
        "explain": "Keep the closing conditional on costed plans, baseline evidence and separate approvals."
      }
    ]
  },
  "prepaid-cooling-off-2026-11-18": {
    "sort": [
      {
        "type": "choice",
        "question": "[Role / Audience / Task] What is your role, audience and task?",
        "options": [
          "AO in the Commerce Bureau preparing an internal discussion paper for the Interdepartmental Administrative Review Committee on the design and delivery of proposed prepaid-contract protection.",
          "Customs officer prosecuting beauty salons under enacted cooling-off law.",
          "Fitness chain manager setting membership prices."
        ],
        "answer": 0,
        "explain": "Lock in Role (AO, Commerce Bureau), Audience and Task; remember the bill is still proposed, not enacted."
      },
      {
        "type": "blank",
        "question": "[P1 / P2] The Data File reports 2,929 beauty complaints in 2024 involving HK$____ million, with nearly half linked to Physical Fitness (denominator unspecified).",
        "answers": [
          "93"
        ],
        "model": "93",
        "explain": "Note the 2,929 cases / HK$93M figure alongside threshold choices (HK$3,000–HK$15,000+) for P1, and 7-day cooling-off / 14-day refund / anti-splitting for P2."
      },
      {
        "type": "choice",
        "question": "[Options] Which summary of the three exercise options is accurate?",
        "options": [
          "O1: voluntary disclosure/complaints info only; O2: uniform broad coverage with a single low threshold across both sectors; O3: appraise thresholds with contract data and prepare standard cancellation, refund and anti-splitting procedures conditional on legislation.",
          "O1: immediate statutory cooling-off; O2: voluntary disclosure; O3: abolish all thresholds.",
          "All three options can be enforced by Customs without legislation."
        ],
        "answer": 0,
        "explain": "Distinguish voluntary disclosure (O1), uniform broad coverage (O2) and evidence-led statutory preparation (O3)."
      },
      {
        "type": "blank",
        "question": "[Objections / Constraints] Consultation ended on 31 August 2026 and the Secretary aimed to submit an amendment bill in the first half of ____; no additional funding or staffing is approved in this exercise.",
        "answers": [
          "2027"
        ],
        "model": "2027",
        "explain": "H1 2027 is a stated bill-submission target, not enactment or commencement; also note small traders' objection to paperwork and refund cash-flow pressure."
      },
      {
        "type": "choice",
        "question": "[Delivery] Which evidence limit must be respected when sorting?",
        "options": [
          "Complaint counts are not prevalence rates or proven losses, and the file does not specify whether 'nearly half' linked to Physical Fitness refers to cases or money.",
          "Nearly half of HK$93 million was definitely proven lost to Physical Fitness.",
          "The 7-day cooling-off and 14-day refund rules are already legally in force."
        ],
        "answer": 0,
        "explain": "Do not assign 'nearly half' to cases or money, and do not treat proposed statutory periods as enacted law."
      }
    ],
    "problems": [
      {
        "type": "choice",
        "question": "[P1] Which statement frames Problem 1 using Evidence → Interpretation?",
        "options": [
          "While 2,929 beauty complaints (HK$93M) signal concern, threshold choices (HK$3,000–HK$15,000+) lack contract-value distributions, so officers cannot quantify who is excluded or whether sector-specific rules are proportionate.",
          "Nearly half of all contracts in Hong Kong are with Physical Fitness.",
          "The consultation ended on 31 August 2026."
        ],
        "answer": 0,
        "explain": "Highlight the protection–burden trade-off and the missing contract-value denominator."
      },
      {
        "type": "blank",
        "question": "[P2] A proposed 7-day cooling-off period has limited value if consumers cannot obtain refunds within the proposed ____ days, or if contract splitting and unclear fees cause disputes.",
        "answers": [
          "14",
          "fourteen"
        ],
        "model": "14",
        "explain": "Pair the 7-day cooling-off / 14-day refund gap with contract-splitting and fee-dispute implementation risks."
      },
      {
        "type": "choice",
        "question": "[Implication] What is the main implication if both problems are not addressed?",
        "options": [
          "Poorly evidenced thresholds could leave consumers exposed or burden small transactions unnecessarily, while weak refund and anti-splitting procedures would undermine any future statutory right in practice.",
          "Voluntary disclosure alone will compel all traders to issue 14-day refunds.",
          "Contract splitting will disappear automatically."
        ],
        "answer": 0,
        "explain": "Connect P1 to miscalibrated coverage and P2 to ineffective redress and enforcement."
      }
    ],
    "options": [
      {
        "type": "choice",
        "question": "[Criteria] Which criteria best compare the three options?",
        "options": [
          "Consumer protection effectiveness, compliance/administrative cost, stakeholder impact (traders and consumers) and legal/operational feasibility.",
          "Whether Physical Fitness is excluded from all rules.",
          "Number of voluntary leaflets printed."
        ],
        "answer": 0,
        "explain": "Apply common criteria that weigh consumer protection against trader compliance burden and legislative reality."
      },
      {
        "type": "choice",
        "question": "[Trade-off] Why do Option 1 and Option 2 fall short?",
        "options": [
          "O1 cannot deliver statutory cancellation rights or compel refunds where traders do not cooperate; O2 offers a simple common rule without evidence on how many low-value contracts it covers or its sector compliance burden.",
          "O1 requires Customs enforcement; O2 is purely voluntary.",
          "O2 already includes a full compliance-cost estimate."
        ],
        "answer": 0,
        "explain": "Show O1's non-binding gap and O2's unevidenced compliance burden."
      },
      {
        "type": "choice",
        "question": "[Choice + objection] How should Option 3 address small traders' objection to paperwork and refund cash-flow pressure inline?",
        "options": [
          "Consult on a short standard cancellation notice and basic refund log, test processing with willing businesses, and distinguish proposed fee caps (2% one-off card vs 5% instalments).",
          "Waive all refund deadlines for small traders.",
          "Require every trader to submit daily audited cash-flow statements."
        ],
        "answer": 0,
        "explain": "Reduce friction with a short standard notice, basic refund log and clear 2%/5% fee-cap distinctions without pretending costs vanish."
      },
      {
        "type": "blank",
        "question": "[Budget check] Because no option budgets or staffing allocations are supplied, enforcement preparation requires ____ staffing and system proposals, with statutory rollout conditional on legislative approval.",
        "answers": [
          "costed"
        ],
        "model": "costed",
        "explain": "Keep resource commitments conditional on costed plans and statutory powers conditional on legislation."
      }
    ],
    "recommend": [
      {
        "type": "choice",
        "question": "[Who / When / Where] Which delivery arrangement is most concrete?",
        "options": [
          "Commerce Bureau leads with Customs and consumer-service teams; before targeted H1 2027 bill submission, collect anonymised contract-value/payment-method data, appraise thresholds and consult on a standard cancellation notice.",
          "Start Customs statutory enforcement immediately before the bill is submitted.",
          "Treat a voluntary procedure test as a legal entitlement."
        ],
        "answer": 0,
        "explain": "Name the lead bureau, partners, pre-bill data/consultation steps and legislative conditionality."
      },
      {
        "type": "choice",
        "question": "[Resources / Support] How do the recommended measures map to P1 and P2?",
        "options": [
          "Comparable contract-value/payment-method data appraisal tackles P1 threshold calibration; standard notice, basic refund log, 2%/5% fee-cap clarity and costed enforcement prep tackle P2.",
          "Set a HK$3,000 threshold immediately without sector data.",
          "Rely solely on voluntary complaints leaflets."
        ],
        "answer": 0,
        "explain": "Map data-led threshold appraisal to P1 and refund/anti-splitting preparation to P2."
      },
      {
        "type": "blank",
        "question": "[KPIs / Review] Propose a ____-month review after eventual commencement (conditional on enactment), tracking cancellation requests, timely refunds, disputed fees, suspected splitting and trader compliance costs.",
        "answers": [
          "6",
          "six"
        ],
        "model": "6",
        "explain": "Make the 6-month review explicitly conditional on enactment and commencement."
      },
      {
        "type": "choice",
        "question": "[Approval] Which closing line properly frames the study recommendation?",
        "options": [
          "Members are invited to endorse Option 3 preparation (threshold data collection, standard-notice consultation and costed enforcement planning), subject to baseline evidence and separate legislative approval.",
          "Enact the 7-day cooling-off law by committee resolution today.",
          "Set numerical complaint-reduction targets before collecting contract data."
        ],
        "answer": 0,
        "explain": "Keep delivery conditional on costed plans, baseline data and separate legislative authority."
      }
    ]
  },
  "hospital-fee-waivers-2026-11-18": {
    "sort": [
      {
        "type": "choice",
        "question": "[Role / Audience / Task] What is your role, audience and task?",
        "options": [
          "AO in the Health Bureau preparing an internal discussion paper for the Interdepartmental Administrative Review Committee on fee-waiver access and monitoring of hospital service use.",
          "Hospital Chief Executive announcing a reversal of A&E fees.",
          "Pharmaceutical supplier setting drug formulary prices."
        ],
        "answer": 0,
        "explain": "Lock in Role (AO, Health Bureau), Audience and Task first."
      },
      {
        "type": "blank",
        "question": "[P1 / P2] Full waivers rose from 14,000 to about ____ in the first eight months after the 1 January 2026 reform, while eligible subsidised/free groups expanded from 300,000 to 1.4 million.",
        "answers": [
          "280,000",
          "280000"
        ],
        "model": "280,000",
        "explain": "Note the waiver expansion (14k→280k) vs eligible groups (300k→1.4M) for P1, and the ~20% lower first-half non-emergency attendances / HK$400 A&E charge for P2."
      },
      {
        "type": "choice",
        "question": "[Options] Which summary of the three exercise options is accurate?",
        "options": [
          "O1: use non-emergency attendance counts as principal measure; O2: seek broad reversal of higher charges (fiscal/capacity uncosted); O3: assist waiver eligibility checks/applications and evaluate alternative-care access and delayed treatment alongside attendance and costs.",
          "O1: expand waiver assistance; O2: attendance-only monitoring; O3: reverse all A&E fees.",
          "All three options include a costed hospital staffing plan."
        ],
        "answer": 0,
        "explain": "Keep the three options distinct and note that O2's fiscal and capacity impacts are uncosted."
      },
      {
        "type": "blank",
        "question": "[Objections / Constraints] Hospitals may object that extra screening and follow-up divert staff from ____ care; no additional funding or staffing is approved in this exercise.",
        "answers": [
          "clinical"
        ],
        "model": "clinical",
        "explain": "Record the hospital clinical-workload objection and the requirement for costed plans before committing resources."
      },
      {
        "type": "choice",
        "question": "[Delivery] Which evidence limit must be respected when sorting?",
        "options": [
          "The 8-month waiver window and first-half (6-month) attendance window differ; eligibility is not take-up; and falling attendance does not distinguish appropriate diversion from unmet need.",
          "Dividing 280,000 by 1.4 million proves an exact 20% waiver take-up rate.",
          "The 90% five-year subsidy target is already an achieved outcome."
        ],
        "answer": 0,
        "explain": "Respect mismatched time windows, non-interchangeable denominators and the ambiguity of falling attendance."
      }
    ],
    "problems": [
      {
        "type": "choice",
        "question": "[P1] Which statement frames Problem 1 using Evidence → Interpretation?",
        "options": [
          "Full waivers rose to ~280,000 and eligible groups to 1.4 million, but those categories are not interchangeable for calculating take-up, and the HK$400 less-urgent A&E charge may create access concerns if eligibility is unclear.",
          "Twenty-fold growth proves all 1.4 million eligible people received waivers.",
          "Seventeen drugs were added to the formulary in 2026."
        ],
        "answer": 0,
        "explain": "Show that expanded eligibility does not establish accessible support without application and decision data."
      },
      {
        "type": "blank",
        "question": "[P2] Non-emergency attendances were about ____% lower in the first half of 2026, an ambiguous signal that does not distinguish appropriate diversion from delayed care.",
        "answers": [
          "20"
        ],
        "model": "20",
        "explain": "Explain why a 20% attendance drop (or a lower subsidy % without total spending base) cannot prove success on its own."
      },
      {
        "type": "choice",
        "question": "[Implication] What is the main implication if both problems persist?",
        "options": [
          "Eligible households may face barriers or unclear waiver access, while relying on attendance counts alone risks rewarding reduced access or unmet clinical need.",
          "All non-emergency patients will automatically find primary care.",
          "Public hospital expenditure will fall regardless of total volume."
        ],
        "answer": 0,
        "explain": "Connect P1 to access gaps for eligible patients and P2 to misinterpreting attendance drops as policy success."
      }
    ],
    "options": [
      {
        "type": "choice",
        "question": "[Criteria] Which criteria best compare the three options?",
        "options": [
          "Access protection and evaluation validity, fiscal/capacity cost (uncosted), hospital workload impact and operational feasibility.",
          "Maximising the drop in non-emergency A&E counts alone.",
          "Assuming the example leukaemia medicine price applies to all drugs."
        ],
        "answer": 0,
        "explain": "Assess options on access, valid evaluation, uncosted fiscal/capacity risks and clinical staff impact."
      },
      {
        "type": "choice",
        "question": "[Trade-off] Why do Option 1 and Option 2 fall short?",
        "options": [
          "O1 has low data burden but cannot separate appropriate diversion from unmet need or fix waiver access; O2 may lower immediate financial barriers but benefits people able to pay and has uncosted fiscal/capacity effects.",
          "O1 reverses all A&E fees; O2 adds clinical follow-up.",
          "O2 is guaranteed to save public money."
        ],
        "answer": 0,
        "explain": "Avoid asserting either a guaranteed saving or a predicted surge for O2; note its uncosted nature and O1's evaluation blindness."
      },
      {
        "type": "choice",
        "question": "[Choice + objection] How should Option 3 address hospitals' concern about diverting staff from clinical care inline?",
        "options": [
          "Use existing application records where suitable, add only necessary follow-up, seek costed capacity before expansion, and keep assisted non-digital channels.",
          "Require doctors to process all fee-waiver paperwork during A&E triage.",
          "Skip follow-up on delayed treatment altogether."
        ],
        "answer": 0,
        "explain": "Minimise clinical diversion by reusing existing records, scoping follow-up and costing extra capacity before expanding."
      },
      {
        "type": "blank",
        "question": "[Budget check] Because no option budgets or staffing allocations are supplied, any extra outreach or research work requires a ____ evaluation plan and separate approval before launch.",
        "answers": [
          "costed"
        ],
        "model": "costed",
        "explain": "Confirm staff availability and obtain a costed evaluation plan and approval before committing extra resources."
      }
    ],
    "recommend": [
      {
        "type": "choice",
        "question": "[Who / When / Where] Which delivery arrangement is most concrete?",
        "options": [
          "Health Bureau coordinates hospital waiver teams and primary-care partners in a proposed 6-month administrative pilot: map application steps, clarify notices and confirm staff availability.",
          "Reverse the HK$400 A&E charge across all hospitals immediately.",
          "Evaluate reform using only raw attendance counts."
        ],
        "answer": 0,
        "explain": "Name the Health Bureau, hospital waiver teams, primary-care partners and 6-month pilot structure."
      },
      {
        "type": "choice",
        "question": "[Resources / Support] How do the recommended measures map to P1 and P2?",
        "options": [
          "Assisted eligibility checks, clearer notices and tracking unresolved cases (without inventing new eligibility) tackle P1; balanced evaluation of alternative-care access and delayed treatment alongside attendance/spending tackles P2.",
          "Create new statutory waiver categories by administrative notice.",
          "Present the example leukaemia drug price as proof all care is affordable."
        ],
        "answer": 0,
        "explain": "Map assisted checks/notices to P1 and balanced care-access/delayed-treatment indicators to P2."
      },
      {
        "type": "blank",
        "question": "[KPIs / Review] Review after ____ months, tracking application/decision times, assisted eligible applicants, incomplete-application reasons, alternative-care access and delayed treatment alongside attendances and spending.",
        "answers": [
          "6",
          "six"
        ],
        "model": "6",
        "explain": "Set the 6-month pilot review and disclose limits to causal inference."
      },
      {
        "type": "choice",
        "question": "[Approval] Which closing line properly frames the study recommendation?",
        "options": [
          "Members are invited to endorse Option 3 for a six-month pilot, subject to a costed evaluation plan, baseline data collection and separate approval for any extra resources or policy change.",
          "Approve universal fee reversal immediately.",
          "Set numerical attendance-reduction targets before collecting baseline data."
        ],
        "answer": 0,
        "explain": "Keep expansion conditional on baseline evidence, costed plans and separate approvals."
      }
    ]
  },
  "university-residence-rule-2026-11-18": {
    "sort": [
      {
        "type": "choice",
        "question": "[Role / Audience / Task] What is your role, audience and task?",
        "options": [
          "AO in the Education Bureau preparing an internal discussion paper for the Interdepartmental Administrative Review Committee on consistent administration of the residence requirement for subsidised university fees.",
          "University admissions officer inventing new legal tests for interrupted residence.",
          "Litigant representing 87 talent-visa families in court."
        ],
        "answer": 0,
        "explain": "Lock in Role (AO, Education Bureau), Audience and Task; focus on consistent administration, not re-litigating policy."
      },
      {
        "type": "blank",
        "question": "[P1 / P2] From ____, dependants must have resided in Hong Kong for at least 2 years to qualify for subsidised university fees (local fee HK$47,000 vs non-local fee about 3 times as much), with a one-year transition in 2027–28.",
        "answers": [
          "2028"
        ],
        "model": "2028",
        "explain": "Keep the timeline straight: policy announced July 2025, 2027–28 transition, 2028 full effect, and HK$47,000 vs ~3x fee stakes."
      },
      {
        "type": "choice",
        "question": "[Options] Which summary of the three exercise options is accurate?",
        "options": [
          "O1: institution-by-institution guidance via existing channels; O2: seek a general exemption for talent-visa dependants (requires separate policy decision/funding appraisal); O3: common authorised guidance, assisted case enquiries and quality assurance without changing the rule.",
          "O1: general exemption; O2: common guidance; O3: abolish the 2-year rule.",
          "All three options include a residence-evidence checklist and workload budget."
        ],
        "answer": 0,
        "explain": "Distinguish decentralised advice (O1), policy reversal (O2) and coordinated administration (O3)."
      },
      {
        "type": "blank",
        "question": "[Objections / Constraints] Justice Coleman dismissed the judicial review by ____ mainland talent-visa families; no additional funding, staffing or affected-student total is supplied in this exercise.",
        "answers": [
          "87"
        ],
        "model": "87",
        "explain": "Note that 87 families are litigants (not all affected households), and record objections (families: guidance doesn't remove financial impact; institutions: extra case handling)."
      },
      {
        "type": "choice",
        "question": "[Delivery] Which evidence limit must be respected when sorting?",
        "options": [
          "The file supplies no residence-evidence checklist, appeal process, affected-student total or university workload estimate, and officers must not invent legal tests for interrupted residence.",
          "The court ruling proves every future administrative decision is automatically lawful.",
          "The 87 litigant families represent a random survey of all talent-visa students."
        ],
        "answer": 0,
        "explain": "Avoid inventing legal tests or treating the 87 litigants as a representative population count."
      }
    ],
    "problems": [
      {
        "type": "choice",
        "question": "[P1] Which statement frames Problem 1 using Evidence → Interpretation?",
        "options": [
          "The two-year rule sets a broad condition, but the file specifies no individual evidence checklist, creating a risk of inconsistent institutional explanations, family uncertainty and duplicate case handling.",
          "Justice Coleman dismissed the challenge with costs.",
          "The non-local fee is about three times HK$47,000."
        ],
        "answer": 0,
        "explain": "Show that a clear headline rule still requires consistent case administration and authorised evidence guidance."
      },
      {
        "type": "blank",
        "question": "[P2] With local annual fees at HK$____ and non-local fees about three times as much, unclear understanding of the 2027–28 transition could disrupt family education budgeting.",
        "answers": [
          "47,000",
          "47000"
        ],
        "model": "47,000",
        "explain": "Use the HK$47,000 vs ~3x fee gap to explain why timely, clear transition guidance matters for family planning."
      },
      {
        "type": "choice",
        "question": "[Implication] What is the main implication if both problems persist?",
        "options": [
          "Families may face conflicting assurances or late decisions affecting major fee commitments, while universities risk duplicated enquiries and inconsistent administration.",
          "Universities will automatically grant exemptions to all applicants.",
          "The 2028 effective date will be cancelled automatically."
        ],
        "answer": 0,
        "explain": "Connect P1 to inconsistent decisions/rework and P2 to disrupted family education and budgeting choices."
      }
    ],
    "options": [
      {
        "type": "choice",
        "question": "[Criteria] Which criteria best compare the three options?",
        "options": [
          "Administrative consistency, cost/unconfirmed resource needs, stakeholder impact (families and universities) and legal/policy feasibility.",
          "Whether the 2028 rule is overturned without executive authority.",
          "Number of separate institutional websites."
        ],
        "answer": 0,
        "explain": "Weigh consistency, uncosted resources, stakeholder impact and respect for policy/legal authority."
      },
      {
        "type": "choice",
        "question": "[Trade-off] Why do Option 1 and Option 2 fall short?",
        "options": [
          "O1 risks inconsistent advice and duplicate handling across institutions (with unknown enquiry volume); O2 changes the policy rather than implementing it, with no affected-student total or subsidy estimate supplied.",
          "O1 requires a general exemption; O2 uses existing institutional channels.",
          "O2 is required by the court ruling."
        ],
        "answer": 0,
        "explain": "Note O1's inconsistency risk and O2's uncosted policy-change nature."
      },
      {
        "type": "choice",
        "question": "[Choice + objection] How should Option 3 address families' financial-impact objection and institutions' case-handling concern inline?",
        "options": [
          "Acknowledge that guidance cannot remove fee impact, explain transition clearly, provide an administrative error-correction route (not described as a statutory appeal) and obtain legal advice on ambiguous cases while sharing common examples.",
          "Improvise informal residence exemptions at each university counter.",
          "Describe internal enquiry review as an existing statutory appeal right."
        ],
        "answer": 0,
        "explain": "Be candid about limits, avoid misdescribing review channels as statutory appeals, and reduce institutional rework via common legally checked examples."
      },
      {
        "type": "blank",
        "question": "[Budget check] Because no affected-student total or university workload estimate is supplied, staffing and translation needs must be confirmed through a ____ plan before extra resources are allocated.",
        "answers": [
          "costed"
        ],
        "model": "costed",
        "explain": "Record actual caseloads and confirm staffing/translation needs via a costed plan."
      }
    ],
    "recommend": [
      {
        "type": "choice",
        "question": "[Who / When / Where] Which delivery arrangement is most concrete?",
        "options": [
          "Education Bureau leads with university admissions and fee teams; before the 2027–28 transition, confirm authorised interpretations, publish legally checked common examples and test enquiry handling.",
          "Let each university invent its own interrupted-residence test.",
          "Delay guidance until after 2028."
        ],
        "answer": 0,
        "explain": "Name the Education Bureau, university admissions/fee teams and pre-2027–28 preparation milestones."
      },
      {
        "type": "choice",
        "question": "[Resources / Support] How do the recommended measures map to P1 and P2?",
        "options": [
          "Common authorised guidance, legally checked examples and escalation of unclear questions to authorised officers tackle P1; clear transition timelines distinguishing enquiry date, residence period and academic year tackle P2.",
          "Grant a blanket fee exemption to all 87 litigant families.",
          "Collect unlimited personal documents without data safeguards."
        ],
        "answer": 0,
        "explain": "Map common guidance/escalation to P1 and clear transition communication to P2, using only necessary evidence and protecting data."
      },
      {
        "type": "blank",
        "question": "[KPIs / Review] Propose a ____-month review after common guidance launches (timed before 2028), tracking decision times, repeated document requests, corrected decisions, unresolved enquiries and cross-institution consistency.",
        "answers": [
          "6",
          "six"
        ],
        "model": "6",
        "explain": "Set the 6-month post-launch review and assess communication clarity separately from policy agreement."
      },
      {
        "type": "choice",
        "question": "[Approval] Which closing line properly frames the study recommendation?",
        "options": [
          "Members are invited to endorse Option 3 preparation, subject to a costed staffing/translation plan, baseline caseload data and separate approval for any wider policy change.",
          "Approve a general fee exemption without a subsidy estimate.",
          "Set numerical approval-rate targets before collecting caseload data."
        ],
        "answer": 0,
        "explain": "Keep resource allocation and any policy change conditional on baseline evidence, costed plans and separate approval."
      }
    ]
  },
  "cssa-work-incentive-2026-11-18": {
    "sort": [
      {
        "type": "choice",
        "question": "[Role / Audience / Task] What is your role, audience and task?",
        "options": [
          "AO in the Labour and Welfare Bureau preparing an internal discussion paper for the Interdepartmental Administrative Review Committee on access to and evaluation of the three-year work incentive pilot.",
          "Legislator proposing a statutory two-month grace period.",
          "Caseworker approving HK$45,000 lump-sum payments on day one."
        ],
        "answer": 0,
        "explain": "Lock in Role (AO, Labour and Welfare Bureau), Audience and Task first."
      },
      {
        "type": "blank",
        "question": "[P1 / P2] Starting 1 October 2026, participants must leave CSSA and within 12 months obtain two consecutive Working Family Allowance approvals covering at least ____ months to qualify across Year 1 ($10k), Year 2 ($15k) and Year 3 ($20k).",
        "answers": [
          "10",
          "ten"
        ],
        "model": "10",
        "explain": "Note the 12-month / 2-consecutive / 10-month WFA sequence (max HK$45,000 over 3 years) for P1, and WFA hours thresholds (36h single-parent vs 144–192h general) for P2."
      },
      {
        "type": "choice",
        "question": "[Options] Which summary of the three exercise options is accurate?",
        "options": [
          "O1: explain payment sequence and eligibility without extra coordination; O2: seek immediate grace period and universal childcare offer (authority/capacity/cost unconfirmed); O3: coordinate CSSA-to-WFA case info and childcare referrals within existing rules, appraising grace-period change separately.",
          "O1: universal childcare offer; O2: payment info only; O3: abolish WFA hours thresholds.",
          "All three options include a confirmed childcare-capacity budget."
        ],
        "answer": 0,
        "explain": "Keep the three options distinct and avoid treating legislators' suggestions as adopted entitlements."
      },
      {
        "type": "blank",
        "question": "[Objections / Constraints] Legislators' 1–2-month ____ period and childcare support are proposals, not adopted entitlements; no additional funding or staffing is approved in this exercise.",
        "answers": [
          "grace"
        ],
        "model": "grace",
        "explain": "Separate adopted pilot rules from legislators' proposals, and note objections (households: referral ≠ guaranteed childcare/work; caseworkers: added workload)."
      },
      {
        "type": "choice",
        "question": "[Delivery] Which evidence limit must be respected when sorting?",
        "options": [
          "CSSA cases (May 2026: 194,367 cases) and WFA households (Feb 2026: ~47,000) have different units and dates, so neither is an eligible-transition count, and HK$45,000 is a conditional three-year maximum.",
          "All 194,367 CSSA cases are eligible for an immediate HK$45,000 lump sum.",
          "The file provides confirmed childcare-capacity and employment-effect forecasts."
        ],
        "answer": 0,
        "explain": "Do not treat CSSA/WFA totals as eligible-transition denominators or HK$45,000 as an immediate lump sum."
      }
    ],
    "problems": [
      {
        "type": "choice",
        "question": "[P1] Which statement frames Problem 1 using Evidence → Interpretation?",
        "options": [
          "Households must leave CSSA and secure two consecutive WFA approvals covering at least 10 months within 12 months, creating sequencing risks if work fluctuates or applications are incomplete, while presenting HK$45,000 as immediate could distort household budgeting.",
          "All 47,000 WFA households previously received CSSA.",
          "The pilot lasts three years from 1 October 2026."
        ],
        "answer": 0,
        "explain": "Highlight sequencing/continuity risks and the danger of misunderstanding the conditional HK$45,000 three-year maximum."
      },
      {
        "type": "blank",
        "question": "[P2] Single-parent households face a lower basic WFA threshold of ____ hours per month (vs 144–192 hours for general households), but a threshold alone does not ensure suitable jobs or childcare.",
        "answers": [
          "36"
        ],
        "model": "36",
        "explain": "Pair the 36h vs 144–192h threshold with practical work/childcare barriers and missing follow-up data."
      },
      {
        "type": "choice",
        "question": "[Implication] What is the main implication if both problems persist?",
        "options": [
          "Unclear sequencing or unrealistic payment expectations can weaken trust and cause interrupted eligibility, while without follow-up data officers cannot tell if the pilot improves sustained work or merely records scheme movement.",
          "Childcare capacity will expand automatically to meet all single-parent needs.",
          "All households will meet the 10-month requirement without support."
        ],
        "answer": 0,
        "explain": "Connect P1 to interrupted eligibility/trust and P2 to unaddressed practical barriers and weak evaluation."
      }
    ],
    "options": [
      {
        "type": "choice",
        "question": "[Criteria] Which criteria best compare the three options?",
        "options": [
          "Access and sustained-work support, unconfirmed cost/capacity, stakeholder impact (households and caseworkers) and legal/rule feasibility.",
          "Promising the fastest HK$45,000 lump sum.",
          "Using May 2026 CSSA cases as the transition denominator."
        ],
        "answer": 0,
        "explain": "Weigh support effectiveness against unconfirmed costs/childcare capacity and statutory rule boundaries."
      },
      {
        "type": "choice",
        "question": "[Trade-off] Why do Option 1 and Option 2 fall short?",
        "options": [
          "O1 clarifies the payment sequence but cannot resolve fragmented applications or care barriers; O2 treats legislators' suggestions as decisions without confirmed childcare capacity, costed grace-period design or separate authority.",
          "O1 changes statutory eligibility; O2 only prints leaflets.",
          "O2 is already fully costed and authorised."
        ],
        "answer": 0,
        "explain": "Show O1's coordination gap and O2's risk of promising unconfirmed/unauthorised benefits."
      },
      {
        "type": "choice",
        "question": "[Choice + objection] How should Option 3 answer households' referral-limit objection and caseworkers' workload concern inline?",
        "options": [
          "Explain service availability honestly without certifying eligibility early, record unmet childcare requests, coordinate willing providers with consent, and cost additional casework before seeking resources.",
          "Create a grace entitlement by informal caseworker assurance.",
          "Promise guaranteed childcare places to every referred household."
        ],
        "answer": 0,
        "explain": "Be candid about referral limits, prohibit informal grace entitlements and cost added casework before resourcing."
      },
      {
        "type": "blank",
        "question": "[Budget check] Because no option budgets or staffing allocations are supplied, additional casework must be ____ before seeking resources, and any rule change requires separate legal and financial assessment.",
        "answers": [
          "costed"
        ],
        "model": "costed",
        "explain": "Keep casework resources and any grace-period rule change conditional on costing and separate approval."
      }
    ],
    "recommend": [
      {
        "type": "choice",
        "question": "[Who / When / Where] Which delivery arrangement is most concrete?",
        "options": [
          "Labour and Welfare Bureau leads social-assistance and WFA administration teams in a proposed 6-month coordination pilot during the announced scheme period: map stages, issue a plain-language timeline and confirm staff roles.",
          "Grant an immediate 2-month grace period across all CSSA cases on 1 October 2026.",
          "Leave households to navigate CSSA-to-WFA transitions with no case tracking."
        ],
        "answer": 0,
        "explain": "Name the lead bureau, CSSA/WFA teams, 6-month coordination pilot and stage-mapping steps."
      },
      {
        "type": "choice",
        "question": "[Resources / Support] How do the recommended measures map to P1 and P2?",
        "options": [
          "Plain-language payment timeline and assisted CSSA-to-WFA case tracking tackle P1; consent-based referrals to employment/care services (distinguishing offered appointments from services received) and recording unmet requests tackle P2.",
          "Pay HK$45,000 upfront to avoid application delays.",
          "Skip consent and data safeguards to speed up referrals."
        ],
        "answer": 0,
        "explain": "Map timeline/case tracking to P1 and tracked referrals/unmet-need evidence to P2."
      },
      {
        "type": "blank",
        "question": "[KPIs / Review] Evaluate delivery cost and household experience at ____ months using an eligible-transition denominator once established (not all CSSA cases or WFA households), and require longer follow-up before attributing sustained work.",
        "answers": [
          "6",
          "six"
        ],
        "model": "6",
        "explain": "Set the 6-month review, fix the denominator rule and avoid premature causal attribution."
      },
      {
        "type": "choice",
        "question": "[Approval] Which closing line properly frames the study recommendation?",
        "options": [
          "Members are invited to endorse Option 3 preparation for a six-month coordination pilot, subject to a costed casework plan, baseline data collection and separate approval for any eligibility change.",
          "Adopt the grace period and universal childcare offer without costing.",
          "Set numerical employment targets before establishing the eligible-transition baseline."
        ],
        "answer": 0,
        "explain": "End with a conditional endorsement request respecting costed plans, baseline denominators and separate authority."
      }
    ]
  },
  "private-healthcare-fee-transparency-2026-11-18": {
    "sort": [
      {
        "type": "choice",
        "question": "[Role / Audience / Task] Who are you writing to, and what is your task?",
        "options": [
          "Interdepartmental Administrative Review Committee — prepare an internal discussion paper on preparation for proposed private-healthcare fee transparency requirements.",
          "Private Hospital Federation — negotiate a statutory price cap on surgical procedures.",
          "Hospital Authority Board — propose replacing private clinics with public day-procedure centres."
        ],
        "answer": 0,
        "explain": "Lock in Role (Administrative Officer, Health Bureau), Audience (Interdepartmental Administrative Review Committee) and Task (preparation for proposed fee transparency requirements) first."
      },
      {
        "type": "blank",
        "question": "[P1 / P2] Under the proposed phased start, 14 private hospitals start earliest August 2027, day procedure centres in November 2027, and clinics in ____ 2028.",
        "answers": [
          "mid-2028",
          "mid",
          "2028"
        ],
        "model": "mid-2028",
        "explain": "Keep the three proposed stages distinct (14 hospitals Aug 2027; day procedure centres Nov 2027; clinics mid-2028) and note these are proposals, not enacted dates."
      },
      {
        "type": "choice",
        "question": "[Options] Which summary of the three options in Document C is accurate?",
        "options": [
          "O1: publish guidance only without testing workflows; O2: uniform accelerated rollout for all providers; O3: phased readiness and user testing before any approved start.",
          "O1: fund HK$100,000 audit grants for every clinic; O2: delay all rules until 2030; O3: waive bilingual fee schedules.",
          "All three options mandate immediate statutory enforcement before end-2026."
        ],
        "answer": 0,
        "explain": "Separate O1 (guidance only), O2 (uniform accelerated start) and O3 (phased readiness and user testing) accurately during the sort."
      },
      {
        "type": "blank",
        "question": "[Objections / Constraints] A written explanation is proposed where a final bill is ____% above the estimate, but this is not a price cap or automatic refund right.",
        "answers": [
          "20"
        ],
        "model": "20",
        "explain": "Note the 20% overrun-explanation trigger, the <=12-hour booking exception, and the HK$100,000 single-doctor audit estimate alongside smaller providers' cost objections."
      },
      {
        "type": "choice",
        "question": "[Delivery] Which policy-status limit in Document B must you preserve when sorting?",
        "options": [
          "The regulations were proposed for end-2026 with a code later, so neither the timetable nor the obligations are already enacted.",
          "The HK$100,000 audit figure is an approved government subsidy tariff for all 14 hospitals.",
          "Written overrun explanations entitle patients to automatic fee refunds."
        ],
        "answer": 0,
        "explain": "Distinguish legislative proposals from enacted law, and treat HK$100,000 as one doctor's estimate rather than a sector-wide tariff."
      }
    ],
    "problems": [
      {
        "type": "choice",
        "question": "[P1] Which statement best frames Problem 1 from the Data File?",
        "options": [
          "Meaningful estimates require coordinated hospital and doctor information, yet fee ranges and additional doctor fees could remain difficult for patients to interpret.",
          "The 14 private hospitals all charge identical fixed fees for standard-bed procedures.",
          "Written overrun explanations guarantee that final bills will never exceed estimates."
        ],
        "answer": 0,
        "explain": "Connect combined hospital-and-doctor estimates and bilingual schedules to the risk that ranges and additional doctor fees remain hard for patients to interpret."
      },
      {
        "type": "blank",
        "question": "[P2] Union Hospital doctor Lee Kai-yiu estimated annual accountant-audit costs could reach HK$____, while CUHK Medical Centre and Virtus considered requirements feasible.",
        "answers": [
          "100,000",
          "100000"
        ],
        "model": "100,000",
        "explain": "Contrast the HK$100,000 estimate with other providers' feasibility views to show differing compliance capacity across hospitals, day procedure centres and clinics."
      },
      {
        "type": "choice",
        "question": "[Implication] What is the clearest administrative implication if preparation is poorly coordinated?",
        "options": [
          "Smaller or less-ready providers could face disproportionate burdens while inconsistent information weakens patients' ability to compare care.",
          "Patients will be legally barred from booking within 12 hours of admission.",
          "Day procedure centres will automatically convert into private hospitals."
        ],
        "answer": 0,
        "explain": "Link uneven provider readiness and unclear combined estimates to compliance burden on providers and inconsistent comparison information for patients."
      }
    ],
    "options": [
      {
        "type": "choice",
        "question": "[Criteria] Which criteria best drive the comparison of options in this paper?",
        "options": [
          "Administrative effectiveness (clarity and usability of estimates), compliance feasibility across provider types, stakeholder impact and public resource management.",
          "Speed of imposing automatic price caps on private doctors.",
          "Number of press briefings held before end-2026."
        ],
        "answer": 0,
        "explain": "Focus on effectiveness, compliance feasibility, stakeholder impact and public resource management."
      },
      {
        "type": "choice",
        "question": "[Trade-off] Why do Option 1 and Option 2 fall short?",
        "options": [
          "O1 (guidance only) cannot test whether hospital and doctor data can be combined or understood; O2 (uniform accelerated rollout) imposes untested reporting across providers with different systems and no capacity survey.",
          "O1 requires new legislation by mid-2026; O2 eliminates all annual reporting.",
          "Both O1 and O2 include a six-month voluntary readiness test."
        ],
        "answer": 0,
        "explain": "State each rejected option's appeal and its decisive weakness without inventing unstated costs."
      },
      {
        "type": "choice",
        "question": "[Choice + objection] How should you answer smaller providers' objection inline under Option 3?",
        "options": [
          "Consult on proportionate reporting formats within any approved requirements, obtain several cost estimates and reuse suitable existing records while testing bilingual clarity with users.",
          "Exempt all clinics from keeping any billing or procedure records.",
          "Dismiss the concern because CUHK Medical Centre and Virtus found requirements feasible."
        ],
        "answer": 0,
        "explain": "Address smaller providers' audit and record-burden concerns through proportionate formats, multiple cost estimates and reusing existing records."
      },
      {
        "type": "blank",
        "question": "[Budget check] No additional funding or staffing is approved in this exercise; officers must obtain ____ delivery plans before committing resources.",
        "answers": [
          "costed"
        ],
        "model": "costed",
        "explain": "Document C states that no additional funding or staffing has been approved and costed delivery plans are required before committing resources."
      }
    ],
    "recommend": [
      {
        "type": "choice",
        "question": "[Who / When / Where] Which delivery arrangement matches the model recommendation?",
        "options": [
          "Health Bureau leads with provider representatives, patient groups and regulatory teams; run a six-month readiness test with willing providers across a mix of provider types before any approved start.",
          "Clinics lead enforcement against hospitals starting August 2026.",
          "Launch mandatory statutory audits immediately without consulting providers."
        ],
        "answer": 0,
        "explain": "Name the Health Bureau lead, partner groups, mix of provider types (not just the 14 hospitals) and the six-month voluntary readiness test."
      },
      {
        "type": "choice",
        "question": "[Resources / Support] How should preparation be staged within the evidence limits?",
        "options": [
          "Map data fields, test combined hospital-and-doctor estimates in both languages, check exact legal wording for final guidance and obtain costed staffing and audit-readiness plans before any statutory commencement.",
          "Guarantee fixed final prices and automatic refunds in the readiness test.",
          "Present voluntary readiness tests as statutory enforcement."
        ],
        "answer": 0,
        "explain": "Keep voluntary testing distinct from statutory enforcement, verify legal wording and require costed plans before committing resources."
      },
      {
        "type": "blank",
        "question": "[KPIs / Review] Monitor estimate completeness, user comprehension, reporting errors, preparation time and provider compliance costs, and review after ____ months of operation.",
        "answers": [
          "six",
          "6"
        ],
        "model": "six",
        "explain": "Collect baselines first, track operational and compliance indicators separately from post-commencement overrun-explanation timeliness and disputes, and review after six months."
      },
      {
        "type": "choice",
        "question": "[Approval] Which closing line states clearly what the committee is asked to endorse?",
        "options": [
          "Recommend Option 3 in principle, subject to a costed delivery plan, baseline collection before setting numerical targets, and separate approval for any wider policy change.",
          "Approve immediate statutory fines without further review.",
          "Set numerical targets now using the HK$100,000 estimate as a universal tariff."
        ],
        "answer": 0,
        "explain": "Make endorsement conditional on a costed plan, baseline collection and separate authority for any wider policy or legal change."
      }
    ]
  },
  "foreign-domestic-helper-pay-2026-11-18": {
    "sort": [
      {
        "type": "choice",
        "question": "[Role / Audience / Task] What is your role, audience and task?",
        "options": [
          "AO in the Labour Bureau writing to the Interdepartmental Administrative Review Committee on administration of the new domestic-helper wage floor and evidence for future reviews.",
          "Union representative writing to employers to demand an immediate HK$6,670 wage.",
          "Immigration officer writing a visa-fee policy for tourists."
        ],
        "answer": 0,
        "explain": "Confirm Role (AO, Labour Bureau), Audience (Interdepartmental Administrative Review Committee) and Task at the start."
      },
      {
        "type": "blank",
        "question": "[P1 / P2] For contracts on or after 3 October 2026, the reported monthly minimum wage rose 2.35% from HK$5,100 to HK$____, while the food allowance stayed at HK$1,236.",
        "answers": [
          "5,220",
          "5220"
        ],
        "model": "5,220",
        "explain": "Keep adopted figures (HK$5,220 wage from 3 Oct 2026; HK$1,236 food allowance unchanged since 2023) separate from union demands (HK$6,670 / HK$2,770)."
      },
      {
        "type": "choice",
        "question": "[Options] Which summary of the three options in Document C is accurate?",
        "options": [
          "O1: announcement only; O2: adopt a stakeholder package (freeze or union levels + relief) immediately before evidence appraisal; O3: clear contract guidance plus a transparent review-evidence framework.",
          "O1: cut the food allowance to HK$1,000; O2: abolish contracts; O3: enact a tax deduction immediately.",
          "All three options suspend the HK$5,220 floor during research."
        ],
        "answer": 0,
        "explain": "Distinguish O1 (announcement only), O2 (premature stakeholder package) and O3 (contract guidance + review evidence)."
      },
      {
        "type": "blank",
        "question": "[Objections / Constraints] An employer survey of 6,000 employers suggested up to ____% might stop hiring after a rise, but this measures stated intentions rather than actual hiring exits.",
        "answers": [
          "70"
        ],
        "model": "70",
        "explain": "Note the 70% survey figure's limit (stated intentions, unverified representativeness, not a forecast) alongside worker/employer objections."
      },
      {
        "type": "choice",
        "question": "[Delivery] Which evidence gap in Document B must be flagged when planning future reviews?",
        "options": [
          "No household-affordability or worker-living-cost series is provided in the file, and stakeholder proposals (freeze, tax deduction, job-hopping action) are not adopted policies.",
          "The HK$5,220 wage floor applies retroactively to all contracts signed in 2023.",
          "The food allowance was raised to HK$2,770 in October 2026."
        ],
        "answer": 0,
        "explain": "Identify missing living-cost and affordability series and separate adopted policy from stakeholder proposals."
      }
    ],
    "problems": [
      {
        "type": "choice",
        "question": "[P1] Which statement frames Problem 1 cleanly using the Data File?",
        "options": [
          "Contract-date communication must clarify that HK$5,220 applies to contracts on or after 3 October 2026 and HK$1,236 remains the food allowance, avoiding confusion with HK$6,670/HK$2,770 demands or a freeze.",
          "The previous wage change from HK$4,990 to HK$5,100 was 2.2%.",
          "Employers requested tax deductions and action against alleged job-hopping."
        ],
        "answer": 0,
        "explain": "Show why unclear communication around the 3 October cutoff and competing figures could trigger contract disputes."
      },
      {
        "type": "blank",
        "question": "[P2] HKFADWU sought a HK$6,670 wage, HK$____ food allowance and transparent review indicators, while employers sought a freeze and relief.",
        "answers": [
          "2,770",
          "2770"
        ],
        "model": "2,770",
        "explain": "Pair conflicting stakeholder claims with the lack of comparable household-affordability, worker-living-cost and actual contract-outcome data."
      },
      {
        "type": "choice",
        "question": "[Implication] What is the main implication if intentions surveys and unverified claims drive future reviews?",
        "options": [
          "Treating stated hiring intentions (up to 70%) as actual exits or endorsing one side without comparable data would distort reviews and undermine confidence in their fairness.",
          "All 6,000 surveyed employers will immediately terminate existing contracts.",
          "Enquiries about the 3 October 2026 contract date will stop on their own."
        ],
        "answer": 0,
        "explain": "Connect missing comparable evidence to distorted policy reviews, contract disputes and eroded stakeholder trust."
      }
    ],
    "options": [
      {
        "type": "choice",
        "question": "[Criteria] Which criteria best evaluate the three options?",
        "options": [
          "Clarity of contract administration, evidentiary robustness for future reviews, balanced stakeholder impact and feasibility within approved authority.",
          "How fast a tax deduction can be enacted without Treasury appraisal.",
          "Whether the option adopts HKFADWU's exact HK$6,670 figure."
        ],
        "answer": 0,
        "explain": "Use administrative clarity, evidence quality, stakeholder balance and authority/feasibility as common criteria."
      },
      {
        "type": "choice",
        "question": "[Trade-off] Why do Option 1 and Option 2 fall short?",
        "options": [
          "O1 communicates figures quickly but leaves review-evidence gaps unresolved; O2 responds to one stakeholder group without an evidenced basis or fiscal appraisal for proposals like tax deductions.",
          "O1 costs too much in research grants; O2 takes ten years to publish the 3 October date.",
          "Both O1 and O2 create a transparent living-cost series."
        ],
        "answer": 0,
        "explain": "Show that O1 leaves future reviews weak while O2 jumps to unappraised stakeholder demands."
      },
      {
        "type": "choice",
        "question": "[Choice + objection] How should you address both workers' fear of delayed relief and employers' affordability concerns under Option 3?",
        "options": [
          "Publish the review process, explain how comparable evidence will be assessed and report actual contract patterns alongside views, without suspending the adopted floor or pre-judging the next wage level.",
          "Suspend the HK$5,220 floor until the six-month research project finishes.",
          "Promise employers a tax deduction before any fiscal appraisal."
        ],
        "answer": 0,
        "explain": "Answer both sides' objections through transparency, actual contract tracking and keeping the adopted floor intact."
      },
      {
        "type": "blank",
        "question": "[Budget check] No additional funding or staffing is approved in this exercise; the proposed six-month evidence project is subject to staff and research ____ approval.",
        "answers": [
          "funding"
        ],
        "model": "funding",
        "explain": "State clearly that the six-month evidence project requires costed plans and separate staff and research funding approval."
      }
    ],
    "recommend": [
      {
        "type": "choice",
        "question": "[Who / When / Where] Which delivery setup is most concrete?",
        "options": [
          "Labour Bureau leads contract-information and research teams: issue bilingual worked examples for the 3 October contract date and propose a six-month evidence project consulting workers and employers.",
          "Ask the employer alliance to run official contract-date helplines alone.",
          "Wait until the next wage cycle without issuing worked examples."
        ],
        "answer": 0,
        "explain": "Name the Labour Bureau and its contract-information and research teams, bilingual worked examples and the six-month consultation/evidence project."
      },
      {
        "type": "choice",
        "question": "[Resources / Support] How should contract data and survey evidence be handled in delivery?",
        "options": [
          "Distinguish new contracts from renewals and employers from workers, assess survey response bias, and establish living-cost and household-resource evidence through an approved research plan.",
          "Treat the 6,000-employer survey as an exact city-wide employment forecast.",
          "Combine wage and food allowance into one unseparated figure in examples."
        ],
        "answer": 0,
        "explain": "Separate wage from food allowance in examples, distinguish new contracts from renewals and address survey bias."
      },
      {
        "type": "blank",
        "question": "[KPIs / Review] Track enquiry resolution, misunderstandings about adopted versus requested amounts, actual new-contract patterns and affordability concerns, and review after ____ months.",
        "answers": [
          "six",
          "6"
        ],
        "model": "six",
        "explain": "Review findings after six months and state remaining uncertainties before recommending any future adjustment."
      },
      {
        "type": "choice",
        "question": "[Approval] Which closing line properly frames the decision for Members?",
        "options": [
          "Recommend Option 3 subject to a costed plan and approvals, setting numerical targets only after baseline collection and seeking separate authority for any wider policy change.",
          "Approve HK$6,670 immediately without an evidence plan.",
          "Adopt the employer freeze and tax deduction without Treasury input."
        ],
        "answer": 0,
        "explain": "Tie endorsement to a costed plan, baseline-first target setting and separate approval for any statutory or fiscal change."
      }
    ]
  },
  "tobacco-plain-pack-transition-2026-11-18": {
    "sort": [
      {
        "type": "choice",
        "question": "[Role / Audience / Task] What is your role, audience and task?",
        "options": [
          "AO in the Health Bureau writing to the Interdepartmental Administrative Review Committee on implementation readiness for plain packaging and duty-paid labels.",
          "Customs officer writing to tobacco manufacturers to redesign graphic warnings.",
          "Hospital clinician writing a smoking-cessation prescription guide."
        ],
        "answer": 0,
        "explain": "Lock in Role (AO, Health Bureau), Audience (Interdepartmental Administrative Review Committee) and Task (implementation readiness)."
      },
      {
        "type": "blank",
        "question": "[P1 / P2] Subsidiary legislation sets a 1 March 2027 start, a reported nine-month transition, full enforcement on 1 December 2027 and a maximum fine of HK$____.",
        "answers": [
          "50,000",
          "50000"
        ],
        "model": "50,000",
        "explain": "Keep 2027 transition/enforcement dates separate from the 2018 85% graphic-warning rules, and note the HK$50,000 maximum fine."
      },
      {
        "type": "choice",
        "question": "[Options] Which summary of the three options in Document C is accurate?",
        "options": [
          "O1: information campaign only; O2: front-load uniform intensive checks without readiness assessment or cost plan; O3: readiness support, tested label checks and separate compliance/health evaluation.",
          "O1: delay the March 2027 start by two years; O2: abolish duty-paid labels; O3: rely solely on Australian cessation figures.",
          "All three options fund new retail compensation grants."
        ],
        "answer": 0,
        "explain": "Accurately separate O1 (campaign only), O2 (front-loaded checks) and O3 (readiness support + balanced evaluation)."
      },
      {
        "type": "blank",
        "question": "[Objections / Constraints] A 2023 CUHK study found ____% of smokers regarded plain packs as less attractive, which measures attitudes rather than quitting behaviour.",
        "answers": [
          "79.8"
        ],
        "model": "79.8",
        "explain": "Flag evidence limits during sorting: 79.8% measures perceived attractiveness, Australian 20.2%→26.6% quit attempts are external, and HK's 9.1%→8.5% prevalence fall predates 2027."
      },
      {
        "type": "choice",
        "question": "[Delivery] Which operational detail from Document A adds verification complexity alongside plain packs?",
        "options": [
          "Physical and digital anti-counterfeit duty-paid labels, alongside brown packs, specified font, no logos and no tar/nicotine labels.",
          "Replacing the 12 rotating graphic warnings with text-only labels.",
          "Allowing branded logos during the first five years after December 2027."
        ],
        "answer": 0,
        "explain": "Note both pack-design rules and physical-plus-digital duty-paid label verification."
      }
    ],
    "problems": [
      {
        "type": "choice",
        "question": "[P1] Which statement frames Problem 1 using the Data File?",
        "options": [
          "Traders and frontline officers need consistent transition information covering the March 2027 start, nine-month transition, December full enforcement and physical/digital duty-paid label checks.",
          "Graphic warnings have covered at least 85% of packs since 2018.",
          "The maximum fine for non-compliance is HK$50,000."
        ],
        "answer": 0,
        "explain": "Connect overlapping transition dates and dual physical/digital label checks to the risk of inconsistent enforcement or stock disputes."
      },
      {
        "type": "blank",
        "question": "[P2] Hong Kong smoking prevalence fell from 9.1% in 2023 to ____% in 2025 (below the 7.8% target not reached), which predates the 2027 rollout.",
        "answers": [
          "8.5"
        ],
        "model": "8.5",
        "explain": "Show why crediting pre-2027 prevalence falls (9.1%→8.5%), attractiveness attitudes (79.8%) or Australian quit attempts (20.2%→26.6%) to future plain packs creates a false baseline."
      },
      {
        "type": "choice",
        "question": "[Implication] What is the implication if these two problems are not addressed?",
        "options": [
          "Unclear guidance causes inconsistent checks and avoidable stock disputes, while flawed baselines weaken later decisions on enforcement and cessation support.",
          "Retailers will automatically stop selling all tobacco products on 1 March 2027.",
          "Smoking prevalence will immediately reach 7.8% without evaluation."
        ],
        "answer": 0,
        "explain": "Link Problem 1 to frontline inconsistency/disputes and Problem 2 to false baselines and weak policy evaluation."
      }
    ],
    "options": [
      {
        "type": "choice",
        "question": "[Criteria] Which criteria best compare the three options?",
        "options": [
          "Operational readiness/verification reliability, evaluation rigour, trader compliance burden and cost/resource feasibility.",
          "Whether the option guarantees reaching 7.8% prevalence in 2027.",
          "Number of inspection fines issued per month."
        ],
        "answer": 0,
        "explain": "Evaluate options on readiness, evaluation rigour, stakeholder impact and resource feasibility."
      },
      {
        "type": "choice",
        "question": "[Trade-off] Why do Option 1 and Option 2 fall short?",
        "options": [
          "O1 raises awareness but cannot test label verification or measure outcomes; O2 commits scarce inspection capacity without a readiness assessment, risk profile or cost plan.",
          "O1 costs more than O2; O2 eliminates all physical duty-paid labels.",
          "Both O1 and O2 invent new statutory exemptions for old stock."
        ],
        "answer": 0,
        "explain": "Highlight O1's lack of verification/evaluation testing and O2's uncosted, untargeted inspection load."
      },
      {
        "type": "choice",
        "question": "[Choice + objection] How should you answer traders' objections about stock changes and dual label verification under Option 3?",
        "options": [
          "Provide authoritative bilingual examples and an enquiry route, test physical and digital checks with willing participants and log unresolved questions without creating exemptions.",
          "Waive digital duty-paid label checks for small retailers.",
          "Extend the nine-month transition indefinitely."
        ],
        "answer": 0,
        "explain": "Address trader uncertainty through checked examples, enquiry routes and voluntary verification testing without weakening approved requirements."
      },
      {
        "type": "blank",
        "question": "[Budget check] No staffing plan or inspection-cost estimate is supplied; seek ____ capacity only after testing verification workloads.",
        "answers": [
          "costed"
        ],
        "model": "costed",
        "explain": "Treat the HK$50,000 fine as a statutory maximum (not revenue or quota) and require costed capacity plans after workload testing."
      }
    ],
    "recommend": [
      {
        "type": "choice",
        "question": "[Who / When / Where] Which delivery arrangement is most concrete?",
        "options": [
          "Health Bureau coordinates enforcement and duty-label teams; confirm legal dates and bilingual examples before March 2027, and run a readiness exercise before December 2027 full enforcement.",
          "Leave label verification testing until after December 2027.",
          "Ask Australian researchers to conduct Hong Kong retail inspections."
        ],
        "answer": 0,
        "explain": "Name the Health Bureau and enforcement/duty-label teams, the pre-March 2027 preparation and the pre-December 2027 readiness exercise."
      },
      {
        "type": "choice",
        "question": "[Resources / Support] How should evaluation separate operational compliance from health outcomes?",
        "options": [
          "Track trader understanding, verification errors, enquiries and confirmed defects separately from attractiveness, quit attempts and sustained cessation, while recording other tobacco-control changes.",
          "Use the 79.8% attractiveness figure as proof of local cessation.",
          "Treat suspected packaging defects as confirmed offences without process checks."
        ],
        "answer": 0,
        "explain": "Keep operational indicators distinct from health outcomes and specify exact definitions (attractiveness vs quit attempt vs sustained cessation)."
      },
      {
        "type": "blank",
        "question": "[KPIs / Review] Propose a ____-month operational review after full enforcement, with longer follow-up for cessation and prevalence using comparable definitions.",
        "answers": [
          "six",
          "6"
        ],
        "model": "six",
        "explain": "Propose a six-month operational review post-full enforcement and longer-term health follow-up with disclosed attribution limits."
      },
      {
        "type": "choice",
        "question": "[Approval] Which closing line accurately frames the recommendation for Members?",
        "options": [
          "Endorse Option 3 in principle, subject to a costed plan, baseline collection before setting numerical targets, and separate approval for any wider policy change.",
          "Approve immediate intensive fines before March 2027.",
          "Set a 7.8% prevalence target for December 2027 based on the readiness exercise."
        ],
        "answer": 0,
        "explain": "Keep targets conditional on baselines and approvals conditional on costed plans."
      }
    ]
  },
  "fanling-eia-procedure-2026-11-18": {
    "sort": [
      {
        "type": "choice",
        "question": "[Role / Audience / Task] What is your role, audience and task?",
        "options": [
          "AO in the Development Bureau writing to the Interdepartmental Administrative Review Committee on procedural assurance following the reported environmental assessment appeal.",
          "Judge in the Court of Appeal writing a legal ruling on golf-course management.",
          "CEDD contractor bidding to build 12,000 flats without environmental review."
        ],
        "answer": 0,
        "explain": "Lock in Role (AO, Development Bureau), Audience (Interdepartmental Administrative Review Committee) and Task (procedural assurance)."
      },
      {
        "type": "blank",
        "question": "[P1 / P2] The housing proposal covers ____ hectares for 12,000 public homes (original target 2029), within 32 hectares resumed in September 2023 of the 172-hectare course.",
        "answers": [
          "9.5"
        ],
        "model": "9.5",
        "explain": "Keep the four land scopes distinct: 9.5 ha (housing footprint), 32 ha (resumed Sep 2023), 140 ha (club-managed) and 172 ha (whole course)."
      },
      {
        "type": "choice",
        "question": "[Options] Which summary of the three options in Document C is accurate?",
        "options": [
          "O1: publicity and quoting the 2029 target without an assurance review; O2: accelerate using the changed EIA threshold; O3: evidence and consultation assurance gate before a fresh decision.",
          "O1: cancel all public housing; O2: resume all 172 hectares; O3: bypass EPD approval.",
          "All three options guarantee homes will be completed by 2029."
        ],
        "answer": 0,
        "explain": "Separate O1 (target reassurance), O2 (threshold shortcut) and O3 (assurance gate) accurately."
      },
      {
        "type": "blank",
        "question": "[Objections / Constraints] The Court rejected the argument that the June 2023 EIA threshold change from 20 hectares / 100,000 people to ____ hectares made litigation academic.",
        "answers": [
          "50"
        ],
        "model": "50",
        "explain": "Note the 50-hectare threshold ruling (not authority to bypass assessment) and housing applicants' objection over potential supply delays."
      },
      {
        "type": "choice",
        "question": "[Delivery] Which separation of roles must be preserved in Document B and the model?",
        "options": [
          "Development Bureau coordinates CEDD and specialists while respecting the separate decision-making roles of project proponent and regulator (EPD).",
          "Development Bureau directs EPD to grant unconditional approval within six months.",
          "Possible fresh consultation is treated as already completed."
        ],
        "answer": 0,
        "explain": "Preserve the proponent–regulator separation and recognise that neither fresh consultation nor renewed approval is complete."
      }
    ],
    "problems": [
      {
        "type": "choice",
        "question": "[P1] Which statement frames Problem 1 using the Data File?",
        "options": [
          "Supplementary ecological and hydrological material was not re-consulted on, showing the lack of a reliable control point when new material alters the basis of consultation.",
          "The golf club manages 140 hectares of the 172-hectare course.",
          "The original housing target was 2029."
        ],
        "answer": 0,
        "explain": "Tie the reported failure to re-consult on supplementary ecological/hydrological material to the need for a consultation control point."
      },
      {
        "type": "blank",
        "question": "[P2] Conditional approval was also undermined by uncertain conditions requiring major ____ changes and inadequate heritage and old/valuable tree assessment.",
        "answers": [
          "layout"
        ],
        "model": "layout",
        "explain": "Pair major layout-change uncertainties with inadequate heritage/tree assessment to show the scheme was not sufficiently settled for reliable 2029 promises."
      },
      {
        "type": "choice",
        "question": "[Implication] What is the clearest implication if these procedural and scope gaps persist?",
        "options": [
          "Decisions remain exposed to legal challenge and repeating the unassured 2029 target could mislead stakeholders and distort housing planning.",
          "The Court of Appeal will automatically approve the 12,000 homes.",
          "All 172 hectares will be rezoned without consultation."
        ],
        "answer": 0,
        "explain": "Connect unaddressed deficiencies to legal vulnerability, eroded confidence and distorted housing-pipeline planning."
      }
    ],
    "options": [
      {
        "type": "choice",
        "question": "[Criteria] Which criteria best compare the three options?",
        "options": [
          "Procedural defensibility/legal robustness, scheme certainty, stakeholder transparency and resource/programme realism.",
          "Whether the option retains the 2029 date in press releases.",
          "Total hectares managed by the golf club."
        ],
        "answer": 0,
        "explain": "Assess options on legal/procedural defensibility, scheme certainty, transparency and programme realism."
      },
      {
        "type": "choice",
        "question": "[Trade-off] Why do Option 1 and Option 2 fall short?",
        "options": [
          "O1 leaves procedural deficiencies unexamined and treats an unassured target as fixed; O2 relies on a threshold-change argument the Court rejected as making litigation academic.",
          "O1 requires hiring heritage specialists; O2 takes longer than O3.",
          "Both O1 and O2 resolve all ecological and tree-assessment gaps."
        ],
        "answer": 0,
        "explain": "Explain why publicity (O1) cannot cure legal defects and why the threshold argument (O2) fails against the Court's ruling."
      },
      {
        "type": "choice",
        "question": "[Choice + objection] How should you answer housing applicants' objection inline under Option 3?",
        "options": [
          "Explain the assurance work needed, publish verified milestones with explicit dependencies and consider alternative housing pipeline planning separately, without promising guaranteed approval.",
          "Skip heritage and tree assessments to protect the 2029 target.",
          "Promise applicants that renewed consultation guarantees approval."
        ],
        "answer": 0,
        "explain": "Address applicants' delay concerns with milestone transparency and separate pipeline planning, without prejudging regulatory approval."
      },
      {
        "type": "blank",
        "question": "[Budget check] No revised programme, assessment cost or predicted approval outcome is supplied; seek ____ and staff approval before commissioning additional specialist work.",
        "answers": [
          "funding"
        ],
        "model": "funding",
        "explain": "Always flag missing costed estimates and require funding and staff approval before committing resources."
      }
    ],
    "recommend": [
      {
        "type": "choice",
        "question": "[Who / When / Where] Which delivery arrangement is most accurate?",
        "options": [
          "Development Bureau coordinates CEDD project officers, environmental assessment teams and heritage/tree specialists to compile a deficiency register and obtain consultation advice before any fresh decision on the 9.5-hectare proposal.",
          "EPD writes the project layout on behalf of CEDD.",
          "Proceed directly to construction on all 32 resumed hectares."
        ],
        "answer": 0,
        "explain": "Name Development Bureau, CEDD, environmental and heritage/tree specialists, the deficiency register and respect for regulator independence."
      },
      {
        "type": "choice",
        "question": "[Resources / Support] How should the assurance register manage evidence and consultation?",
        "options": [
          "Distinguish completed evidence collection from accepted evidence and a final regulatory decision, and if consultation is required, explain material revisions clearly and record how responses affect the submission.",
          "Treat evidence collection as equivalent to final EPD approval.",
          "Publish fixed completion dates without noting regulatory dependencies."
        ],
        "answer": 0,
        "explain": "Separate evidence collection, regulator acceptance and final decision, and attach explicit dependencies to published milestones."
      },
      {
        "type": "blank",
        "question": "[KPIs / Review] Propose a ____-month assurance review (not a statutory consultation deadline), tracking resolved evidence gaps, assessed layout changes, consultation steps and remaining risks.",
        "answers": [
          "six",
          "6"
        ],
        "model": "six",
        "explain": "Track resolved gaps, layout changes, consultation steps and programme risks at a six-month assurance review."
      },
      {
        "type": "choice",
        "question": "[Approval] Which closing line best frames the committee's decision?",
        "options": [
          "Endorse Option 3 in principle, subject to costed specialist work, funding/staff approval, baseline risk disclosure and separate authority for any wider policy change.",
          "Confirm 2029 completion for all 12,000 flats.",
          "Direct the Court of Appeal to reverse its ruling."
        ],
        "answer": 0,
        "explain": "Keep endorsement conditional on costed plans, disclosed evidence gaps and separate authority."
      }
    ]
  },
  "advance-directive-record-linkage-2026-11-18": {
    "sort": [
      {
        "type": "choice",
        "question": "[Role / Audience / Task] What is your role, audience and task?",
        "options": [
          "AO in the Health Bureau writing to the Interdepartmental Administrative Review Committee on administrative linkage between directive records and authorised care workflows.",
          "eHealth software vendor pitching a new electronic-signing contract.",
          "Hospital clinician advising a family on whether to sign a DNACPR form."
        ],
        "answer": 0,
        "explain": "Lock in Role (AO, Health Bureau), Audience (Interdepartmental Administrative Review Committee) and Task (workflow linkage, not clinical/legal validity advice)."
      },
      {
        "type": "blank",
        "question": "[P1 / P2] The Ordinance took effect on 31 July 2026, allowing doctors to upload AMD images to ____, while DNACPR forms remain paper-based (yellow envelope and statutory form).",
        "answers": [
          "eHealth",
          "ehealth"
        ],
        "model": "eHealth",
        "explain": "Separate AMD image upload on eHealth, planned electronic signing (no timetable) and paper DNACPR forms."
      },
      {
        "type": "choice",
        "question": "[Options] Which summary of the three options in Document C is accurate?",
        "options": [
          "O1: upload information only; O2: assume immediate full digitisation despite absent authority/timetable; O3: authorised workflow assurance mapping paper and electronic pathways.",
          "O1: abolish paper DNACPR forms on 31 July; O2: launch electronic signing next week; O3: merge AMD and DNACPR counts.",
          "All three options implement OHKF's emergency-service proposals immediately."
        ],
        "answer": 0,
        "explain": "Distinguish O1 (information only), O2 (premature full digitisation) and O3 (authorised workflow assurance)."
      },
      {
        "type": "blank",
        "question": "[Objections / Constraints] More than ____ DNACPR forms have been converted, which is a conversion count rather than proof that all records are converted.",
        "answers": [
          "4,800",
          "4800"
        ],
        "model": "4,800",
        "explain": "Note evidence limits: >4,800 is a conversion count only; AMD (325→2,070) and DNACPR (325→5,084) are distinct records and cannot be added without checking overlap."
      },
      {
        "type": "choice",
        "question": "[Delivery] How should OHKF proposals in Document A be classified during sorting?",
        "options": [
          "Non-government proposals for emergency-service integration and family communication, not adopted government commitments.",
          "Statutory requirements enacted under the 31 July 2026 Ordinance.",
          "Proof that >90% of the general population rejects CPR."
        ],
        "answer": 0,
        "explain": "Separate non-government OHKF suggestions from enacted statutory arrangements, and do not treat >90% no-CPR among HA AMD records as a population preference."
      }
    ],
    "problems": [
      {
        "type": "choice",
        "question": "[P1] Which statement frames Problem 1 cleanly?",
        "options": [
          "Mixed record formats (eHealth AMD image uploads vs paper DNACPR yellow envelopes/forms) create uncertainty for staff and families about which record to look for, where it is held and whom to contact.",
          "The Ordinance was passed more than 20 months before 31 July 2026.",
          "Common-law context for advance directives has existed since 2010."
        ],
        "answer": 0,
        "explain": "Link the hybrid paper-and-electronic arrangement to retrieval confusion and referral delays."
      },
      {
        "type": "blank",
        "question": "[P2] Reported Hospital Authority AMD counts rose from 325 (2013) to ____ (2025), while the supplied DNACPR comparison rose from 325 to 5,084.",
        "answers": [
          "2,070",
          "2070"
        ],
        "model": "2,070",
        "explain": "Use rising AMD (325→2,070) and DNACPR (325→5,084) record counts, >4,800 conversions and two-yearly training to justify checking retrieval and reconciliation consistency."
      },
      {
        "type": "choice",
        "question": "[Implication] What is the operational implication if mixed formats and rising volumes go unchecked?",
        "options": [
          "Staff may spend time checking multiple sources or referring enquiries between teams, take longer to resolve discrepancies and lack visibility on where workflows break down.",
          "Doctors will stop uploading AMD images to eHealth.",
          "All paper DNACPR forms will automatically convert to electronic signing."
        ],
        "answer": 0,
        "explain": "Show how unclear pathways and untested reconciliation slow retrieval and obscure process bottlenecks."
      }
    ],
    "options": [
      {
        "type": "choice",
        "question": "[Criteria] Which criteria best compare the three options?",
        "options": [
          "Reliability of record retrieval within approved processes, operational feasibility, staff/family clarity and resource/authority readiness.",
          "Speed of eliminating all paper forms without statutory authority.",
          "Total number of non-government proposals adopted."
        ],
        "answer": 0,
        "explain": "Focus on retrieval reliability, feasibility within current authority, clarity and resource requirements."
      },
      {
        "type": "choice",
        "question": "[Trade-off] Why do Option 1 and Option 2 fall short?",
        "options": [
          "O1 clarifies record types but leaves conversion and retrieval procedures untested; O2 depends on replacing paper DNACPR arrangements and electronic signing for which no timetable or authority is supplied.",
          "O1 requires new legislation; O2 is already fully implemented on eHealth.",
          "Both O1 and O2 test retrieval with non-identifying examples."
        ],
        "answer": 0,
        "explain": "Contrast O1's untested workflows with O2's unscheduled, unauthorised digitisation assumptions."
      },
      {
        "type": "choice",
        "question": "[Choice + objection] How should you address staff duplicate-work fears and family misconceptions under Option 3?",
        "options": [
          "Use short, role-specific guidance recording only what is needed to spot recurring problems, and give families clear guidance that an uploaded AMD image does not replace a paper DNACPR form, plus an enquiry contact.",
          "Tell families that an eHealth AMD image replaces every paper form.",
          "Require staff to transcribe every paper form into a new duplicate register."
        ],
        "answer": 0,
        "explain": "Answer both duplicate-work and family-misconception objections with concise role-specific guidance and clear enquiry routes."
      },
      {
        "type": "blank",
        "question": "[Budget check] Implementation of the six-month workflow assurance exercise is subject to a ____ plan and approval of staff time and system support.",
        "answers": [
          "costed"
        ],
        "model": "costed",
        "explain": "Confirm staff time and system support in a costed plan before launch; no uncosted expansion is authorised."
      }
    ],
    "recommend": [
      {
        "type": "choice",
        "question": "[Who / When / Where] Which delivery arrangement matches the model?",
        "options": [
          "Health Bureau leads a six-month workflow assurance exercise with Hospital Authority records, training and eHealth administration teams delivering pathway mapping and testing.",
          "Emergency services unilaterally replace Hospital Authority paper forms.",
          "Skip pathway mapping and move directly to electronic signing."
        ],
        "answer": 0,
        "explain": "Name Health Bureau as lead and HA records, training and eHealth administration teams as delivery partners."
      },
      {
        "type": "choice",
        "question": "[Resources / Support] How should the assurance exercise test workflows safely?",
        "options": [
          "Map where each record is held and who has authorised access, then use non-identifying examples with authorised staff to test recognition, retrieval and discrepancy escalation.",
          "Use live patient treatment decisions as test cases.",
          "Create new statutory form-validity requirements during the pilot."
        ],
        "answer": 0,
        "explain": "Keep testing strictly administrative (non-identifying examples, authorised access only) without making clinical or validity decisions."
      },
      {
        "type": "blank",
        "question": "[KPIs / Review] Establish a baseline at launch, run ____ checks on recurring issues, and assess correct retrieval, unresolved discrepancies and delivery costs at the six-month review.",
        "answers": [
          "monthly"
        ],
        "model": "monthly",
        "explain": "Combine a launch baseline, monthly discrepancy checks and a six-month review before appraising any wider integration."
      },
      {
        "type": "choice",
        "question": "[Approval] Which closing line accurately states what Members are asked to endorse?",
        "options": [
          "Endorse the six-month workflow assurance exercise in principle, subject to approval of the costed implementation plan and maintaining access controls.",
          "Approve immediate replacement of all paper DNACPR forms.",
          "Mandate emergency-service integration before the six-month review."
        ],
        "answer": 0,
        "explain": "Ask for in-principle endorsement of the six-month exercise, conditional on the costed plan and access-control compliance."
      }
    ]
  },
  "smartview-surveillance-2026-11-17": {
    "sort": [
      {
        "type": "choice",
        "question": "[Role / Audience / Task] Who are you writing to, and what is your task?",
        "options": [
          "Public Surveillance Oversight Committee — as AO in the Security Bureau, evaluate retention/authorisation options and recommend an enforceable governance framework for SmartView.",
          "Police Band Committee — organise the 18 January 2027 Gala Concert at Jade Cultural Centre.",
          "Private CCTV vendors — negotiate camera hardware warranties."
        ],
        "answer": 0,
        "explain": "Lock in Role (AO, Security Bureau), Audience (Public Surveillance Oversight Committee) and Task; drop the Police Band Gala Concert as noise."
      },
      {
        "type": "blank",
        "question": "[P1 / P2] Raw video footage is capped at ____ days, whereas authorities propose retaining face-match time and location metadata for up to 180 days (currently 30 days interim).",
        "answers": [
          "31"
        ],
        "model": "31",
        "explain": "Separate the 31-day raw video ceiling from the proposed 180-day face-match metadata retention (currently 30 days interim) and unverified 16 November activation."
      },
      {
        "type": "choice",
        "question": "[Options] Which summary of the three options in Document B is accurate?",
        "options": [
          "O1: 31-day cap on both video and logs + Superintendent sign-off ($6M/yr); O2: 365-day logs + Station Sergeant access; O3: 180-day audited metadata + 31-day video + Inspector sign-off + quarterly Privacy Commissioner audits ($12M setup + $15M/yr).",
          "O1: 365-day retention ($15M/yr); O2: 31-day retention ($6M/yr); O3: Station Sergeant sign-off.",
          "All three options cost $6 million a year."
        ],
        "answer": 0,
        "explain": "Keep retention caps, authorisation ranks and setup/recurrent costs distinct across O1, O2 and O3."
      },
      {
        "type": "blank",
        "question": "[Objections / Constraints] The public camera network is scheduled to expand from 18,000 active units to a target of ____ cameras by 2028.",
        "answers": [
          "60,000",
          "60000"
        ],
        "model": "60,000",
        "explain": "Note the 18,000 → 60,000 expansion by 2028 alongside the Privacy and Personal Data Protection Council's objection to unverified 180-day tracking logs."
      },
      {
        "type": "choice",
        "question": "[Delivery] Which item in Document A should be dropped as noise when sorting?",
        "options": [
          "The Police Band Annual Gala Concert scheduled for 18 January 2027 at the Jade Cultural Centre.",
          "The 420 authorised trial queries in the past 6 months (78% violent crime or missing elders).",
          "The requirement for Inspector rank or above to authorise searches."
        ],
        "answer": 0,
        "explain": "Drop the Police Band Gala Concert; keep the 420 trial queries (78% violent crime/missing elders) and Inspector+ threshold."
      }
    ],
    "problems": [
      {
        "type": "choice",
        "question": "[P1] Which statement frames Problem 1 cleanly using the Data File?",
        "options": [
          "Data retention asymmetry and verification gaps: raw video is capped at 31 days while 180-day face-match metadata is proposed, yet the 16 November activation lacks independent verification of automated purging.",
          "SmartView stores unencrypted facial photographs in its biometric index.",
          "The Police Band Gala Concert is scheduled for January 2027."
        ],
        "answer": 0,
        "explain": "Note that SmartView uses mathematical templates (not unencrypted photos), and focus P1 on the 31-day vs 180-day gap plus unverified 16 November activation."
      },
      {
        "type": "blank",
        "question": "[P2] Trial operations recorded ____ authorised queries in six months (78% violent crime or missing elders); expanding to 60,000 cameras will multiply search volumes under Inspector-rank vetting.",
        "answers": [
          "420"
        ],
        "model": "420",
        "explain": "Connect the 420 trial queries and 18,000→60,000 camera expansion to the risk of Inspector-rank sign-off bottlenecks or perfunctory approvals without a digital audit workflow."
      },
      {
        "type": "choice",
        "question": "[Implication] What is the main implication if both governance gaps persist?",
        "options": [
          "Unverified 180-day movement trails erode public trust and invite privacy litigation, while manual Inspector vetting either becomes a rubber stamp or delays time-critical investigations.",
          "The camera network will shrink below 18,000 units.",
          "Station Sergeants will automatically gain Superintendent rank."
        ],
        "answer": 0,
        "explain": "Show the dual implication: public scepticism/PDPO litigation risk on retention, and operational bottlenecks or weak oversight on access."
      }
    ],
    "options": [
      {
        "type": "choice",
        "question": "[Criteria] Which criteria best drive the comparison in Document B and the prompt?",
        "options": [
          "Crime investigation effectiveness, privacy compliance, system integrity and public trust.",
          "Lowest possible annual spend regardless of investigative impact.",
          "Maximising search access for all frontline constables."
        ],
        "answer": 0,
        "explain": "Use the four task criteria: crime investigation effectiveness, privacy compliance, system integrity and public trust."
      },
      {
        "type": "choice",
        "question": "[Trade-off] Why do Option 1 and Option 2 fall short?",
        "options": [
          "O1 ($6M/yr) protects privacy but its 31-day cap cripples cross-district syndicate and cold-case investigations; O2 (365 days, Station Sergeant access) creates mass-surveillance friction, breach risk and likely PDPO legal challenge.",
          "O1 costs $15M/yr; O2 restricts access to Superintendents.",
          "Both O1 and O2 include quarterly Privacy Commissioner audits."
        ],
        "answer": 0,
        "explain": "Contrast O1's investigative handicap with O2's disproportionate privacy intrusion and legal vulnerability."
      },
      {
        "type": "choice",
        "question": "[Choice + objection] How does Option 3 answer the Privacy and Personal Data Protection Council's objection inline?",
        "options": [
          "Pairs the 180-day metadata cap (and 31-day raw video ceiling) with cryptographic tamper-proof audit trails, mandatory automated Day 181 purging and quarterly independent Privacy Commissioner inspections.",
          "Extends metadata retention to 365 days to aid CID.",
          "Relies on internal police self-certification without external inspection."
        ],
        "answer": 0,
        "explain": "Answer the Council's demand for independent verification and cryptographic deletion directly through Day 181 automated purges and quarterly Privacy Commissioner audits."
      },
      {
        "type": "blank",
        "question": "[Budget check] Option 3 requires $____ million in capital setup and $15 million/year in recurrent funding.",
        "answers": [
          "12"
        ],
        "model": "12",
        "explain": "Keep Option 3's $12 million capital setup separate from its $15 million/year recurrent cost (compared with O1's $6M/yr)."
      }
    ],
    "recommend": [
      {
        "type": "choice",
        "question": "[Who / When / Where] Which institutional oversight setup matches the model?",
        "options": [
          "Security Bureau chairs the Surveillance Governance Board, DoJ issues statutory search thresholds, and the Privacy Commissioner conducts independent quarterly verification, with a six-month review in May 2027.",
          "CID self-approves all searches without DoJ thresholds or Privacy Commissioner audits.",
          "Defer all governance rules until 60,000 cameras are installed in 2028."
        ],
        "answer": 0,
        "explain": "Name Security Bureau, DoJ and Privacy Commissioner roles, plus the May 2027 six-month review before wider tranches."
      },
      {
        "type": "choice",
        "question": "[Resources / Support] How do access controls and purge protocols address P1 and P2?",
        "options": [
          "Dual-authenticated digital portal requiring active case file and Inspector+ sign-off (tackle P2); 31-day video cap + automated daily cryptographic Day 181 metadata purge certified by third-party auditors (tackle P1).",
          "Allow Station Sergeants to run exploratory searches without a case number.",
          "Publish sensitive operational target details in quarterly digests."
        ],
        "answer": 0,
        "explain": "Map the Inspector+ digital portal to P2 and certified Day 181 cryptographic purging plus quarterly statistical digests to P1."
      },
      {
        "type": "blank",
        "question": "[KPIs / Review] Track 100% Inspector-level authorisation compliance, zero unauthorised breaches and verified disposal of 100% of expired records within 24 hours of Day ____.",
        "answers": [
          "181"
        ],
        "model": "181",
        "explain": "Use the exact Day 181 disposal SLA alongside 100% authorisation compliance and zero breaches for the May 2027 review."
      },
      {
        "type": "choice",
        "question": "[Approval] Which closing line best frames the committee's decision?",
        "options": [
          "Approve Option 3 ($12M setup; $15M/yr recurrent), enforce Day 181 cryptographic purging and quarterly Privacy Commissioner audits, and review in May 2027 before expanding to further camera tranches.",
          "Approve Option 2 for all 60,000 cameras immediately.",
          "Cancel the 31-day raw video deletion rule."
        ],
        "answer": 0,
        "explain": "State the exact Option 3 package, cost figures, key safeguards and May 2027 gate."
      }
    ]
  },
  "sme-digital-2026-10-26": {
    "sort": [
      {
        "type": "choice",
        "question": "[Role / Audience / Task] Who are you writing to, and what is your task?",
        "options": [
          "Permanent Secretary, Commerce and Economic Development Bureau — as AO, diagnose two major SME Digital Boost uptake problems, compare floated options and recommend feasible measures.",
          "SME Association Federation — draft a mandatory B2B e-invoicing law for 2027.",
          "Grant consultants — set a standard 18% commission rate."
        ],
        "answer": 0,
        "explain": "Lock in Role (AO, Commerce and Economic Development Bureau), Audience (Permanent Secretary / senior management) and Task."
      },
      {
        "type": "blank",
        "question": "[P1 / P2] Micro firms (<10 staff) account for 72% of the ~110,000 eligible SMEs but received only ____% of approvals (while firms ≥20 staff took 61%).",
        "answers": [
          "24"
        ],
        "model": "24",
        "explain": "Pair 24% micro-firm approvals (vs 72% stock), 19-week disbursement (target 10), 29% micro technical-annex rejections and 18% consultant fees for P1."
      },
      {
        "type": "choice",
        "question": "[Options] Which summary of the three options in Document F is accurate?",
        "options": [
          "O1: capped catalogue credit (HK$40,000–60,000) for vetted vendors; O2: 6 district advisory hubs for 3 years (~HK$55–70M total POS); O3: accelerate mandatory B2B e-invoicing from 2028.",
          "O1: HK$100,000 cash grant with no vendor vetting; O2: permanent civil-service hiring >HK$80M/yr; O3: voluntary e-invoicing only.",
          "All three options abolish lifetime caps per firm."
        ],
        "answer": 0,
        "explain": "Keep O1 (catalogue credit), O2 (time-limited POS hubs) and O3 (2028 B2B e-invoicing) distinct."
      },
      {
        "type": "blank",
        "question": "[Objections / Constraints] About HK$____ million of the original HK$1.0 billion envelope remains unspent (lapse risk), and Treasury resists new recurrent advisory headcount above HK$80 million a year.",
        "answers": [
          "420"
        ],
        "model": "420",
        "explain": "Note Treasury's HK$420M lapse risk, >HK$80M/yr recurrent resistance, lifetime-cap rule and fraud/clawback disclosure requirement."
      },
      {
        "type": "choice",
        "question": "[Delivery] Which evaluation finding in Document G directly informs your recommendation?",
        "options": [
          "Firms receiving both a grant and ≥4 hours of advisory were 2.3× more likely to still use the tool at 12 months; bundle an MFA/backup checklist as a drawdown condition for payment tools.",
          "Post-grant surveys show 100% of grantees stopped using paper invoicing.",
          "Micro firms had a lower rejection rate (11%) than firms ≥20 staff (29%)."
        ],
        "answer": 0,
        "explain": "Use Document G's 2.3× sustained-use finding and MFA/backup drawdown condition in the hybrid design."
      }
    ],
    "problems": [
      {
        "type": "choice",
        "question": "[P1] Which statement frames Problem 1 cleanly?",
        "options": [
          "Process friction excludes micro firms and leaks value to intermediaries: micro firms (72% of stock) won 24% of approvals, 29% fail technical annexes, disbursement averages 19 weeks (vs 10-week target) and 34% pay consultants a median 18% fee.",
          "The Scheme has approved 6,850 out of 14,200 applications since 2023.",
          "Treasury prefers time-limited hub contracts."
        ],
        "answer": 0,
        "explain": "Combine skewed approvals (24% vs 72%), 19-week waits, 29% technical rejections and 18% consultant leakage into one crisp access/friction diagnosis."
      },
      {
        "type": "blank",
        "question": "[P2] Post-grant surveys (n=1,200) show ____% still mainly use paper invoicing at six months, while 2025 SME cyber reports rose sharply (3,240 fake QR/phishing, +33%; 1,860 BEC, +27%).",
        "answers": [
          "41"
        ],
        "model": "41",
        "explain": "Pair 41% paper-invoicing persistence with rising cyber incidents (3,240 phishing +33%, 1,860 BEC +27%, 410 ransomware +18%) to diagnose low-quality, insecure digitisation."
      },
      {
        "type": "choice",
        "question": "[Implication] What are the fiscal, equity and risk implications of these two problems?",
        "options": [
          "The Scheme misses its micro-firm base while ~HK$420M faces lapse risk, and thin implementations expose SMEs to rising cyber fraud rather than lasting productivity gains.",
          "Grant consultants will refund their 18% fees voluntarily.",
          "All 110,000 eligible SMEs will adopt MFA without intervention."
        ],
        "answer": 0,
        "explain": "Connect Problem 1 to equity and HK$420M lapse risk, and Problem 2 to cyber harm and wasted public subsidy."
      }
    ],
    "options": [
      {
        "type": "choice",
        "question": "[Criteria] Which criteria best drive the comparison of options?",
        "options": [
          "Micro-firm uptake (effectiveness), sustained tool use and cyber safety, fraud/recurrent cost containment and stakeholder feasibility.",
          "Number of grant consultants employed.",
          "Speed of enforcing blanket B2B e-invoicing in 2027."
        ],
        "answer": 0,
        "explain": "Anchor criteria in micro uptake, sustained use/cyber safety, fiscal/fraud control and stakeholder feasibility."
      },
      {
        "type": "choice",
        "question": "[Trade-off] Why is each option alone insufficient?",
        "options": [
          "O1 speeds access but risks shallow use and weak security; O2 lifts quality (2.3×) but has slower reach without a simpler grant; O3 (mandatory B2B e-invoicing) hits micro-firm opposition, enforcement cost and ignores cyber hygiene.",
          "O1 exceeds HK$80M/yr permanent headcount; O2 bans vendor vetting; O3 cuts cyber incidents by 33%.",
          "All three options eliminate the HK$420M unspent balance in one month."
        ],
        "answer": 0,
        "explain": "State each option's strength and exact limitation, showing why an O1+O2 hybrid beats O3."
      },
      {
        "type": "choice",
        "question": "[Choice + objection] How do you answer IT vendors' race-to-the-bottom concern (Doc D) and SME Federation's e-invoicing pushback (Doc C)?",
        "options": [
          "Use vetted vendor catalogues with MFA/backup drawdown checklists for payment tools (answering Doc D), and keep e-invoicing on a slower B2G-first pilot rather than 2028 B2B mandates (answering Doc C).",
          "Remove vendor vetting and mandate B2B e-invoicing in 2028.",
          "Pay consultants 18% to manage MFA checklists."
        ],
        "answer": 0,
        "explain": "Address both vendor-quality fears and micro-firm anti-mandate pushback directly inside the preferred hybrid."
      },
      {
        "type": "blank",
        "question": "[Budget check] Six 3-year purchase-of-service advisory hubs cost ~HK$____ million total, avoiding permanent headcount above Treasury's HK$80 million/year concern while using the HK$420 million balance.",
        "answers": [
          "55-70",
          "55–70"
        ],
        "model": "55–70",
        "explain": "Verify that ~HK$55–70M over 3 years is time-limited POS within the unspent envelope and avoids >HK$80M/yr permanent headcount."
      }
    ],
    "recommend": [
      {
        "type": "choice",
        "question": "[Who / When / Where] Which phased rollout matches the model?",
        "options": [
          "Commerce and Economic Development Bureau / ITC leads: Phase 1 (12–18 months) launches HK$40,000–60,000 catalogue credits and 6 POS hubs (3-year term) prioritising micro retail and food sectors; Phase 2 expands categories and pilots B2G e-invoicing.",
          "Mandate B2B e-invoicing for all micro firms in Phase 1.",
          "Hire permanent civil servants above HK$80M/yr to staff 6 hubs."
        ],
        "answer": 0,
        "explain": "Specify Phase 1 (12–18 months, micro retail/food priority), 6 three-year hubs and Phase 2 (B2G pilot)."
      },
      {
        "type": "choice",
        "question": "[Resources / Support] Which safeguards protect quality and Treasury discipline?",
        "options": [
          "Keep lifetime caps per firm, require MFA/backup checklists at drawdown, enforce competitive vendor listing rules with hub attendance KPIs, and publish fraud/clawback metrics quarterly.",
          "Allow unlimited repeat vouchers per firm without clawback.",
          "Drop the ≥4-hour advisory link despite Document G's 2.3× finding."
        ],
        "answer": 0,
        "explain": "Embed Treasury's lifetime-cap and quarterly clawback rules plus Document G's MFA/backup drawdown condition."
      },
      {
        "type": "blank",
        "question": "[KPIs / Review] Track micro-firm approval share, 12-month tool still-in-use rate, median weeks to ____ and grantee cyber incident rate vs baseline.",
        "answers": [
          "disbursement"
        ],
        "model": "disbursement",
        "explain": "Use the four concrete KPIs: micro-firm share, 12-month still-in-use rate, median weeks to disbursement (vs 19w/10w) and grantee cyber incidents."
      },
      {
        "type": "choice",
        "question": "[Approval] Which closing line frames the recommendation and residual risk cleanly?",
        "options": [
          "Endorse the O1+O2 hybrid (~HK$55–70M 3-year hubs + HK$40k–60k vetted credits) while deferring B2B mandates; manage vendor capture and hub no-shows via listing rules and POS attendance KPIs.",
          "Approve mandatory B2B e-invoicing from 2028 immediately.",
          "Leave the HK$420M balance unspent until 2029."
        ],
        "answer": 0,
        "explain": "State the exact hybrid for endorsement and close concisely on residual risks (vendor capture, hub no-shows)."
      }
    ]
  },
  "waste-recovery-2026-11-02": {
    "sort": [
      {
        "type": "choice",
        "question": "[Role / Audience / Task] Who are you writing to, and what is your task?",
        "options": [
          "Permanent Secretary, Environment and Ecology Bureau — as AO, diagnose two problems in MSW recovery and carbon accounting ahead of the Climate Action Plan stocktake, compare options and recommend concrete delivery.",
          "Education Bureau — design a new secondary school curriculum for Form 1–4 students.",
          "Private waste hauliers — set commercial tipping fees without Treasury input."
        ],
        "answer": 0,
        "explain": "Lock in Role (AO, EEB), Audience (Permanent Secretary / senior management) and Task (Climate Action Plan stocktake)."
      },
      {
        "type": "blank",
        "question": "[P1 / P2] MSW recovery rose only from 30% (2021) to ____% (2024) against the ≥40% 2028 marker, while food-waste plants average 61% of design load.",
        "answers": [
          "33"
        ],
        "model": "33",
        "explain": "Pair 33% recovery, 58% estate source-separation and 61% plant utilisation for P1; 65% (62/95) public inventories and 2/4 missed stocktakes for P2."
      },
      {
        "type": "choice",
        "question": "[Options] Which summary of the three options in Document F is accurate?",
        "options": [
          "O1: accelerate two new food-waste/organic plants in 2027–28; O2: lock capital to recovery/utilisation/inventory milestones with EEB lead and quarterly triggers; O3: 18-month collection + mandatory public inventory surge (~HK$250M time-limited).",
          "O1: pause all plant bids (~HK$250M); O2: build two plants immediately; O3: abolish public-body carbon inventories.",
          "All three options create a new recurrent youth-mentorship vote."
        ],
        "answer": 0,
        "explain": "Keep O1 (build plants first), O2 (milestone lock + lead) and O3 (18-month collection/inventory surge) distinct."
      },
      {
        "type": "blank",
        "question": "[Objections / Constraints] Treasury resists open-ended plant capital, preferring time-limited funding of HK$____ million over three years tied to utilisation and recovery milestones.",
        "answers": [
          "220-300",
          "220–300"
        ],
        "model": "220–300",
        "explain": "Note Treasury's HK$220–300M 3-year envelope, lean recurrent headcount rule, and reusing existing training envelopes for any youth placements."
      },
      {
        "type": "choice",
        "question": "[Delivery] How should the Mentorship Gateway Phase 5 (~3,800 students) in Document G be handled?",
        "options": [
          "Fold up to 400 short placements in recovery ops / carbon data support into existing training envelopes where supervisors exist, as a secondary delivery hook.",
          "Make youth placements the primary solution to MSW recovery.",
          "Create a new permanent recurrent mentorship bureau."
        ],
        "answer": 0,
        "explain": "Keep youth placements (up to 400 within existing training envelopes) strictly as a secondary delivery add-on, per Treasury's Doc E rule."
      }
    ],
    "problems": [
      {
        "type": "choice",
        "question": "[P1] Which statement frames Problem 1 cleanly?",
        "options": [
          "Recovery uplift lags without facility utilisation: MSW recovery moved only from 30% to 33% (~67% still landfilled), estate source separation is 58% (vs 75% marker) and food-waste plants average 61% of design load.",
          "Daily MSW generation averaged about 10,100 tonnes in 2025.",
          "Food-waste recovery reached 1.85 million tonnes in 2024."
        ],
        "answer": 0,
        "explain": "Connect slow recovery (30%→33%), uneven source separation (58%) and under-used plants (61%) to show feedstock/collection bottlenecks."
      },
      {
        "type": "blank",
        "question": "[P2] Only 62 of 95 public bodies (____%) hold audited carbon inventories (vs 100% 2027 marker), and cross-bureau stocktakes met only 2 of 4 scheduled dates.",
        "answers": [
          "65"
        ],
        "model": "65",
        "explain": "Combine 65% inventory coverage (62/95), 48% voluntary commercial returns, 2/4 missed stocktakes and campaign-only dashboards to show weak accountability."
      },
      {
        "type": "choice",
        "question": "[Implication] What are the implications if both gaps continue?",
        "options": [
          "Landfill pressure (~67%) persists, new plant bids risk stranded capacity, targets cannot be audited, and districts/trades distrust dashboards showing campaigns instead of tonnes.",
          "Food-waste plants will automatically reach 100% utilisation without collection routes.",
          "All 95 public bodies will complete audited inventories by 2027 without a deadline."
        ],
        "answer": 0,
        "explain": "Link Problem 1 to stranded capital/landfill pressure and Problem 2 to unauditable targets and stakeholder distrust."
      }
    ],
    "options": [
      {
        "type": "choice",
        "question": "[Criteria] Which criteria best evaluate the three options?",
        "options": [
          "MSW/food-waste recovery and plant utilisation uplift, carbon-inventory completion, capital/recurrent fiscal discipline and delivery accountability.",
          "Number of Climate Action Plan brochures printed.",
          "Building two plants regardless of feedstock."
        ],
        "answer": 0,
        "explain": "Use recovery/utilisation uplift, inventory completion, fiscal discipline and accountability as common criteria."
      },
      {
        "type": "choice",
        "question": "[Trade-off] Why does each option alone fall short?",
        "options": [
          "O1 (build plants first) clashes with 61% utilisation and Treasury milestone rules; O2 (milestone lock) strengthens governance but needs feedstock action; O3 (collection/inventory surge) lifts data/feedstock but alone may not close tonnage gaps in every district.",
          "O1 costs ~HK$250M time-limited; O2 eliminates EEB's lead role; O3 builds two new plants.",
          "All three options fail to address carbon inventories."
        ],
        "answer": 0,
        "explain": "Show why O1 fails Treasury/utilisation tests while an O2+O3 hybrid combines milestone governance with collection/inventory delivery."
      },
      {
        "type": "choice",
        "question": "[Choice + objection] How does the O2+O3 hybrid answer Jade Waste Watch Alliance (Doc C) and district pressure for build-out (Doc D)?",
        "options": [
          "Publishes a district recovery and plant-utilisation dashboard with EEB as named lead and quarterly triggers (answering Doc C's paperwork critique), while locking further plant capital to utilisation/recovery gates rather than awarding plants ahead of feedstock (answering Doc D).",
          "Prints a new Climate Action Plan brochure and awards two plants immediately.",
          "Drops district dashboards to avoid charging disputes."
        ],
        "answer": 0,
        "explain": "Answer Doc C with named ownership and utilisation/recovery dashboards, and Doc D with transparent milestone gates."
      },
      {
        "type": "blank",
        "question": "[Budget check] The targeted collection and public-inventory surge sits within Treasury's time-limited HK$____ million three-year envelope (~HK$250M in O3) with lean recurrent headcount.",
        "answers": [
          "220-300",
          "220–300"
        ],
        "model": "220–300",
        "explain": "Confirm the surge fits inside Treasury's HK$220–300M 3-year envelope without open-ended capital or heavy recurrent headcount."
      }
    ],
    "recommend": [
      {
        "type": "choice",
        "question": "[Who / When / Where] Which delivery arrangement matches the model?",
        "options": [
          "Environment and Ecology Bureau leads with quarterly recovery triggers: immediate district dashboard and public-inventory deadline, followed by a 12–18 month estate/SME collection surge and an 18-month review.",
          "Wait 18 months before naming a lead bureau or setting an inventory deadline.",
          "Let individual District Councils award open-ended plant contracts independently."
        ],
        "answer": 0,
        "explain": "Name EEB as lead, immediate dashboard/inventory deadline, 12–18 month surge and 18-month review."
      },
      {
        "type": "choice",
        "question": "[Resources / Support] How are estate/SME barriers and youth placements addressed in delivery?",
        "options": [
          "Fund estate source-separation kits and predictable SME food-waste routes inside the HK$220–300M envelope, mandate inventories for remaining public bodies, and fold up to 400 Mentorship Gateway placements into existing training places where supervisors exist.",
          "Create a new recurrent training vote for 3,800 students.",
          "Require older blocks to self-fund collection kits with no support."
        ],
        "answer": 0,
        "explain": "Target estate manpower/storage and SME pickup reliability within the time-limited envelope, and keep youth placements inside existing training places."
      },
      {
        "type": "blank",
        "question": "[KPIs / Review] Review at 18 months against MSW recovery %, source-separation coverage, plant ____ and public-body inventory completion.",
        "answers": [
          "utilisation",
          "utilization"
        ],
        "model": "utilisation",
        "explain": "Track the four core KPIs—recovery %, source-separation coverage, plant utilisation (vs 61%) and inventory completion (vs 65%→100%)—at 18 months."
      },
      {
        "type": "choice",
        "question": "[Approval] Which closing line frames endorsement and residual risk cleanly?",
        "options": [
          "Endorse the O2+O3 hybrid (milestone-locked capital, EEB lead, 12–18 month HK$220–300M surge); mitigate district build-out pressure and charging disputes through transparent utilisation data.",
          "Approve two new food-waste plants immediately regardless of utilisation.",
          "Drop the 2028 ≥40% recovery marker."
        ],
        "answer": 0,
        "explain": "Endorse the hybrid package and state the residual risk (district build-out pressure and charging disputes) concisely."
      }
    ]
  }
};
