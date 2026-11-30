/* =========================================================
   content.js  —  everything on the site lives in this file.
   Edit the text below and reload. No build step needed.
   Rooms are matched to the map by their `id`.
   ========================================================= */

window.SITE = {
  name: "Elvis Han",
  tagline: "Health Data Science @ UCSF | Prev @ FDA, JPMorganChase",
  location: "San Francisco",
  /* Simple page: one line under the name, and the education rows. */
  blurb: "Health Data Science at UCSF and Stanford, interested in evaluating AI and wearables in health care.",
  education: [
    { school: "University of California, San Francisco", when: "2026 – 2028", degree: "M.S. Health Data Science" },
    { school: "Stanford University", when: "2026 – 2028", degree: "Visiting exchange student, Biomedical Data Science" },
    { school: "Johns Hopkins University", when: "2026", degree: "B.A. Public Health Studies and Economics, minor in Applied Mathematics and Statistics" },
  ],
  links: {
    email: "elvis.han@ucsf.edu",
    email2: "elvish@stanford.edu",
    github: "https://github.com/ElvisHan2022",
    linkedin: "https://www.linkedin.com/in/elvis-han",
  },

  /* Shown by the alarm clock (Now) and in the map's top strip. Update whenever it changes. */
  now: "First-year MS student in Health Data Science at UCSF and a visiting exchange student at Stanford, where I took BIOMEDIN 215 (Data Science for Medicine) this fall. Right now I am leading an LLM-versus-human alignment study in Peter Washington's TECH Lab and scoping a capstone on fusing wearable and EHR data for health equity, and preparing two posters for the NeurIPS 2026 New in ML workshop in December. Will be in Paris in December!",
  nowUpdated: "November 2026",

  rooms: [
    /* ---------------------------------------------------- */
    {
      id: "about",
      kanji: "玄関",
      romaji: "Genkan",
      title: "About",
      subtitle: "Entrance. Take your shoes off.",
      blocks: [
        /* TODO [CONFIRM wording]: the degree sentences that were in this paragraph were replaced by the affiliation line below;
           the TECH Lab and Johns Hopkins advisor clauses were kept. */
        { type: "p", text: "Hello there. My name is Elvis Han. I work in the TECH Lab at UCSF with Peter Washington on the evaluation of large language models in digital health research, and at Johns Hopkins I worked with Seth Richards-Shubik on Medicare readmission policy." },
        { type: "p", text: "MS in Health Data Science, UCSF (2026 to 2028), and visiting exchange student at Stanford. BA in Public Health Studies and Economics, minor in Applied Mathematics and Statistics, Johns Hopkins (2026)." },
        { type: "p", text: "Previously, I worked at the U.S. Food and Drug Administration (Office of the Commissioner), JPMorgan Chase, CTIC Capital, and the Gladstone Institutes." },
        { type: "p", text: "I am currently studying whether large language models can serve as substitutes for human study participants, and I am beginning a first-authored capstone (fall 2026 to June 2028) that I am open to conducting with an industry or academic research partner." },
      ],
    },

    /* ---------------------------------------------------- */
    {
      id: "research",
      kanji: "診察室",
      romaji: "Shinsatsushitsu",
      title: "Research",
      subtitle: "'In the lab' figuratively~",
      blocks: [
        { type: "entry",
          title: "LLM-simulated vs. human ratings of digital health messages (V-QUIT)",
          short: "LLM vs. human ratings (V-QUIT), UCSF TECH Lab", when: "Oct 2026 – Present", blurb: "Whether LLMs role-playing study participants rate health messages the way people do.",
          meta: "UCSF TECH Lab · first author, with Nhung Nguyen and Peter Washington · Oct 2026 to present · in progress",
          text: "Tests whether large language models prompted to role-play individual participants reproduce human ratings of vaping-cessation messages across comprehension, helpfulness, tone, and design. A pilot on one message with 16 demographically grounded personas is complete; the study now measures how much persona context and in-context examples change alignment, and whether open-weight models behave like frontier models.",
          tags: ["LLM evaluation", "alignment", "digital health"] },
        /* TODO [CONFIRM how much detail to make public before the direction is fixed]. Fuller version from the brief:
           "Program committee member: Tom Hoffmann." Only the first sentence is shown for now. */
        { type: "entry",
          title: "Capstone: wearable health equity",
          short: "Wearable health equity, UCSF capstone", when: "Scoping", blurb: "Fusing wearable and EHR data to see whom wearable health signals miss.",
          meta: "UCSF · scoping",
          text: "Scoping a capstone on fusing consumer wearable data with EHR data to study who wearable-derived health signals represent well and who they miss.",
          tags: ["wearables", "EHR", "health equity"] },
        /* TODO [CONFIRM he wants this listed publicly] */
        { type: "entry",
          title: "AI-READI type 2 diabetes dataset",
          short: "AI-READI diabetes data", when: "Nov 2026", blurb: "Wearable and multimodal data for type 2 diabetes research.",
          meta: "FAIRhub · Nov 2026 · data in hand, analysis not yet started",
          text: "Secured approved access to the AI-READI flagship dataset (FAIRhub) in November 2026 for wearable and multimodal diabetes research.",
          tags: ["wearables", "diabetes", "multimodal data"] },
        { type: "entry",
          title: "Healthcare AI research landscape",
          short: "Healthcare AI research landscape", when: "Oct 2026", blurb: "Which healthcare AI research areas are crowded and which are rising.",
          meta: "Oct 2026 · v0 complete",
          text: "A consulting-style map of which healthcare AI research areas are crowded versus gaining momentum, built from publication counts across PubMed, arXiv, medRxiv, bioRxiv, and major journals and venues.",
          tags: ["bibliometrics", "research strategy"] },
        { type: "entry",
          title: "Self-supervised learning for nurse stress detection from wearables",
          short: "Nurse stress from wearables", when: "May – Aug 2026", blurb: "Self-supervised stress detection from wrist-worn sensors.",
          meta: "With Eric Guan · May to Aug 2026 · Accepted, NeurIPS 2026 New in ML (see Publications)",
          text: "Field deployments of wearable stress detection yield sparse labels that mark stress episodes and never their absence. Using a public dataset of 15 hospital nurses (1,251.7 hours, 9.1% within self-reported episodes), we construct an activity-matched comparison group from unlabeled time and validate it with falsification probes (movement-only and time-of-day models, AUC 0.51). A gradient-boosted baseline reaches AUC 0.77 against a within-participant permutation null of 0.50. Electrodermal activity rises at onset in 64.3% of episodes (p = 0.0009); heart rate does not (p = 0.80). Masked-reconstruction pretraining on 1,238 unlabeled hours matches random initialization at every label budget, and at one false alarm per hour the baseline recovers 10.6% of episodes.",
          link: "https://github.com/ElvisHan2022/nurse-stress-analysis",
          tags: ["wearables", "self-supervised learning", "evaluation"] },
        { type: "entry",
          title: "GLP-1 receptor agonist initiation and sleep onset latency",
          short: "GLP-1s and sleep, All of Us", when: "Jul 2026 – Present", blurb: "Whether starting a GLP-1 changes how fast people fall asleep.",
          meta: "All of Us Research Program · Jul 2026 to present",
          text: "Using data from the NIH All of Us Research Program, we estimate the effect of GLP-1 receptor agonist initiation on sleep onset latency in adults with obesity. An abstract has been submitted to the Bay Area Biotech-Pharma Statistics Workshop.",
          tags: ["All of Us", "causal inference", "sleep"] },
        { type: "entry",
          title: "Time to approval under FDA expedited pathways",
          short: "Expedited drug approvals, FDA", when: "Jan – May 2025", blurb: "How much time each expedited pathway saves.",
          meta: "U.S. Food and Drug Administration · Office of the Commissioner · Jan to May 2025",
          text: "I assembled IND-to-NDA development timelines for more than 200 applications to estimate the time saved under each FDA expedited pathway, and built a scraper that extracted fifteen years of Regulatory Impact Analyses from FDA archives into an analyzable dataset.",
          tags: ["regulatory science", "Python", "policy"] },
        { type: "entry",
          title: "Severity-weighted excess readmissions under the HRRP",
          short: "Medicare readmission penalties, Johns Hopkins", when: "Sep 2024 – Dec 2025", blurb: "A severity-weighted readmission measure.",
          meta: "Johns Hopkins University · Seth Richards-Shubik · Sep 2024 to Dec 2025",
          text: "The Hospital Readmissions Reduction Program weights all excess readmissions equally. Using FY2019 HRRP impact file data, I construct a DRG-weighted excess readmission measure and compare penalty gradients under the standard and weighted specifications. The weighted measure explains more of the variation in penalties (R² = 0.72) than the standard measure (R² = 0.48).",
          tags: ["health economics", "econometrics", "value-based care"] },
        { type: "entry",
          title: "Oligodendrocyte density in a mouse model of Alzheimer's disease",
          short: "Alzheimer's mouse model, Gladstone Institutes", when: "Summer 2024", blurb: "Brain cell density across regions.",
          meta: "Gladstone Institutes · Lennart Mucke · Summer 2024",
          text: "I measured oligodendrocyte density across brain regions in a mouse model of Alzheimer's disease to test for independent and interactive effects of two risk genes using two-way ANOVA. No significant effects were observed.",
          tags: ["neuroscience", "aging", "ANOVA"] },
      ],
    },

    /* ---------------------------------------------------- */
    {
      id: "publications",
      kanji: "書斎",
      romaji: "Shosai",
      title: "Publications",
      subtitle: "Study. Papers and abstracts.",
      blocks: [
        { type: "pub-legend" },
        /* TODO [CONFIRM title]: title below is taken from the nurse-stress-analysis repo (paper/main.tex). [CONFIRM co-authors]: repo lists Eric Guan. */
        { type: "pub",
          title: "Pretraining and self-supervised learning for detecting nurse stress from wearables",
          short: "Self-supervised nurse stress detection", when: "Accepted", blurb: "NeurIPS 2026 New in ML, poster.",
          venue: "Poster, NeurIPS 2026 Workshop: New in ML, December 2026 · with Eric Guan",
          status: "Accepted",
          link: "https://github.com/ElvisHan2022/nurse-stress-analysis",
          text: "Positive-unlabeled learning with self-supervised pretraining and leave-one-subject-out evaluation on the 15-nurse E4 dataset." },
        /* TODO [CONFIRM title] [CONFIRM one-line description and co-authors] */
        { type: "pub",
          title: "Abstention paper [title to confirm]",
          short: "Abstention paper [title to confirm]", when: "Accepted", blurb: "NeurIPS 2026 New in ML, poster.",
          venue: "Poster, NeurIPS 2026 Workshop: New in ML, December 2026",
          status: "Accepted",
          text: "" },
        /* TODO [CONFIRM]: the brief lists two New in ML posters (nurse stress and abstention). Is this entry the
           abstention paper, a third accepted paper, or no longer at New in ML? Merge or update before publishing. */
        { type: "pub",
          title: "A provenance-aware platform for rare disease drug repurposing",
          short: "Rare disease drug repurposing", when: "Accepted", blurb: "NeurIPS 2026 New in ML.",
          venue: "NewInML workshop at NeurIPS 2026",
          status: "Accepted, NeurIPS 2026 workshop",
          text: "Ranks existing therapeutics against rare disease targets by integrating Open Targets, ClinicalTrials.gov, and Convoke, and traces each recommendation to the rule that produced it." },
        /* TODO [CONFIRM venue and current status]. If this is the same work as the BBSW sleep onset latency abstract below, merge them.
           Title in the brief began "N/Early ..."; the "N/" was dropped as a likely typo. */
        { type: "pub",
          title: "Early Sleep-Stage Shifts Following Semaglutide and Tirzepatide Initiation",
          short: "Sleep-stage shifts after GLP-1s", when: "Submitted", blurb: "Research abstract, second author.",
          venue: "Research abstract, second author · All of Us Fitbit and EHR data",
          status: "Submitted, Oct 2026",
          text: "I built the analytic cohort in SQL." },
        /* TODO [CONFIRM outcome]: the brief says this BBSW abstract now has an outcome but does not state it; status left as submitted. */
        { type: "pub",
          title: "Sleep onset latency after GLP-1 initiation in adults with obesity: evidence from All of Us",
          short: "GLP-1s and sleep onset latency", when: "Submitted", blurb: "Bay Area Biotech-Pharma Statistics Workshop, poster.",
          venue: "Bay Area Biotech-Pharma Statistics Workshop 2026 (poster)",
          status: "Abstract submitted, Sep 2026",
          text: "Estimates the effect of GLP-1 receptor agonist initiation on sleep onset latency in adults with obesity." },
        { type: "pub",
          title: "Severity-weighted readmission measures and hospital response to Medicare penalties",
          short: "Severity-weighted readmissions", when: "Working paper", blurb: "Johns Hopkins health economics.",
          venue: "Johns Hopkins University, health economics working paper",
          status: "Working paper",
          text: "A DRG-weighted excess readmission measure explains more of the variation in HRRP penalties (R² = 0.72) than the standard measure (R² = 0.48)." },
      ],
    },

    /* ---------------------------------------------------- */
    {
      id: "builds",
      kanji: "工房",
      romaji: "Kōbō",
      title: "Builds",
      subtitle: "Workshop. Hackathons, tools, and things that shipped in a weekend.",
      blocks: [
        { type: "entry",
          title: "Tether: continuous postpartum monitoring on JupyterHealth",
          short: "Tether", when: "Nov 2026", blurb: "Year-long postpartum blood pressure and glucose monitoring on JupyterHealth.",
          meta: "Edge Medicine Innovation Challenge, UCSF Center for Edge Medicine · submitted Nov 2026 · with Starlette Khim and Sachit Sinha; advised by Karla Lindquist and Peter Washington",
          text: "A platform for cardiometabolic prevention after a complicated pregnancy, starting with blood pressure and then glucose, with models for early hospitalization risk and loss to follow-up. I led the JupyterHealth Exchange and Hub build, the simulated patient cohort, and the engagement models.",
          link: "https://github.com/ElvisHan2022/edge-medicine-jupyterhealth",
          tags: ["JupyterHealth", "remote monitoring", "maternal health"] },
        /* TODO [CONFIRM hackathon name] */
        { type: "entry",
          title: "Second Opinion",
          short: "Second Opinion", when: "Nov 2026", blurb: "Weighs social media claims about GLP-1s against the literature. Second place, Stanford hackathon.",
          meta: "Stanford hackathon, second place · Nov 2026 · with Anupriya Inumella",
          text: "An evidence platform that weighs what social media says about GLP-1s and peptides against the clinical literature, turning a voice intake into a structured patient profile and a recommendation of what to do next.",
          link: "https://github.com/ElvisHan2022/second-opinion",
          tags: ["evidence synthesis", "LLMs", "hackathon"] },
        { type: "entry",
          title: "Rare disease drug repurposing platform",
          short: "Rare disease drug repurposing", when: "Aug 2026", blurb: "Matches existing drugs to rare disease targets, with provenance.",
          meta: "AWS Biopharma Hack Day · Aug 2026",
          text: "A ranking engine that matches existing therapeutics to rare disease targets using Open Targets, ClinicalTrials.gov, and Convoke, with a provenance layer that records the rule behind each match.",
          tags: ["AWS", "drug repurposing", "provenance"] },
        { type: "entry",
          title: "Rescue coordinator agent for Copper's Dream",
          short: "Rescue inbox agent", when: "Aug 2026", blurb: "Triages a dog rescue's emails and drafts replies.",
          meta: "AI Valley × Pet Zen Dogathon, San Francisco · Aug 2026",
          text: "An email agent for a dog rescue that triages adoption and foster inquiries by urgency and drafts replies. Built with one teammate in one day.",
          tags: ["agents", "LLMs", "hackathon"] },
        { type: "entry",
          title: "FDA Regulatory Impact Analysis scraper",
          short: "FDA regulatory scraper", when: "2025", blurb: "Fifteen years of regulatory impact analyses as one dataset.",
          meta: "FDA Office of the Commissioner · 2025",
          text: "A Python scraper that extracts Regulatory Impact Analyses from FDA archives into a fifteen-year dataset, reducing manual lookup time by roughly half.",
          tags: ["Python", "scraping", "public data"] },
        { type: "entry",
          title: "Audit automation and team metrics",
          short: "Audit automation, JPMorgan Chase", when: "Summer 2025", blurb: "Automated access audits, 95 percent faster.",
          meta: "JPMorgan Chase · data governance · Summer 2025",
          text: "Routing rules in Alteryx over Snowflake that automate a manual account-access audit, reducing audit time by 95 percent, and SQL and JQL pipelines over a year of Jira task data feeding a sprint-health dashboard.",
          tags: ["SQL", "Snowflake", "workflow design"] },
      ],
    },
    /* ---------------------------------------------------- */
    {
      id: "contact",
      kanji: "庭",
      romaji: "Niwa",
      title: "Garden",
      subtitle: "Get in touch, or just look at the pond.",
      blocks: [
        { type: "p", text: "Email is the best way to reach me." },
        { type: "links" },
      ],
    },
  ],
};
