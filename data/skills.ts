import type { SkillGroup } from "@/types/portfolio";

export const skillGroups: readonly SkillGroup[] = [
  {
    title: "Frontend",
    subtitle: "A fachada",
    items: ["React.js", "Next.js", "TypeScript", "JavaScript"],
  },
  {
    title: "Backend",
    subtitle: "O alicerce",
    items: [
      "Python",
      "Java",
      "Node.js",
      "Spring Boot",
      "FastAPI",
      "PostgreSQL",
      "Docker",
    ],
  },
  {
    title: "IA e Dados",
    subtitle: "Inteligência aplicada",
    items: ["Agentes de IA", "Machine Learning", "IA Generativa", "SQL", "AWS", "Databricks", "n8n"],
  },
] as const;
