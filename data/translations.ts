import type { Education, Experience, Maxim, Principle, Project } from "@/types/portfolio";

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
      experience: "Trajetória",
      skills: "Skills",
      projects: "Projetos",
      principles: "Princípios",
      contact: "Contato",
    },
    hero: { explore: "Explorar", projects: "Ver projetos" },
    about: {
      title: "Sobre mim",
      lead: "Entrei na tecnologia porque gostava de construir coisas. Fiquei porque vi como software e IA podem transformar a maneira de tomar decisões, gerir operações e resolver problemas complexos.",
      bodyPrimary: "Meu objetivo é unir engenharia de software e IA para simplificar o trabalho de quem lida com grandes volumes de informação. Já automatizei o envio de alertas sobre problemas em entregas e desenvolvi agentes de IA que ajudam equipes jurídicas a pesquisar e verificar informações.",
      bodySecondary: "Minha trajetória em Ciência da Computação também me levou à liderança. Na empresa júnior, comecei desenvolvendo aplicações web para clientes e cheguei à vice-presidência, onde coordenei equipes e acompanhei as entregas dos projetos.",
      education: "Ciência da Computação · Inteli",
      educationLabel: "Formação",
      focus: "Software · IA aplicada",
      focusLabel: "Foco",
      location: "São Paulo · Brasil",
      locationLabel: "Base",
      portraitAlt: "Retrato de Rayssa Guedes",
      portraitCaptionPrefix: "Retrato de",
      portraitCaptionStruck: "Dorian Gray",
      portraitCaptionName: "Rayssa Guedes",
    },
    trajectory: {
      eyebrow: "Crônicas de uma trajetória",
      title: "Experiência",
      educationEyebrow: "Formação e vida acadêmica",
      educationTitle: "Formação",
    },
    skills: {
      title: "Skills",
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
      title: "Vamos conversar?",
      intro: "Tem um projeto em mente? Me conte o que está tentando resolver.",
      name: "Nome",
      email: "E-mail",
      subject: "Assunto",
      message: "Mensagem",
      submit: "Abrir no e-mail",
      defaultSubject: "Contato pelo portfólio",
      greeting: "Olá, Rayssa!",
      from: "De",
    },
    footer: {
      memento: "Memento Mori",
      mementoGloss: "Lembre-se de que o tempo é finito — construa o que merece durar.",
      copyright: "© 2026 Rayssa Guedes. Todos os direitos reservados.",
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
      experience: "My path",
      skills: "Skills",
      projects: "Projects",
      principles: "Principles",
      contact: "Contact",
    },
    hero: { explore: "Explore", projects: "View projects" },
    about: {
      title: "About me",
      lead: "I started in technology because I liked building things. I stayed because I realized software and AI can change how decisions are made, operations are run and people solve complex problems!",
      bodyPrimary: "My goal is to bring software engineering and AI together to make it easier for people to work with large amounts of information. I’ve automated delivery alerts for logistics teams and built AI agents that help legal teams research and verify information.",
      bodySecondary: "Studying computer science also led me to leadership. At our student-run company, I started out building web applications for clients and went on to serve as vice president, coordinating teams and overseeing project delivery.",
      education: "Computer Science · Inteli",
      educationLabel: "Education",
      focus: "Software · applied AI",
      focusLabel: "Focus",
      location: "São Paulo · Brazil",
      locationLabel: "Based in",
      portraitAlt: "Portrait of Rayssa Guedes",
      portraitCaptionPrefix: "Portrait of",
      portraitCaptionStruck: "Dorian Gray",
      portraitCaptionName: "Rayssa Guedes",
    },
    trajectory: {
      eyebrow: "Chronicles of a journey",
      title: "Experience",
      educationEyebrow: "Education and academic life",
      educationTitle: "Education",
    },
    skills: {
      title: "Skills",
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
      title: "Get in touch",
      intro: "Have a project in mind? Tell me what you’re trying to solve.",
      name: "Name",
      email: "Email",
      subject: "Subject",
      message: "Message",
      submit: "Open in email",
      defaultSubject: "Portfolio inquiry",
      greeting: "Hi, Rayssa!",
      from: "From",
    },
    footer: {
      memento: "Memento Mori",
      mementoGloss: "Remember that time is finite — build what deserves to last.",
      copyright: "© 2026 Rayssa Guedes. All rights reserved.",
    },
  },
} as const;

export const experiencesEn: readonly Experience[] = [
  {
    "company": "Banco Safra",
    "title": "AI & data science internship",
    "period": "Jul – Aug 2026",
    "bullets": [
      "I worked on AI agents that help legal teams research and verify information. I traced where the agents lost context and changed how they stored conversation history.",
      "The history files became 40% smaller while retaining the information the team needed."
    ]
  },
  {
    "company": "Compra Agora · Unilever",
    "title": "Logistics automation internship",
    "period": "Jan – Feb 2026",
    "bullets": [
      "When a delivery was damaged or returned, drivers relied on the operations team to route each case. I built a WhatsApp workflow that classified reports and notified the right team.",
      "Drivers and the operations team were able to communicate 60% faster."
    ]
  },
  {
    "company": "Inteli Júnior",
    "title": "From software developer to vice president",
    "period": "Since Feb 2025",
    "bullets": [
      "I started by building web applications for clients of a student-run technology company. As vice president, I coordinated department leads and tracked client projects across a team of more than 60 people.",
      "In three months, the team earned over R$125,000 in revenue, more than twice its annual target."
    ]
  }
];

export const educationEn: readonly Education[] = [
  {
    "institution": "Inteli · Instituto de Tecnologia e Liderança",
    "degree": "Computer Science",
    "period": "2025 — 2028 (expected)",
    "note": "Full scholarship",
    "bullets": [
      "Every ten weeks, my team takes on a problem proposed by a company. We start by talking to the people who will use the system and finish by demonstrating what we built.",
      "I also took part in student groups focused on cybersecurity and consulting."
    ]
  },
  {
    "institution": "UFABC · Universidade Federal do ABC",
    "degree": "Science and Technology",
    "period": "2023 — 2024",
    "bullets": [
      "I started university in an interdisciplinary program and discovered I wanted to focus on computing. I left UFABC when I received a full scholarship to study at Inteli."
    ]
  }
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
