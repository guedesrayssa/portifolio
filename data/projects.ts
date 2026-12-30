import type { Project } from "@/types/portfolio";

export const projects: readonly Project[] = [
  {
    title: "Plataforma de Observabilidade com IA",
    client: "Grupo Globo (Globoplay)",
    period: "AGO–OUT 2026",
    description:
      "Plataforma de observabilidade do Globoplay que combina detecção de anomalias, previsão com Random Forest e IA generativa para formular hipóteses de causa-raiz com evidências e revisão humana.",
    tags: ["React", "Python", "AWS", "Machine Learning"],
    cover: "/projects/telemetria-globoplay.jpg",
    accent: "slate",
    githubUrl: "https://github.com/guedesrayssa/viewshow-ai-observability",
  },
  {
    title: "Modelo de Otimização de Limites de Crédito",
    client: "Banco Pan",
    period: "ABR–JUN 2026",
    description:
      "Modelo de programação linear para otimização de limites pré-aprovados de crédito, considerando rentabilidade, risco e restrições de negócio. Solver baseado em Simplex, validado com OR-Tools em mais de 2,8 milhões de registros.",
    tags: ["Python", "React.js", "PostgreSQL", "Docker", "OR-Tools"],
    cover: "/projects/otimizacao-credito-pan.jpg",
    accent: "bronze",
    githubUrl: "https://github.com/guedesrayssa/panorama-credit-optimization",
  },
  {
    title: "Sistema de Otimização de Combate a Incêndios",
    client: "Suzano",
    period: "JAN–ABR 2026",
    description:
      "Sistema de alocação de recursos no combate a incêndios florestais, modelado com grafos e algoritmos de fluxo de custo mínimo (SSP e Network Simplex). Equivalência à solução ótima validada com Google OR-Tools em 640 cenários.",
    tags: ["Java", "Spring Boot", "Next.js", "PostgreSQL"],
    cover: "/projects/combate-incendios-suzano.jpg",
    accent: "ember",
    githubUrl: "https://github.com/guedesrayssa/fire-off",
  },
  {
    title: "Modelo Preditivo para Expansão de Lojas",
    client: "Chilli Beans",
    period: "SET–OUT 2025",
    description:
      "Modelo preditivo para expansão de lojas e definição de mix de produtos, com pipeline em Python usando K-Means, KNN e Random Forest, avaliado por acurácia, precisão, recall, F1-score e validação cruzada.",
    tags: ["Python", "Machine Learning", "Scikit-learn"],
    cover: "/projects/expansao-lojas-chilli-beans.jpg",
    accent: "olive",
    githubUrl: "https://github.com/guedesrayssa/data-spyce",
  },
] as const;
