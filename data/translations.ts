import type { Education, Experience, Maxim, Principle, Project, SkillGroup } from "@/types/portfolio";

export const copy = {
  pt: {
    a11y: {
      skipContent: "Pular para o conteúdo",
      goHome: "Ir para o início",
      backToTop: "Voltar ao topo",
      primaryNav: "Navegação principal",
      openMenu: "Abrir menu",
      closeMenu: "Fechar menu",
      socialProfiles: "Perfis sociais",
    },
    nav: {
      home: "Início",
      about: "Sobre",
      experience: "Experiência",
      skills: "Habilidades",
      projects: "Projetos",
      principles: "Princípios",
      contact: "Contato",
    },
    hero: { explore: "Explorar", projects: "Ver projetos" },
    about: {
      title: "Sobre mim",
      bodyPrimary:
        "Sou engenheira de software e IA e estudante de Ciência da Computação no Inteli. Desenvolvo aplicações de ponta a ponta que unem dados, modelos e interfaces — da observabilidade do Globoplay a sistemas de decisão para crédito.",
      bodySecondary:
        "No Banco Safra, trabalhei na confiabilidade e memória de agentes de IA e ajudei a reduzir em 40% o tamanho dos arquivos de histórico. Como vice-presidente da Inteli Júnior, também lidero pessoas e projetos de tecnologia.",
      education: "Ciência da Computação · Inteli",
      educationLabel: "Formação",
      focus: "Software · IA aplicada",
      focusLabel: "Foco",
      location: "São Paulo · Brasil",
      locationLabel: "Base",
      portraitAlt: "Retrato de Rayssa Guedes França",
      portraitCaptionPrefix: "Retrato de",
      portraitCaptionStruck: "Dorian Gray",
      portraitCaptionName: "Rayssa Guedes",
    },
    trajectory: {
      eyebrow: "Crônicas de uma trajetória",
      title: "Experiência",
      educationEyebrow: "Formação e vida acadêmica",
      educationTitle: "Estudos",
    },
    skills: {
      title: "Fundamentos",
      quote:
        "The strength of the structure lies in the integrity of its base; mastery is but logic applied with discipline.",
      manifesto: "Manifesto de engenharia",
    },
    projects: {
      eyebrow: "Trabalhos escolhidos",
      title: "Projetos",
      coverAlt: "Capa do projeto",
      code: "Código",
      profile: "Perfil",
      cta: "Ver mais no GitHub",
      githubLabel: "Abrir no GitHub",
      carousel: "Projetos, um por vez",
      previous: "Projeto anterior",
      next: "Próximo projeto",
      goTo: "Ir para o projeto",
      position: "Projeto",
    },
    principle: {
      eyebrow: "Máximas",
      quote: "“Toda boa estrutura começa por uma pergunta bem feita.”",
    },
    contact: {
      eyebrow: "Correspondência",
      title: "Vamos construir.",
      intro: "Um problema relevante, um produto ambicioso ou uma boa conversa sobre tecnologia.",
      name: "Nome",
      email: "E-mail",
      subject: "Assunto",
      message: "Mensagem",
      submit: "Enviar mensagem",
      defaultSubject: "Contato pelo portfólio",
      greeting: "Olá, Rayssa!",
      from: "De",
    },
    footer: {
      memento: "Memento Mori",
      mementoGloss: "Lembre-se de que o tempo é finito — construa o que merece durar.",
      copyright: "© 2026 Rayssa Guedes França. Todos os direitos reservados.",
    },
  },
  en: {
    a11y: {
      skipContent: "Skip to content",
      goHome: "Go to home",
      backToTop: "Back to top",
      primaryNav: "Primary navigation",
      openMenu: "Open menu",
      closeMenu: "Close menu",
      socialProfiles: "Social profiles",
    },
    nav: {
      home: "Home",
      about: "About",
      experience: "Experience",
      skills: "Skills",
      projects: "Projects",
      principles: "Principles",
      contact: "Contact",
    },
    hero: { explore: "Explore", projects: "View projects" },
    about: {
      title: "About me",
      bodyPrimary:
        "I am a software and AI engineer studying Computer Science at Inteli. I build end-to-end applications that connect data, models and interfaces — from Globoplay observability to credit decision systems.",
      bodySecondary:
        "At Banco Safra, I worked on the reliability and memory of AI agents and helped reduce conversation-history file sizes by 40%. As vice president of Inteli Júnior, I also lead people and technology projects.",
      education: "Computer Science · Inteli",
      educationLabel: "Education",
      focus: "Software · applied AI",
      focusLabel: "Focus",
      location: "São Paulo · Brazil",
      locationLabel: "Based in",
      portraitAlt: "Portrait of Rayssa Guedes França",
      portraitCaptionPrefix: "Portrait of",
      portraitCaptionStruck: "Dorian Gray",
      portraitCaptionName: "Rayssa Guedes",
    },
    trajectory: {
      eyebrow: "Chronicles of a journey",
      title: "Experience",
      educationEyebrow: "Education and academic life",
      educationTitle: "Studies",
    },
    skills: {
      title: "Foundations",
      quote:
        "The strength of the structure lies in the integrity of its base; mastery is but logic applied with discipline.",
      manifesto: "Engineering manifesto",
    },
    projects: {
      eyebrow: "Selected work",
      title: "Projects",
      coverAlt: "Project cover",
      code: "Code",
      profile: "Profile",
      cta: "View more on GitHub",
      githubLabel: "Open on GitHub",
      carousel: "Projects, one at a time",
      previous: "Previous project",
      next: "Next project",
      goTo: "Go to project",
      position: "Project",
    },
    principle: {
      eyebrow: "Maxims",
      quote: "“Every good structure begins with a well-framed question.”",
    },
    contact: {
      eyebrow: "Correspondence",
      title: "Let’s build.",
      intro: "A meaningful problem, an ambitious product, or a good conversation about technology.",
      name: "Name",
      email: "Email",
      subject: "Subject",
      message: "Message",
      submit: "Send message",
      defaultSubject: "Portfolio inquiry",
      greeting: "Hi, Rayssa!",
      from: "From",
    },
    footer: {
      memento: "Memento Mori",
      mementoGloss: "Remember that time is finite — build what deserves to last.",
      copyright: "© 2026 Rayssa Guedes França. All rights reserved.",
    },
  },
} as const;

export const experiencesEn: readonly Experience[] = [
  {
    title: "Winter Internship — AI & Data Science",
    company: "Banco Safra",
    period: "JUL 2026 — AUG 2026",
    bullets: [
      "Improved two AI ecosystems with more than 18 agents each, used for research, investigation, asset validation, and credit-recovery workflows.",
      "Analyzed usage and identified reliability bottlenecks and context loss, refining prompts, safety guardrails, and memory optimization.",
      "Refined conversation-history storage for scalability, reducing file size by 40% without losing essential information.",
    ],
    tags: ["AI", "LLMs", "Python", "Prompt Engineering"],
  },
  {
    title: "Summer Internship — Supply Chain & Automation",
    company: "Compra Agora (Unilever)",
    period: "JAN 2026 — FEB 2026",
    bullets: [
      "Developed a logistics control tower to monitor damages and returns, integrated with a WhatsApp chatbot.",
      "Built automated workflows in n8n and business rules in JavaScript, using SQL and Databricks to manage states, SLAs, and the escalation of critical incidents.",
      "Eliminated manual triage and increased communication speed between drivers and the operations center by 60%.",
    ],
    tags: ["n8n", "JavaScript", "SQL", "Databricks"],
  },
  {
    title: "Vice President",
    company: "Inteli Júnior",
    period: "DEC 2025 — PRESENT",
    bullets: [
      "Served as vice president of a junior enterprise with 60+ members, coordinating Technology, Business, People, and client delivery.",
      "Led strategic planning, governance, metrics, and technology project management — reaching 201.6% of the annual target and BRL 128K in revenue in three months.",
      "Previously Software Engineer (Feb–Dec 2025), developing full-stack web platforms with React.js and JavaScript.",
    ],
    tags: ["Management", "React.js", "JavaScript"],
  },
];

export const educationEn: readonly Education[] = [
  {
    institution: "Inteli — Institute of Technology and Leadership",
    degree: "Computer Science",
    period: "JAN 2025 — DEC 2028",
    note: "Full scholarship",
    bullets: [
      "Project-Based Learning (PBL): 16 projects across the degree, built with companies such as Mars, Chilli Beans, Copel, Suzano, Banco PAN and Rede Globo.",
      "Student organisations: Vice President of Inteli Júnior, plus EchoSec, the cybersecurity society, and the Inteli Consulting Society.",
    ],
  },
  {
    institution: "UFABC — Federal University of ABC",
    degree: "BSc in Science and Technology",
    period: "APR 2023 — DEC 2024",
    bullets: [
      "Where my journey in Computing began, before transferring to Inteli on a full scholarship.",
    ],
  },
];

export const skillGroupsEn: readonly SkillGroup[] = [
  { title: "Frontend", subtitle: "The façade", items: ["React.js", "Next.js", "TypeScript", "JavaScript"] },
  {
    title: "Backend",
    subtitle: "The foundation",
    items: ["Python", "Java", "Node.js", "Spring Boot", "FastAPI", "PostgreSQL", "Docker"],
  },
  { title: "AI & Data", subtitle: "Applied intelligence", items: ["AI Agents", "Machine Learning", "Generative AI", "SQL", "AWS", "Databricks", "n8n"] },
];

export const projectsEn: readonly Project[] = [
  {
    title: "AI-Powered Observability Platform",
    client: "Grupo Globo (Globoplay)",
    period: "AUG–OCT 2026",
    description:
      "Globoplay observability platform combining anomaly detection, Random Forest forecasting, and generative AI to formulate evidence-based root-cause hypotheses for human review.",
    tags: ["React", "Python", "AWS", "Machine Learning"],
    cover: "/projects/telemetria-globoplay.jpg",
    accent: "slate",
    githubUrl: "https://github.com/guedesrayssa/viewshow-ai-observability",
  },
  {
    title: "Credit Limit Optimization Model",
    client: "Banco Pan",
    period: "APR–JUN 2026",
    description:
      "Linear programming model to optimize pre-approved credit limits, balancing profitability, risk, and business constraints. Simplex-based solver, validated with OR-Tools across more than 2.8 million records.",
    tags: ["Python", "React.js", "PostgreSQL", "Docker", "OR-Tools"],
    cover: "/projects/otimizacao-credito-pan.jpg",
    accent: "bronze",
    githubUrl: "https://github.com/guedesrayssa/panorama-credit-optimization",
  },
  {
    title: "Wildfire Response Optimization System",
    client: "Suzano",
    period: "JAN–APR 2026",
    description:
      "Resource-allocation system for wildfire response, modeled with graphs and minimum-cost flow algorithms (SSP and Network Simplex). Equivalence to the optimal solution validated with Google OR-Tools across 640 scenarios.",
    tags: ["Java", "Spring Boot", "Next.js", "PostgreSQL"],
    cover: "/projects/combate-incendios-suzano.jpg",
    accent: "ember",
    githubUrl: "https://github.com/guedesrayssa/fire-off",
  },
  {
    title: "Predictive Model for Store Expansion",
    client: "Chilli Beans",
    period: "SEP–OCT 2025",
    description:
      "Predictive model for store expansion and product-mix planning, with a Python pipeline using K-Means, KNN, and Random Forest, evaluated through accuracy, precision, recall, F1 score, and cross-validation.",
    tags: ["Python", "Machine Learning", "Scikit-learn"],
    cover: "/projects/expansao-lojas-chilli-beans.jpg",
    accent: "olive",
    githubUrl: "https://github.com/guedesrayssa/data-spyce",
  },
];

export const principlesEn: readonly Principle[] = [
  {
    title: "Purpose-driven engineering",
    body: "I build technology to solve tangible business problems. My projects grew out of real challenges from companies such as Globo, Banco Pan, and Suzano, where every technical decision had to deliver measurable impact.",
  },
  {
    title: "Clarity as a discipline",
    body: "I favor readable, structured, scalable code over clever solutions no one can maintain. Clarity is an engineering discipline: it reduces noise, improves collaboration, and supports product evolution.",
  },
  {
    title: "Evidence before opinion",
    body: "Before defending an idea, I look for evidence. Metrics, validation, and experimentation guide my decisions and help turn hypotheses into reliable solutions.",
  },
];

export const maximsEn: readonly Maxim[] = [
  {
    title: "Summum Bonum",
    translation: "The highest good",
    body: "Clarity over cleverness. Readable, structured, scalable code is the only kind of excellence that survives both time and the team.",
  },
  {
    title: "Premeditatio Malorum",
    translation: "The premeditation of evils",
    body: "Before defending an idea, look for the evidence that breaks it. Metrics, validation and experiments turn a hypothesis into a reliable system.",
  },
  {
    title: "Amor Fati",
    translation: "Love of fate",
    body: "Accepting the hard problem as a necessary part of the work. Blurred requirements, hostile legacy, short deadlines — that is where engineering actually happens.",
  },
];

export const siteEn = {
  location: "São Paulo, SP",
  languages: ["Portuguese (native)", "Advanced English (C1)"],
} as const;
