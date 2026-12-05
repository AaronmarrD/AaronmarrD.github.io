/* ==========================================================================
   IAS Final Project Digital Portfolio — Structured Knowledge & Breach Data
   Author: Aaronmar Navarra Dionisio (3BSIT-1, New Era University)
   Sources: Dionisio_Aaronmar_PKS Vault & Case Study Breach Analysis Activity
   ========================================================================== */

const PKS_MODULES = [
  {
    id: "basics",
    number: "01",
    shortTitle: "Cybersecurity Basics",
    title: "01 — Cybersecurity Basics",
    tagline: "Core defensive and offensive foundations, the CIA Triad, and SOC operations.",
    summary:
      "Cybersecurity is protecting computers, networks, and sensitive data from theft, damage, and unauthorized access.",
    blocks: [
      {
        heading: "Red Team vs. Blue Team",
        type: "split",
        columns: [
          {
            label: "Red Team (Offensive Security)",
            tone: "amber",
            items: [
              "Simulate real-world adversary attacks",
              "Try to uncover exploitable weaknesses",
              "Test whether existing defenses can be bypassed"
            ]
          },
          {
            label: "Blue Team (Defensive Security)",
            tone: "cyan",
            items: [
              "Monitor suspicious activity across systems",
              "Improve and harden security gaps",
              "Operate defensive controls like firewalls",
              "Prevent unauthorized access and contain threats"
            ]
          }
        ]
      },
      {
        heading: "The CIA Triad Framework",
        type: "cards",
        cards: [
          {
            title: "Confidentiality",
            desc: "Only authorized people or systems should be able to access sensitive data.",
            examples: ["Access control", "Multi-Factor Authentication (MFA)", "Encryption", "Least privilege"]
          },
          {
            title: "Integrity",
            desc: "Data should remain accurate and must not be modified without authorization.",
            examples: ["Cryptographic hashing", "Checksums", "Digital signatures", "File Integrity Monitoring (FIM)"]
          },
          {
            title: "Availability",
            desc: "Systems and data must remain accessible when authorized users need them.",
            examples: ["Offline & cloud backups", "Redundant hardware", "Load balancing", "DDoS protection"]
          }
        ]
      },
      {
        heading: "Security Operations Center (SOC)",
        type: "list",
        intro: "A SOC serves as the central defensive command team that continuously:",
        items: [
          "Monitors security events across endpoints and networks",
          "Analyzes suspicious activity and telemetry alerts",
          "Identifies active threats and anomalous behavior",
          "Responds rapidly to contain cyber incidents"
        ]
      }
    ],
    reflection:
      "These are foundational concepts that appear in almost every area of cybersecurity, so keeping them structured makes rapid review and real-world mapping effortless.",
    diagrams: [
      {
        src: "assets/pks/red-vs-blue.png",
        alt: "Red Team vs. Blue Team diagram",
        caption: "Red Team vs. Blue Team — Offensive simulation vs. defensive operations"
      },
      {
        src: "assets/pks/cia-triad.png",
        alt: "CIA Triad security framework diagram",
        caption: "The CIA Triad — Confidentiality, Integrity, and Availability"
      }
    ],
    related: ["vapt", "breach", "careers"]
  },
  {
    id: "vapt",
    number: "02",
    shortTitle: "VAPT",
    title: "02 — Vulnerability Assessment & Penetration Testing",
    tagline: "Distinguishing systematic weakness discovery from active exploitability validation.",
    summary:
      "Understanding both scanning workflows and authorized adversarial testing clarifies how organizations prioritize real risk.",
    blocks: [
      {
        heading: "Vulnerability Assessment (VA)",
        type: "list",
        intro: "A systematic review of potential security weaknesses in a system:",
        items: [
          "1. Automated tools scan systems and applications for known vulnerabilities.",
          "2. The scanner generates a structured findings report.",
          "3. The tester manually verifies results—critical because automated tools produce false positives."
        ]
      },
      {
        heading: "Penetration Testing",
        type: "list",
        intro: "An authorized, simulated cyberattack against a target environment to prove whether weaknesses are truly exploitable. It also evaluates:",
        items: [
          "How IT and security staff respond to a live security incident",
          "Whether organizational security policies are actually followed",
          "Whether technical security requirements are properly implemented"
        ]
      },
      {
        heading: "Key Distinction",
        type: "split",
        columns: [
          {
            label: "Vulnerability Assessment",
            tone: "cyan",
            items: [
              "Finds and catalogs possible weaknesses",
              "Breadth-focused across assets",
              "Relies on scanners plus manual triage"
            ]
          },
          {
            label: "Penetration Testing",
            tone: "emerald",
            items: [
              "Actively tests whether weaknesses can be exploited",
              "Depth-focused proof-of-concept chaining",
              "Validates defense-in-depth and incident response"
            ]
          }
        ]
      }
    ],
    reflection:
      "I kept this topic because it highlights the crucial difference between simply spotting a potential flaw and proving how serious and exploitable it actually is—directly tied to roles like Vulnerability Assessor, Penetration Tester, Web App Pentester, and Red Team Operator.",
    diagrams: [
      {
        src: "assets/pks/vulnerability-scanning.png",
        alt: "Vulnerability scanning overview",
        caption: "Vulnerability Scanning — Automated discovery and manual validation"
      },
      {
        src: "assets/pks/penetration-testing.png",
        alt: "Penetration testing overview",
        caption: "Penetration Testing — Authorized simulated exploitation"
      }
    ],
    related: ["basics", "webapp", "careers"]
  },
  {
    id: "cloud",
    number: "03",
    shortTitle: "Cloud & Virtualization",
    title: "03 — Cloud & Virtualization",
    tagline: "Hypervisor architectures, cloud deployment models, CDNs, and CASB governance.",
    summary:
      "Modern IT infrastructure depends on virtualization layers and distributed cloud platforms secured by visibility and access brokers.",
    blocks: [
      {
        heading: "Hypervisors (Type 1 vs. Type 2)",
        type: "split",
        columns: [
          {
            label: "Type 1 Hypervisor (Bare-Metal / Native)",
            tone: "emerald",
            items: [
              "Stack: Hardware → Hypervisor → Virtual OS",
              "Runs directly on physical server hardware",
              "Higher performance & isolation for enterprise workloads"
            ]
          },
          {
            label: "Type 2 Hypervisor (Hosted)",
            tone: "cyan",
            items: [
              "Stack: Hardware → Host OS → Hypervisor → Virtual OS",
              "Runs on top of a conventional host operating system",
              "Ideal for labs, testing, and workstation virtualization"
            ]
          }
        ]
      },
      {
        heading: "Cloud Services, Sync & Content Delivery",
        type: "cards",
        cards: [
          {
            title: "Cloud Storage & Sync",
            desc: "Stores files on cloud-hosted servers accessible via web portals or apps, keeping files synchronized across devices under one account.",
            examples: ["Web portal access", "Cross-device file sync", "Shared tenancy controls"]
          },
          {
            title: "CDN (Content Delivery Network)",
            desc: "Distributes cached assets across globally positioned edge servers, routing users to the nearest node to cut latency and load time.",
            examples: ["Edge caching", "Lower latency", "Traffic absorption"]
          },
          {
            title: "Deployment Models",
            desc: "Environments span Public, Private (organization-managed), Hybrid (private + public), and Community models with Single or Multitenancy.",
            examples: ["Public Cloud", "Private Cloud", "Hybrid Cloud", "Multitenancy"]
          }
        ]
      },
      {
        heading: "CASB (Cloud Access Security Broker)",
        type: "list",
        intro: "A CASB enforces visibility and security policy between enterprise users and cloud service providers:",
        items: [
          "Single Sign-On (SSO) integration",
          "Granular cloud access control",
          "Automated malware scanning on cloud uploads",
          "Continuous user activity monitoring & anomaly logging",
          "Data Loss Prevention (DLP) to reduce unauthorized exfiltration"
        ]
      }
    ],
    reflection:
      "Virtualization and cloud services are ubiquitous in modern IT operations, making these fundamentals essential even outside dedicated cybersecurity roles.",
    diagrams: [
      {
        src: "assets/pks/hypervisors.png",
        alt: "Type 1 and Type 2 Hypervisors diagram",
        caption: "Type 1 (Bare-Metal) vs. Type 2 (Hosted) Hypervisors"
      },
      {
        src: "assets/pks/cloud-deployment-models.png",
        alt: "Cloud Deployment Models diagram",
        caption: "Cloud Deployment Models — Public, Private, Hybrid, and Community"
      },
      {
        src: "assets/pks/casb.png",
        alt: "Cloud Access Security Broker diagram",
        caption: "CASB — Securing cloud access, SSO, and DLP"
      }
    ],
    related: ["basics", "webapp"]
  },
  {
    id: "webapp",
    number: "04",
    shortTitle: "Web App Security",
    title: "04 — Web Application Security",
    tagline: "Securing interactive web apps, transport protocols, ports, and the OWASP Top 10.",
    summary:
      "Web security protects websites, web applications, and APIs from unauthorized access, data disclosure, modification, disruption, or destruction.",
    blocks: [
      {
        heading: "Modern Web Complexity & Protocol Basics",
        type: "split",
        columns: [
          {
            label: "Web Architecture & CIA Mapping",
            tone: "cyan",
            items: [
              "Interactive forms, dynamic backends, real-time updates & JS frameworks expand the attack surface",
              "Confidentiality: keep user/session data hidden from unauthorized access",
              "Integrity: prevent unauthorized tampering of requests or records",
              "Availability: keep services responsive for legitimate users"
            ]
          },
          {
            label: "URLs, Protocols & Ports",
            tone: "amber",
            items: [
              "URL (Uniform Resource Locator) specifies protocol, location, and target resource",
              "Prefer HTTPS (Port 443, encrypted TLS) over plaintext HTTP (Port 80) or FTP",
              "Ports act as virtual doorways for network services"
            ]
          }
        ]
      },
      {
        heading: "OWASP Top 10 & Defensive Controls",
        type: "list",
        intro: "The OWASP Top 10 establishes a shared baseline for web risk awareness and remediation. Core defensive practices include:",
        items: [
          "Enforce Multi-Factor Authentication (MFA) and least-privilege access",
          "Conduct recurring security awareness training for users and developers",
          "Perform regular Vulnerability Assessments and Penetration Testing",
          "Keep web frameworks, servers, and dependencies patched",
          "Apply network segmentation and maintain a tested Incident Response Plan"
        ]
      }
    ],
    reflection:
      "Web applications power nearly every service today, so mastering web security concepts directly supports building websites, administering servers, and testing web vulnerabilities.",
    diagrams: [
      {
        src: "assets/pks/owasp-top-10.png",
        alt: "OWASP Top 10 security checklist diagram",
        caption: "OWASP Top 10 — Baseline checklist for modern web application risks"
      }
    ],
    related: ["basics", "vapt", "breach"]
  },
  {
    id: "breach",
    number: "05",
    shortTitle: "Breach Analysis",
    title: "05 — Breach Analysis",
    tagline: "Applying the CIA Triad and structured incident triage to real Philippine & regional breaches.",
    summary:
      "Evaluating real-world data breaches reveals how missing security controls turn technical gaps into large-scale organizational impact.",
    blocks: [
      {
        heading: "Key Philippine Breach Patterns Studied",
        type: "list",
        intro: "Case highlights analyzed through Confidentiality, Integrity, and Availability:",
        items: [
          "Jollibee Foods Corp. (PH-01): Database exposure affecting ~11M customers (Confidentiality breach).",
          "Acer Philippines (PH-02): Internal employee records leaked on a hacking forum due to weak internal security & monitoring.",
          "InfoStealer Surge (PH-03): Over 315,000 credentials stolen via phishing, malicious downloads, and compromised sites—exposing email, SSO, Active Directory, and internal VPNs.",
          "Government & Education Targeting (PH-04): Government (26.1%) and Education (17.4%) accounted for the highest incident shares.",
          "Gaming Account Crossover (PH-05): ~93,000 Filipino gaming accounts compromised; using corporate emails on personal gaming platforms bridges personal compromises into corporate intrusions."
        ]
      },
      {
        heading: "6-Step Breach Analysis Checklist",
        type: "list",
        intro: "Structured triage questions applied whenever analyzing an incident report:",
        items: [
          "1. What happened (scope, affected entities, and exposed data)?",
          "2. What was the primary attack method or vector?",
          "3. Was Confidentiality compromised?",
          "4. Was Integrity altered or encrypted?",
          "5. Was Availability disrupted?",
          "6. Which missing security control could have prevented or contained the damage?"
        ]
      }
    ],
    reflection:
      "Real incidents make security concepts concrete because I can trace exactly how technical or governance failures harm real people and institutions.",
    diagrams: [
      {
        src: "assets/pks/breach-analysis-table.png",
        alt: "Course breach analysis table using CIA Triad",
        caption: "Southeast Asia Breach Analysis Matrix mapped to the CIA Triad"
      }
    ],
    related: ["basics", "webapp"]
  },
  {
    id: "careers",
    number: "06",
    shortTitle: "Cyber Careers",
    title: "06 — Cybersecurity Careers",
    tagline: "Mapping offensive, defensive, threat intelligence, and DFIR roles to target career paths.",
    summary:
      "Cybersecurity offers high-demand paths spanning vulnerability discovery, ethical exploitation, live SOC defense, and forensic investigation.",
    blocks: [
      {
        heading: "Target Roles of Highest Interest",
        type: "cards",
        cards: [
          {
            title: "Vulnerability Assessor",
            desc: "Scans systems, validates scan findings against false positives, and recommends remediation priorities.",
            examples: ["Asset scanning", "Manual triage", "Patch guidance"]
          },
          {
            title: "Penetration Tester & Web App Pentester",
            desc: "Performs authorized ethical hacking, proof-of-concept testing, and secure-code / web application risk validation.",
            examples: ["OWASP testing", "PoC exploitation", "Secure coding"]
          },
          {
            title: "Red Team Operator & SOC Analyst",
            desc: "Bridges adversary simulation (Red Team) with 24/7 alert triage, incident ticketing, and monitoring defense (SOC).",
            examples: ["Adversary simulation", "Alert triage", "SIEM monitoring"]
          }
        ]
      },
      {
        heading: "Complete 10-Role Landscape in My PKS",
        type: "list",
        intro: "Additional specialized tracks documented for long-term growth:",
        items: [
          "Security Researcher — studies emerging vulnerabilities and exploit mechanics",
          "Threat Hunter — proactively searches networks and endpoints for hidden attacker activity",
          "Malware / Reverse Engineering Analyst — inspects malicious binaries using Python, PowerShell, C++, Assembly, Windows & Linux internals",
          "Digital Forensics & Incident Response (DFIR) — preserves digital evidence, reconstructs timelines, and documents findings",
          "Cyber Threat Intelligence (CTI) Analyst — tracks threat actors, TTPs, and produces actionable intelligence reports"
        ]
      }
    ],
    reflection:
      "Keeping this career map in my PKS connects every lab and framework I learn right now to tangible cybersecurity engineering and analyst roles.",
    diagrams: [
      {
        src: "assets/pks/career-roles-1.png",
        alt: "Cybersecurity career roles overview part 1",
        caption: "Cybersecurity Roles Overview — Offensive & Assessment Tracks"
      },
      {
        src: "assets/pks/career-roles-2.png",
        alt: "Cybersecurity career roles overview part 2",
        caption: "Cybersecurity Roles Overview — SOC, DFIR & Threat Intelligence"
      }
    ],
    related: ["basics", "vapt", "webapp"]
  },
  {
    id: "review",
    number: "07",
    shortTitle: "Quick Review & Index",
    title: "07 — Quick Review & A–Z Term Index",
    tagline: "Rapid-fire cheatsheet across all six domains plus interactive A–Z term navigation.",
    summary:
      "Designed for fast pre-exam recall and instant lookup across every IAS concept in the vault.",
    blocks: [
      {
        heading: "Rapid Recall Summary",
        type: "split",
        columns: [
          {
            label: "Core & Infrastructure",
            tone: "cyan",
            items: [
              "CIA: Confidentiality (auth access), Integrity (unchanged data), Availability (uptime)",
              "Red = Offensive simulation | Blue = Defensive ops | SOC = Monitor & respond",
              "VA = Find weaknesses | Pentest = Prove exploitability",
              "Hypervisor: Type 1 (bare-metal) vs Type 2 (hosted on OS)",
              "CDN = Edge latency reduction | CASB = Cloud access & DLP broker"
            ]
          },
          {
            label: "Web, Breaches & Careers",
            tone: "emerald",
            items: [
              "HTTP (Port 80) plaintext vs HTTPS (Port 443) TLS encrypted",
              "OWASP Top 10 = Common web application vulnerability checklist",
              "Breach Triage: Vector → C / I / A impact → Missing controls",
              "Top Target Tracks: Vulnerability Assessor, Pentester, Web App Pentester, Red Teamer, SOC Analyst"
            ]
          }
        ]
      }
    ],
    reflection:
      "All 25 indexed terms below link directly to their source module for zero-friction review.",
    diagrams: [],
    related: ["basics", "vapt", "cloud", "webapp", "breach", "careers"]
  }
];

const PKS_INDEX = [
  { letter: "A", term: "Availability", module: "basics" },
  { letter: "B", term: "Blue Team", module: "basics" },
  { letter: "B", term: "Breach Analysis", module: "breach" },
  { letter: "C", term: "CASB", module: "cloud" },
  { letter: "C", term: "CDN", module: "cloud" },
  { letter: "C", term: "CIA Triad", module: "basics" },
  { letter: "C", term: "Cloud Storage", module: "cloud" },
  { letter: "C", term: "Confidentiality", module: "basics" },
  { letter: "C", term: "Cybersecurity Careers", module: "careers" },
  { letter: "D", term: "DFIR", module: "careers" },
  { letter: "H", term: "HTTP / HTTPS", module: "webapp" },
  { letter: "H", term: "Hybrid Cloud", module: "cloud" },
  { letter: "H", term: "Hypervisor", module: "cloud" },
  { letter: "I", term: "InfoStealer", module: "breach" },
  { letter: "I", term: "Integrity", module: "basics" },
  { letter: "O", term: "OWASP Top 10", module: "webapp" },
  { letter: "P", term: "Penetration Testing", module: "vapt" },
  { letter: "P", term: "Private Cloud", module: "cloud" },
  { letter: "P", term: "Public Cloud", module: "cloud" },
  { letter: "R", term: "Red Team", module: "basics" },
  { letter: "S", term: "SOC", module: "basics" },
  { letter: "S", term: "Security Analyst", module: "careers" },
  { letter: "S", term: "Security Researcher", module: "careers" },
  { letter: "T", term: "Threat Hunter", module: "careers" },
  { letter: "T", term: "Type 1 & Type 2 Hypervisor", module: "cloud" },
  { letter: "U", term: "URL", module: "webapp" },
  { letter: "V", term: "Vulnerability Assessment", module: "vapt" },
  { letter: "V", term: "Vulnerability Assessor", module: "careers" },
  { letter: "W", term: "Web App Penetration Tester", module: "careers" },
  { letter: "W", term: "Web Application Security", module: "webapp" }
];

const BREACH_CASES = [
  {
    id: "PH-01",
    headline: "Jollibee Foods Corp. Exposes Data of 11M Customers",
    country: "Philippines",
    sector: "Food & Retail",
    vector: "Database Breach",
    cia: { c: true, i: false, a: false },
    summary:
      "In June 2024, Jollibee Foods Corporation confirmed unlawful access to its central data repository affecting ~11M customers across subsidiary brands, exposing names, addresses, phone numbers, emails, birthdates, and senior citizen IDs.",
    controlTakeaway:
      "Enforce zero-trust access controls on centralized data lakes, encrypt PII at rest, and deploy continuous database activity monitoring."
  },
  {
    id: "PH-02",
    headline: "Acer Philippines Employee Data Leaked on Hacking Forum",
    country: "Philippines",
    sector: "Technology",
    vector: "Insider Threat / Poor Security",
    cia: { c: true, i: false, a: false },
    summary:
      "Internal employee records from Acer's Philippine division were exfiltrated and posted on a public hacking forum, attributed to weak internal security controls and insufficient monitoring.",
    controlTakeaway:
      "Strengthen IAM, patch internal endpoints promptly, and monitor egress traffic for abnormal bulk record transfers."
  },
  {
    id: "PH-03",
    headline: "Over 315,000 Credentials Compromised via InfoStealers",
    country: "Philippines",
    sector: "Multiple Sectors",
    vector: "Malware (InfoStealer / SaaS)",
    cia: { c: true, i: false, a: false },
    summary:
      "Viettel Cyber Security reported 315,000+ compromised Philippine credentials in H1 2024 via Stealer-as-a-Service malware, exposing corporate email, SSO platforms, Active Directory, and internal VPNs.",
    controlTakeaway:
      "Enforce phishing-resistant MFA, prohibit plaintext browser password saving on managed endpoints, and deploy EDR."
  },
  {
    id: "PH-04",
    headline: "Government (26.1%) & Education (17.4%) Top Breach Targets",
    country: "Philippines",
    sector: "Government / Education",
    vector: "Multiple / Hacking",
    cia: { c: true, i: false, a: true },
    summary:
      "Government (26.1%) and education (17.4%) led Philippine breach incidents in H1 2024, leaking 660M+ records (>1 TB) after attackers compromised databases, servers, and public websites.",
    controlTakeaway:
      "Prioritize recurring VAPT, web server hardening, network segmentation, and centralized SOC alerting for public-sector databases."
  },
  {
    id: "PH-05",
    headline: "93,000 Filipino Gaming Accounts Compromised in Global Campaign",
    country: "Philippines",
    sector: "Tech / Entertainment",
    vector: "Malware (InfoStealer)",
    cia: { c: true, i: false, a: false },
    summary:
      "Kaspersky identified 93,000 compromised Filipino Steam accounts; ~7% of leaked gaming/community accounts used corporate emails, creating a pivot path for credential stuffing against business networks.",
    controlTakeaway:
      "Ban corporate email reuse on personal services, run dark-web credential monitoring, and enforce unique SSO passwords."
  },
  {
    id: "PH-06",
    headline: "Offline Malware Spreads via Compromised Secure USB Drives",
    country: "Philippines",
    sector: "Government",
    vector: "Supply Chain / USB Worm",
    cia: { c: true, i: true, a: false },
    summary:
      "A 16% surge in offline attacks included trojanized access-management software on government secure USB drives that exfiltrated confidential partitions and spread as a worm across air-gapped systems.",
    controlTakeaway:
      "Verify software integrity with cryptographic signatures, restrict removable media via endpoint policy (Intune), and sanitize media."
  },
  {
    id: "PH-07",
    headline: "Alleged Supreme Court Data Breach Triggers Rapid IR Verification",
    country: "Philippines",
    sector: "Government / Legal",
    vector: "Alleged Hacking (Verified No Breach)",
    cia: { c: false, i: false, a: false },
    summary:
      "Following viral claims of 13,000 exposed JePS records on Aug 28, 2024, the Supreme Court activated its Incident Response Plan and confirmed the same afternoon that no breach occurred.",
    controlTakeaway:
      "Maintain an active Incident Response Plan and forensic audit logs to verify or refute breach claims rapidly and transparently."
  },
  {
    id: "ID-01",
    headline: "Ransomware ('Brain Cipher') Paralyzes Indonesian National Data Center",
    country: "Indonesia",
    sector: "Government",
    vector: "Ransomware (LockBit 3.0 Variant)",
    cia: { c: true, i: true, a: true },
    summary:
      "On June 20, 2024, Brain Cipher ransomware encrypted Indonesia's Temporary National Data Center (PDNS), disrupting 282 agencies including airport immigration and passport services amid inadequate offline backups.",
    controlTakeaway:
      "Maintain immutable, tested offline 3-2-1 backups, harden endpoint defenses against Defender tampering, and segment critical national infrastructure."
  },
  {
    id: "SG-01",
    headline: "Departing Employees Drive 100% of Material Data Loss",
    country: "Singapore",
    sector: "Multiple Sectors",
    vector: "Insider Threat",
    cia: { c: true, i: false, a: false },
    summary:
      "A 2025 Proofpoint CISO survey reported that 100% of material data loss incidents in Singapore over the prior year involved departing employees, highlighting offboarding governance gaps.",
    controlTakeaway:
      "Automate immediate privilege revocation upon resignation, enforce DLP egress rules, and audit pre-departure file transfers."
  },
  {
    id: "SG-02",
    headline: "Law Firm Shook Lin & Bok Targeted by Ransomware",
    country: "Singapore",
    sector: "Legal / Professional Services",
    vector: "Ransomware",
    cia: { c: true, i: true, a: true },
    summary:
      "In 2024, Singapore law firm Shook Lin & Bok suffered a high-impact ransomware attack encrypting internal systems, underscoring high-value targeting of confidential legal firms.",
    controlTakeaway:
      "Deploy MFA across all remote access, isolate domain controllers, monitor lateral movement in SIEM, and rehearse ransomware playbooks."
  },
  {
    id: "SEA-01",
    headline: "China-Linked Group UNC6384 Targets Diplomats with PlugX",
    country: "Southeast Asia",
    sector: "Government / Diplomatic",
    vector: "Wi-Fi MitM / Fileless Espionage (SOGU.SEC)",
    cia: { c: true, i: false, a: false },
    summary:
      "Google Threat Intelligence Group uncovered UNC6384 compromising Wi-Fi networks to perform MitM traffic hijacking and deliver a memory-resident PlugX backdoor (SOGU.SEC) disguised as an Adobe plug-in.",
    controlTakeaway:
      "Require always-on enterprise VPN on untrusted Wi-Fi, enforce strict TLS/HSTS, and monitor memory-resident threats via EDR."
  }
];
