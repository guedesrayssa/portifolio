import type { Project } from "@/types/portfolio";

export const projects: readonly Project[] = [
  {
    scene: "playback",
    name: "View Show",
    client: "Grupo Globo (Globoplay)",
    title: { pt: "Plataforma de Observabilidade com IA", en: "AI-Powered Observability Platform" },
    period: { pt: "AGO–OUT 2026", en: "AUG–OCT 2026" },
    description: {
      pt: "Quando vários aparelhos registram falhas de reprodução, o sistema cruza os sinais e sugere o que pode ter causado a interrupção.",
      en: "When devices report playback failures, the system connects the signals and suggests what may have caused the interruption.",
    },
    tags: ["React", "Python", "AWS", "Machine Learning"],
    githubUrl: "https://github.com/guedesrayssa/viewshow-ai-observability",
  },
  {
    scene: "limits",
    name: "PANorama",
    client: "Banco Pan",
    title: { pt: "Modelo de Otimização de Limites de Crédito", en: "Credit Limit Optimization Model" },
    period: { pt: "ABR–JUN 2026", en: "APR–JUN 2026" },
    description: {
      pt: "O modelo distribui o crédito disponível entre clientes de acordo com o risco e a capacidade de pagamento de cada um.",
      en: "The model distributes available credit across customers based on individual risk and ability to repay.",
    },
    tags: ["Python", "React.js", "PostgreSQL", "Docker", "OR-Tools"],
    githubUrl: "https://github.com/guedesrayssa/panorama-credit-optimization",
  },
  {
    scene: "dispatch",
    name: "FireOFF",
    client: "Suzano",
    title: { pt: "Sistema de Otimização de Combate a Incêndios", en: "Wildfire Response Optimization System" },
    period: { pt: "JAN–ABR 2026", en: "JAN–APR 2026" },
    description: {
      pt: "Com vários focos de incêndio ativos, o sistema calcula para onde enviar cada equipe, caminhão e aeronave.",
      en: "When several fires break out at once, the system calculates where to send each crew, truck and aircraft.",
    },
    tags: ["Java", "Spring Boot", "Next.js", "PostgreSQL"],
    githubUrl: "https://github.com/guedesrayssa/fire-off",
  },
  {
    scene: "demand",
    name: "Data SPYce",
    client: "Chilli Beans",
    title: { pt: "Modelo Preditivo para Expansão de Lojas", en: "Predictive Model for Store Expansion" },
    period: { pt: "SET–OUT 2025", en: "SEP–OCT 2025" },
    description: {
      pt: "O modelo identifica padrões nas compras e compara regiões para indicar onde uma nova loja pode ter demanda.",
      en: "The model compares shopping patterns across regions to identify demand for a new store.",
    },
    tags: ["Python", "Machine Learning", "Scikit-learn"],
    githubUrl: "https://github.com/guedesrayssa/data-spyce",
  },
];
