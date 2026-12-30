import type { Education, Experience } from "@/types/portfolio";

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
      about: "Sobre",
      experience: "Trajetória",
      skills: "Skills",
      projects: "Projetos",
      contact: "Contato",
    },
    hero: { explore: "Explorar", projects: "Ver projetos" },
    about: {
      title: "Sobre mim",
      lead: "Entrei na tecnologia porque gostava de construir coisas. Fiquei porque vi como software e IA podem transformar a maneira de tomar decisões, gerir operações e resolver problemas complexos.",
      bodyPrimary: "Meu objetivo é unir engenharia de software e IA para simplificar o trabalho de quem lida com grandes volumes de informação. Já automatizei o envio de alertas sobre problemas em entregas e desenvolvi agentes de IA que ajudam equipes jurídicas a pesquisar e verificar informações.",
      bodySecondary: "Minha trajetória em Ciência da Computação também me levou à liderança. Na empresa júnior, comecei desenvolvendo aplicações web para clientes e cheguei à vice-presidência, onde coordenei equipes e acompanhei as entregas dos projetos.",
      location: "São Paulo · Brasil",
      portraitAlt: "Retrato de Rayssa Guedes",
      portraitCaptionName: "Rayssa Guedes",
    },
    trajectory: {
      title: "Experiência",
      educationTitle: "Formação",
    },
    skills: {
      title: "Skills",
    },
    projects: {
      title: "Projetos",
    },
    contact: {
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
      about: "About",
      experience: "My path",
      skills: "Skills",
      projects: "Projects",
      contact: "Contact",
    },
    hero: { explore: "Explore", projects: "View projects" },
    about: {
      title: "About me",
      lead: "I started in technology because I liked building things. I stayed because I realized software and AI can change how decisions are made, operations are run and people solve complex problems!",
      bodyPrimary: "My goal is to bring software engineering and AI together to make it easier for people to work with large amounts of information. I’ve automated delivery alerts for logistics teams and built AI agents that help legal teams research and verify information.",
      bodySecondary: "Studying computer science also led me to leadership. At our student-run company, I started out building web applications for clients and went on to serve as vice president, coordinating teams and overseeing project delivery.",
      location: "São Paulo · Brazil",
      portraitAlt: "Portrait of Rayssa Guedes",
      portraitCaptionName: "Rayssa Guedes",
    },
    trajectory: {
      title: "Experience",
      educationTitle: "Education",
    },
    skills: {
      title: "Skills",
    },
    projects: {
      title: "Projects",
    },
    contact: {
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

export const siteEn = {
  languages: ["Portuguese (native)", "Advanced English (C1)"],
} as const;
