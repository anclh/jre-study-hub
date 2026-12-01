/* Original fictional practice inspired by verified public announcements; see source-boundary notes. */
window.Q1_CASE_PACKS = window.Q1_CASE_PACKS || [];
window.Q1_CASE_PACKS.push({
  "id": "health-data-incident-recovery-2026-12-01",
  "title": "Health Data Incident: Safe Reconnection and Continuity of Care · City of Jade",
  "titleZh": "醫療資料事故／安全重連與持續護理",
  "tip": "70 分鐘：15 分鐘分類及規劃、50 分鐘寫作、5 分鐘覆核。分清未發現入侵證據、已確認安全，以及恢復服務嘅條件。",
  "task": {
    "role": "You are an Administrative Officer in the Health Bureau of the fictional City of Jade. Prepare a discussion paper for the Health Information Steering Committee on responding to a provider's data incident.",
    "bullets": [
      "Identify two distinct administrative problems and explain their implications for patients and the shared record service.",
      "Compare all three options using security assurance, continuity of care, resources and delivery time. Address the strongest objection to your preferred option.",
      "Recommend immediate arrangements and evidence-based reconnection conditions, naming responsibilities, safeguards and review indicators."
    ],
    "note": "Original fictional Q1 practice, not a past paper or an official proposal. Write about 700 words in formal English, using only Documents A–D. Allow 70 minutes: 15 to plan, 50 to write and 5 to review. All City of Jade institutions, evidence, figures, views, budgets and options below are invented for this exercise. Real Hong Kong source notes outside the Data File explain the inspiration only."
  },
  "docs": [
    {
      "id": "A",
      "title": "Fictional incident and service log",
      "bullets": [
        "A clinic group reported unauthorised access to a customer-contact database. Its connection to Jade's shared health record service was suspended as a precaution. The contact database has no direct connection to that service.",
        "The service operator found no abnormal activity in the access logs it has reviewed. The clinic has not yet supplied a complete system inventory or its privileged-account access logs. The scope of the incident remains under investigation.",
        "During the first five working days of suspension, 240 appointments required external records. Staff obtained records before consultation in 150 cases; 60 consultations were rearranged; 30 proceeded using the clinician's documented alternative assessment. These categories are mutually exclusive.",
        "The clinic recorded 18 duplicate requests for the same patient's records. The log records requests, not confirmed medication errors, and supplies no pre-incident comparison."
      ]
    },
    {
      "id": "B",
      "title": "Fictional stakeholder submissions",
      "quote": [
        "Patient Council: Rearranged appointments create travel and caring costs. Patients need one contact point and clear explanations, including how urgent cases will be handled.",
        "Clinical leads: Staff need verified medication and allergy information where clinically necessary. Sending full record files through personal email would create additional risk.",
        "Clinic operator: We can assign two incident coordinators now, but a complete investigation may take longer than eight weeks.",
        "Independent assessor: A clean log review alone cannot establish that all access paths are secure. Evidence should cover the affected systems, account controls and the proposed connection boundary."
      ]
    },
    {
      "id": "C",
      "title": "Fictional options and resource ceiling",
      "paras": [
        "The Committee may approve up to $1.2 million of additional expenditure for an eight-week response. Amounts below cover the same eight-week period and are mutually exclusive packages; they are not annual costs. The clinic's two coordinators are already funded. Longer-term recurring commitments require separate approval."
      ],
      "options": [
        {
          "name": "Option 1 — Reconnect immediately with enhanced monitoring",
          "text": "Cost $0.35 million. Reconnect all existing functions within two working days using the logs already reviewed. Continue investigation and monitor access; the missing inventory and account evidence would arrive later."
        },
        {
          "name": "Option 2 — Conditional staged reconnection with assisted continuity",
          "text": "Cost $1.05 million: $0.45 million for independent boundary and account checks, $0.40 million for secure assisted record requests and $0.20 million for monitoring and a rollback drill. Retain suspension until written acceptance criteria are met. Assess the minimum necessary functions for staged reconnection; no reconnection date is guaranteed."
        },
        {
          "name": "Option 3 — Keep all functions disconnected until a full investigation closes",
          "text": "Cost $0.75 million for manual request handling during eight weeks. Investigators cannot guarantee completion within that period. The package includes no reserved funding for independent boundary checks or sustained manual operation beyond eight weeks."
        }
      ]
    },
    {
      "id": "D",
      "title": "Fictional delivery and assurance note",
      "bullets": [
        "The service operator can restrict access by function and account, maintain auditable access logs and disable the provider connection promptly. An independent assessor can begin work in three working days.",
        "During suspension, a secure existing channel can transmit the minimum necessary records after patient identity, authority and recipient checks. A clinical lead must triage urgent cases; administrative staff must not make clinical substitution decisions.",
        "The Health Bureau can require a written incident evidence pack and obtain advice from the service operator and assessor before authorising reconnection. Reconnection does not close the incident investigation or settle liability.",
        "Record unresolved vulnerabilities, time to obtain clinically necessary records, rearranged consultations, duplicated requests, security exceptions and response expenditure. Collect a comparable baseline before claiming that one option reduces clinical harm."
      ]
    }
  ],
  "sortedNotes": [
    "Docs A–B: Incomplete assurance evidence is separate from disruption to record access. No observed shared-service intrusion is not proof of zero risk.",
    "Doc C: Option 2 costs $1.05m within the $1.2m eight-week ceiling, leaving $0.15m headroom; do not add the three alternative package totals.",
    "Doc D: Set verifiable acceptance and rollback conditions; maintain a secure clinical continuity route while suspension remains.",
    "Evidence limits: 60/240 consultations were rearranged; the file does not establish medication errors, causation or population-wide incident rates."
  ],
  "learnPoints": [
    "**判讀／Evidence:** 60/240＝25% of record-dependent appointments were rearranged in the observed five days; do not apply this rate to all appointments or claim confirmed clinical harm.",
    "**取捨／Trade-off:** Immediate access has value, but unresolved evidence gaps require assurance conditions. Indefinite suspension also carries service and funding risks.",
    "**成本／Cost:** $1.05m is an eight-week response package, not an annual budget. $0.15m remains unallocated, subject to approval controls.",
    "**用語／Vocabulary:** precautionary suspension 審慎預防性暫停；continuity of care 持續護理；acceptance criteria 驗收準則；residual risk 殘餘風險；rollback 回退；data minimisation 資料最少化。",
    "**批改／Marking:** Reward two evidence–implication–measure chains, comparison on common criteria, a response to delayed-reconnection concerns and named authority. Do not reward invented notification deadlines, claims that scanning guarantees safety or treating reconnection as exoneration.",
    "**來源界線／Source boundary:** This exercise was inspired by official Hong Kong announcements on provider connection suspension and restoration. The fictional figures and options are not facts about either provider. The distinct provider incidents must not be conflated.",
    "**官方背景／Official context:** Quality HealthCare's connection was suspended on 30 November pending risk control; the announcement reported no evidence of an eHealth system breach. https://www.info.gov.hk/gia/general/202611/30/P2026113000678.htm",
    "**官方背景／Official context:** The Department of Health requested a detailed report within four weeks in that particular case. This is not a universal statutory breach-notification deadline. https://www.info.gov.hk/gia/general/202611/30/P2026113000677.htm"
  ],
  "model": {
    "to": "Health Information Steering Committee",
    "from": "Administrative Officer, Health Bureau",
    "subject": "Safe Reconnection Following a Provider Data Incident",
    "date": "1 December 2026",
    "sections": [
      {
        "h": "1. Opening",
        "html": "<p>The Committee should approve Option 2, a conditional reconnection programme costing $1.05 million over eight weeks. The clinic's suspension has interrupted access to records, while important security evidence remains missing. The proposed package combines independent checks with assisted continuity arrangements and makes reconnection conditional on documented assurance.</p>"
      },
      {
        "h": "2. Problems and implications",
        "html": "<p>First, the current evidence is insufficient for a defensible reconnection decision. Document A reports no abnormal activity in the logs reviewed, but the clinic has not supplied a complete system inventory or privileged-account logs. The absence of a direct database connection narrows the known exposure without establishing that every access path is secure. Immediate reconnection could restore access before relevant controls have been checked. Conversely, treating every unresolved question as grounds for indefinite suspension would provide no clear route to recovery.</p><p>Second, the fallback arrangements create avoidable service disruption. Of 240 appointments requiring external records, 60 were rearranged in the first five working days. This represents 25% of that group, rather than of all clinic appointments. Patients may incur additional travel and caring costs. The 18 duplicate requests suggest coordination problems, although they do not establish medication errors. A common request log and clinical triage are needed alongside technical recovery.</p>"
      },
      {
        "h": "3. Comparison of options",
        "html": "<p>Option 1 offers the fastest restoration at $0.35 million. Enhanced monitoring may detect suspicious activity, but it does not resolve the missing inventory and account evidence before access resumes. Its speed therefore comes with an assurance gap that is material to the Committee's decision.</p><p>Option 3 maintains separation while investigators establish the incident's scope. However, the investigation may exceed eight weeks, and its $0.75 million package funds manual handling only within that period. Waiting for closure without specific reconnection criteria risks prolonging disruption and requiring further resources. A completed investigation also does not automatically demonstrate that the proposed connection is adequately controlled.</p><p>Option 2 costs more initially but addresses both evidence gaps and continuity. Its $1.05 million package remains within the $1.2 million ceiling, leaving $0.15 million unallocated. The strongest objection is that patients still face delay while checks proceed. The secure assisted channel and urgent-case triage should reduce that burden, while parallel evidence collection can prevent administrative delay. These measures cannot guarantee a restoration date or eliminate all risk.</p>"
      },
      {
        "h": "4. Recommendation",
        "html": "<p>The Health Bureau should appoint a response lead immediately, with the clinic's two funded coordinators managing one request queue and communicating with patients. Clinical leads should prioritise urgent cases and determine when alternative assessment is appropriate. Staff should use the existing secure channel, verify identity and authority, transfer only necessary information and record the recipient. Personal email should not be used for full record transfers.</p><p>The independent assessor should begin within three working days. Before reconnection, the Bureau should require the inventory and relevant account logs, evidence that identified critical access weaknesses have been addressed, tested account restrictions and reliable logging. The service operator should demonstrate prompt disconnection through the funded rollback drill. Written advice from both the operator and assessor should inform the Bureau's authorisation. Restore only the functions supported by that evidence, with expanded access subject to further review. Outstanding issues and the reasons for accepting any residual risk should be recorded; reconnection must not close the wider investigation.</p><p>The Bureau should publish a short patient notice explaining which services remain available, how to obtain assistance and what has yet to be established. Coordinators should correct duplicate requests and report unresolved cases to the clinical lead. Any expenditure beyond the package, or continuation after eight weeks, should return for approval rather than be assumed to fit the remaining headroom.</p>"
      },
      {
        "h": "5. Closing",
        "html": "<p>The response lead should review unresolved vulnerabilities, record-request delays, rearranged consultations, duplicate requests, security exceptions and spending weekly. At eight weeks, the Committee should assess service recovery and assurance evidence before approving further funding or wider access. Obtain a comparable baseline before claiming reduced clinical harm. Members are invited to approve Option 2 within the stated ceiling and the proposed conditional authorisation arrangements.</p>"
      }
    ]
  }
});
