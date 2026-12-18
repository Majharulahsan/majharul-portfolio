export interface Certification {
  title: string;
  issuer: string;
  status: string;
  verifyUrl?: string;
}

export interface Project {
  title: string;
  subtitle: string;
  status?: string;
  tags: string[];
  description: string;
  highlights?: string[];
  githubUrl?: string;
}

export interface SkillGroup {
  category: string;
  items: string[];
}

export const PROFILE = {
  name: "Majharul Ahsan",
  role: "Aspiring SOC Analyst",
  tagline: "Defensive Security · Network Traffic & Log Analysis",
  location: "Dhaka, Bangladesh",
  email: "hiradbz@gmail.com",
  phone: "+880 1921482432",
  github: "https://github.com/Majharulahsan",
  linkedin: "", // Add your LinkedIn URL here later
  summary:
    "Final-semester B.Sc. CSE student seeking an entry-level SOC Analyst role in defensive security. Google Cybersecurity Professional Certificate holder, currently preparing for the Cisco CyberOps Associate (200-201 CBROPS) exam. Hands-on lab experience in network traffic analysis (Wireshark, tcpdump), intrusion detection (Snort, Security Onion), Linux and Windows security, and log analysis. Thesis research on machine-learning-based network intrusion detection.",
};

export const CERTIFICATIONS: Certification[] = [
  {
    title: "Google Cybersecurity Professional Certificate",
    issuer: "Google (Coursera)",
    status: "Verified",
    verifyUrl:
      "https://www.coursera.org/account/accomplishments/professional-cert/certificate/IDVD7MCQ9HWT",
  },
  {
    title: "Cisco CyberOps Associate (200-201 CBROPS)",
    issuer: "Cisco",
    status: "In progress — exam preparation",
  },
  {
    title: "National Skill Certificate-I in Computer Operation (NTVQF Level-I)",
    issuer: "BTEB",
    status: "Verified",
    verifyUrl:
      "https://btebcbt.gov.bd/Utility/certified_list_anytext?search=14158235022000389&btnSearch=Search",
  },
];

export const SKILL_GROUPS: SkillGroup[] = [
  {
    category: "Tools & Labs",
    items: [
      "Wireshark",
      "tcpdump",
      "Snort",
      "Security Onion",
      "Sguil",
      "Kibana",
      "Metasploitable",
      "VMware",
      "Regex",
    ],
  },
  {
    category: "Security Concepts",
    items: [
      "Network Security Monitoring",
      "Log Analysis",
      "Vulnerability Assessment (CVSS)",
      "Threat Intelligence",
      "Access Control",
      "Cryptography",
      "Endpoint Protection",
    ],
  },
  {
    category: "Systems & Networking",
    items: [
      "Cisco IOS CLI",
      "Packet Tracer",
      "TCP/IP & OSI Model",
      "Subnetting",
      "VLANs",
      "OSPF",
      "Linux (Ubuntu, Kali)",
      "Windows Log Analysis",
    ],
  },
  {
    category: "Development & AI Tools",
    items: [
      "Python",
      "Laravel (PHP)",
      "Flutter (Dart)",
      "SQL (MySQL)",
      "Firebase",
      "GitHub",
    ],
  },
];

export const PROJECTS: Project[] = [
  {
    title: "ML-Based Network Intrusion Detection",
    subtitle: "Undergraduate Thesis · NSL-KDD, CICIDS2017",
    status: "In Progress",
    tags: ["Python", "Scikit-Learn", "XGBoost", "Random Forest", "NSL-KDD", "CICIDS2017"],
    description:
      "Compares classical ML baselines with a proposed hybrid of mutual-information feature selection and stacked Random Forest/XGBoost ensembles for binary and five-class intrusion detection under class imbalance. Multi-seed evaluation on NSL-KDD (official KDDTest+ split) and CICIDS2017.",
  },
  {
    title: "PPE Compliance Monitoring System",
    subtitle: "Computer Vision Web App · AI-assisted",
    tags: ["Python", "Streamlit", "YOLO", "CSV Reporting"],
    description:
      "Streamlit web app that uses a YOLO model to detect Personal Protective Equipment (PPE) in images, videos, and live camera feeds, with automated violation logging and daily CSV reports.",
  },
  {
    title: "Pet Paradise",
    subtitle: "E-Commerce Platform · AI-assisted",
    tags: ["Laravel", "PHP", "Firebase", "MySQL"],
    description:
      "Pet-shop e-commerce site featuring product search, shopping cart, guest and registered-user checkout, Firebase authentication, and an admin panel for managing products and user roles.",
  },
  {
    title: "BuildX",
    subtitle: "PC-Component Builder App · AI-assisted",
    tags: ["Flutter", "Dart", "Firebase"],
    description:
      "Cross-platform PC-component builder application with category browsing, search, real-time cart totals, Firebase login, and admin product management.",
  },
];

export const EDUCATION = [
  {
    degree: "B.Sc. in Computer Science and Engineering",
    institution: "Shanto-Mariam University of Creative Technology",
    period: "Expected 2027 · 8th semester (final)",
  },
  {
    degree: "Higher Secondary Certificate (HSC), Science",
    institution: "Duaripara Government College, Dhaka",
    period: "Session 2020–2021 · GPA 4.33 / 5.00",
  },
];
