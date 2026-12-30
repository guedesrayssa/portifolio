import type { Locale, SkillGroup } from "@/types/portfolio";

export function skillGroups(locale: Locale): readonly SkillGroup[] {
  const en = locale === "en";
  return [
    {
      title: "Frontend",
      items: ["React.js", "Next.js", "TypeScript", "JavaScript", "Tailwind CSS", "D3.js"],
    },
    {
      title: "Backend",
      items: ["Python", "Java", "Node.js", "Express", "Spring Boot", "FastAPI", en ? "REST APIs" : "APIs REST"],
    },
    {
      title: en ? "AI" : "IA",
      items: [
        en ? "AI Agents" : "Agentes de IA",
        en ? "Generative AI" : "IA Generativa",
        "Machine Learning",
        "Scikit-learn",
        "Random Forest",
        "K-Means",
        "KNN",
      ],
    },
    {
      title: en ? "Data" : "Dados",
      items: ["SQL", "PostgreSQL", "Databricks", "DynamoDB", "Redis", "Supabase"],
    },
    {
      title: "Cloud",
      items: ["AWS", "Lambda", "EC2", "API Gateway", "IoT Core", "Docker"],
    },
    {
      title: en ? "Automation" : "Automação",
      items: ["n8n", "MQTT", "Celery"],
    },
  ];
}
