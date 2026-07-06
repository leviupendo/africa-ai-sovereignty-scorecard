// The Sovereignty Index — data by pillar, sourced
//
// Each country is scored 0-3 on three pillars. Every score carries:
//   - score: 0-3 rating per the rubric in README.md
//   - confidence: "high" (well-evidenced by a primary source) or
//                 "review" (a judgment call — flagged for expert input)
//   - source: the primary document or reporting this score is based on
//
// Last research pass: July 2026.

const COUNTRY_DATA = [
  {
    name: "Kenya",
    region: "East Africa",
    dataGovernance: {
      score: 2,
      confidence: "review",
      rationale: "Data Protection Act (2019) is established and functioning. The 2025-2030 AI Strategy adds data sovereignty language, but these AI-specific provisions are new and untested.",
      source: "https://ict.go.ke/sites/default/files/2025-03/Kenya%20AI%20Strategy%202025%20-%202030.pdf",
    },
    localCapacity: {
      score: 3,
      confidence: "high",
      rationale: "The strategy commits to national AI Development Centers, a National Dataset and foundational models, and a dedicated talent pillar.",
      source: "https://bowmanslaw.com/insights/kenya-unveiling-of-the-national-ai-strategy-2025-2030-a-bold-step-into-the-future/",
    },
    firmAccountability: {
      score: 2,
      confidence: "review",
      rationale: "Strategy expects foreign firms to engage local infrastructure and research hubs, but this is strategic intent, not a binding legal requirement yet.",
      source: "https://www.lexology.com/library/detail.aspx?g=e0e6ec12-e4a5-4f38-b5aa-9db706d53bb7",
    },
    notes: "National AI Strategy (2025-2030) launched March 2025 — the newest of these strategies, so enforcement data is limited.",
  },
  {
    name: "Nigeria",
    region: "West Africa",
    dataGovernance: {
      score: 3,
      confidence: "high",
      rationale: "Real enforcement teeth: a $220M fine against Meta for data mishandling, plus the 2023 Nigeria Data Protection Act and the NDPC.",
      source: "https://guardian.ng/opinion/columnists/nigerias-ai-moment-from-national-strategy-to-real-impact/",
    },
    localCapacity: {
      score: 2,
      confidence: "high",
      rationale: "3MTT and NITDA's NCAIR are real and funded, but the AI strategy mandates HPC resources without a specified investment figure, funding source, or timeline.",
      source: "https://tunanihq.org/assets/publication/Policy-Brief-NNAIS-Strategy-final.pdf",
    },
    firmAccountability: {
      score: 2,
      confidence: "review",
      rationale: "Draft NAIS proposes mandatory algorithmic impact assessments for high-risk AI, and the Meta fine shows real willingness to act — but NAIS itself remains unfinalized.",
      source: "https://regulations.ai/regulations/RAI-NG-NA-NAISNXX-2024",
    },
    notes: "National AI Strategy (NAIS) still in draft as of mid-2026, expected to finalize late 2025/early 2026 per government sources.",
  },
  {
    name: "South Africa",
    region: "Southern Africa",
    dataGovernance: {
      score: 3,
      confidence: "high",
      rationale: "POPIA has been in force since July 2020 with an active Information Regulator, mandatory breach reporting, and real enforcement judgments.",
      source: "https://oecd.ai/en/dashboards/policy-initiatives/protection-of-personal-information-act-popia",
    },
    localCapacity: {
      score: 2,
      confidence: "review",
      rationale: "An AI Institute partnership with two universities and existing HPC infrastructure (NICIS) are real, but the national AI policy apparatus is in flux.",
      source: "https://oecd.ai/en/dashboards/policy-initiatives/protection-of-personal-information-act-popia",
    },
    firmAccountability: {
      score: 1,
      confidence: "review",
      rationale: "The withdrawn draft policy proposed protections against foreign tech dominance, but that draft was withdrawn in April 2026 and its replacement is still out for comment.",
      source: "https://iol.co.za/news/opinion/2026-04-28-a-development-first-critique-of-south-africas-withdrawn-ai-policy/",
    },
    notes: "South Africa's original Draft National AI Policy was withdrawn in April 2026 after fabricated, likely AI-generated, citations were found in its reference list. A revised draft was gazetted days later.",
  },
  {
    name: "Rwanda",
    region: "East Africa",
    dataGovernance: {
      score: 2,
      confidence: "high",
      rationale: "Law No. 058/2021 on data protection is in force and enforced by the National Cyber Security Authority. The 2023 AI Policy requires all AI systems to comply with it.",
      source: "https://www.minict.gov.rw/news-detail/rwanda-passes-new-law-protecting-personal-data",
    },
    localCapacity: {
      score: 3,
      confidence: "high",
      rationale: "Kigali Innovation City, C4IR Rwanda, and a Carnegie Mellon University Africa partnership are substantial. Rwanda also just became the first African country with a standalone National AI Agency (June 2026).",
      source: "https://www.africaainews.com/p/rwanda-national-ai-agency-formed",
    },
    firmAccountability: {
      score: 1,
      confidence: "review",
      rationale: "Data protection law applies to all entities including foreign firms, but no AI-specific binding requirement singling out foreign firms was found — may reflect a research gap.",
      source: "https://regulations.ai/regulations/RAI-RW-NA-SUMMARY-2023",
    },
    notes: "First African country to adopt a comprehensive national AI policy (April 2023) and, as of June 2026, the first with a dedicated national AI agency.",
  },
  {
    name: "Egypt",
    region: "North Africa",
    dataGovernance: {
      score: 2,
      confidence: "high",
      rationale: "The Personal Data Protection Law (2020) carries real teeth — mandatory DPOs, 72-hour breach reporting, fines of roughly EGP 200,000-2,000,000.",
      source: "https://www.nucamp.co/blog/coding-bootcamp-egypt-egy-legal-the-complete-guide-to-using-ai-as-a-legal-professional-in-egypt-in-2025",
    },
    localCapacity: {
      score: 2,
      confidence: "high",
      rationale: "Concrete, funded targets: 30,000 AI specialists, 250+ companies, a national Arabic-language foundation model, plus real partnerships (Capgemini's Cairo AI Center, a Microsoft-MCIT training MoU).",
      source: "https://digital.nemko.com/regulations/ai-policy-egypt",
    },
    firmAccountability: {
      score: 2,
      confidence: "review",
      rationale: "The PDPL requires a license for cross-border data transfers — a real, binding requirement on foreign firms — but the dedicated AI Law is still in development.",
      source: "https://regulations.ai/regulations/egypt-2025-01-national-ai-strategy-v2",
    },
    notes: "Second National AI Strategy (2025-2030) launched by President El-Sisi, January 2025. A dedicated AI Law is in development.",
  },
  {
    name: "Ghana",
    region: "West Africa",
    dataGovernance: {
      score: 2,
      confidence: "high",
      rationale: "Data Protection Act 2012 (Act 843) is functioning, with a Data Protection Bill 2025 adding data localization rules for sensitive categories — though enforcement capacity is still developing.",
      source: "https://oakslegal.net/ghanas-data-protection-bill-2025-a-comparative-analysis-policy-assessment-and-strategic-recommendations/",
    },
    localCapacity: {
      score: 3,
      confidence: "high",
      rationale: "The National AI Strategy 2025-2035 targets 500 billion cedis in economic value by 2035, backed by the One Million Coders Programme, a real and already-launched initiative.",
      source: "https://www.myjoyonline.com/how-ghanas-national-ai-strategy-will-reshape-the-next-decade/",
    },
    firmAccountability: {
      score: 1,
      confidence: "review",
      rationale: "Strategy is explicitly 'soft law' with no new penal provisions — enforcement relies entirely on the existing Data Protection Act, with no binding requirement specific to foreign AI firms.",
      source: "https://regulations.ai/regulations/ghana-2023-national-ai-strategy",
    },
    notes: "Ghana adopted its first National AI Strategy in October 2023 and released a substantially expanded 2025-2035 version in December 2025.",
  },
  {
    name: "Morocco",
    region: "North Africa",
    dataGovernance: {
      score: 2,
      confidence: "high",
      rationale: "Law 09-08 (2009), enforced by the CNDP, carries real fines (DH10,000-600,000) and the CNDP has actively issued warnings to major data controllers — but the law predates AI and has no AI-specific provisions yet.",
      source: "https://regulations.ai/regulations/morocco-summary",
    },
    localCapacity: {
      score: 2,
      confidence: "high",
      rationale: "The Casablanca-Settat Data and AI Excellence Center (2025) is a real, funded institution under the Maroc Digital 2030 strategy.",
      source: "https://regulations.ai/regulations/RAI-MA-CA-CDAECXX-2025",
    },
    firmAccountability: {
      score: 1,
      confidence: "review",
      rationale: "No dedicated AI law yet; a Bill to establish a National Agency for AI Governance has been pending since April 2024 without passage.",
      source: "https://digitalpolicyalert.org/digest/dpa-digital-digest-morocco",
    },
    notes: "Morocco has had a National AI Strategy since 2019, but it remains largely non-binding; the AI governance agency bill is still pending Parliament.",
  },
  {
    name: "Tunisia",
    region: "North Africa",
    dataGovernance: {
      score: 2,
      confidence: "high",
      rationale: "A major 2025 data protection bill introduces turnover-based fines (mirroring GDPR), with full enforcement beginning July 11, 2026 — a significant upgrade from the original 2004 law.",
      source: "https://regulations.ai/regulations/RAI-TN-NA-PERSONA-2025",
    },
    localCapacity: {
      score: 3,
      confidence: "high",
      rationale: "Novation City AI hub with real HPC infrastructure across three cities, plus a National AI Council chaired by the Head of Government under the 2026-2030 strategy.",
      source: "https://regulations.ai/regulations/RAI-TN-NA-SUMMARY-2026",
    },
    firmAccountability: {
      score: 1,
      confidence: "review",
      rationale: "Regulatory sandboxes and INPDP audit powers apply broadly, not specifically to foreign AI firms — no dedicated foreign-firm accountability clause found.",
      source: "https://regulations.ai/regulations/RAI-TN-NA-SUMMARY-2026",
    },
    notes: "Tunisia's data protection overhaul reaches full enforcement in July 2026 — right around when this index was researched, worth re-checking shortly after.",
  },
  {
    name: "Senegal",
    region: "West Africa",
    dataGovernance: {
      score: 2,
      confidence: "high",
      rationale: "Law No. 2008-12 was one of the first data protection laws in Africa; the CDP has taken real enforcement action, including against facial recognition deployments.",
      source: "https://fpf.org/blog/the-african-unions-continental-ai-strategy-data-protection-and-governance-laws-set-to-play-a-key-role-in-ai-regulation/",
    },
    localCapacity: {
      score: 2,
      confidence: "high",
      rationale: "Real infrastructure investment — a national supercomputer (537 teraflops) and a planned National Data Lake — under the SNDIA strategy launched September 2023.",
      source: "https://regulations.ai/regulations/RAI-SN-NA-NSDAIXX-2023",
    },
    firmAccountability: {
      score: 1,
      confidence: "review",
      rationale: "No AI-specific law yet; cross-border data transfer restrictions apply generally, not as a targeted foreign-AI-firm accountability measure.",
      source: "https://www.unesco.org/ethics-ai/en/senegal",
    },
    notes: "SNDIA (2023) is explicitly 'soft law' — ethical AI provisions exist in principle but have not yet been elaborated into binding rules.",
  },
];