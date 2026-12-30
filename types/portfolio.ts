export type Experience = {
  title: string;
  company: string;
  period: string;
  bullets: readonly string[];
};

export type SkillGroup = {
  title: string;
  items: readonly string[];
};

export type Education = {
  institution: string;
  degree: string;
  period: string;
  note?: string;
  bullets: readonly string[];
};

export type Locale = "pt" | "en";
type LocalizedText = Record<Locale, string>;

export type Project = {
  scene: "playback" | "limits" | "dispatch" | "demand";
  name: string;
  title: LocalizedText;
  client: string;
  period: LocalizedText;
  description: LocalizedText;
  tags: readonly string[];
  githubUrl: string;
};
