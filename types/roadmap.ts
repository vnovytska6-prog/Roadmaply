export type StudentProfile = {
  course: string;
  currentSkills: string;
  careerGoal: string;
  timeline: string;
  learningStyle: string;
  notes?: string;
};

export type Citation = {
  title: string;
  source: string;
  url: string;
  summary: string;
};

export type Roadmap = {
  profileSummary: string;
  skillGaps: string[];
  plan30Days: string[];
  plan60Days: string[];
  plan90Days: string[];
  portfolioProjects: string[];
  interviewPrep: string[];
  nextActions: string[];
  citations: Citation[];
  generationMode: "demo" | "openai" | "azure-openai";
  knowledgeMode: "local-demo" | "foundry-iq";
  disclaimer: string;
};

export type KnowledgeResult = {
  mode: "local-demo" | "foundry-iq";
  citations: Citation[];
};
