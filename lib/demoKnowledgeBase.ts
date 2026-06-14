import type { Citation, KnowledgeResult, StudentProfile } from "@/types/roadmap";

type KnowledgeItem = Citation & {
  tags: string[];
};

const demoKnowledgeItems: KnowledgeItem[] = [
  {
    title: "O*NET Online career profiles",
    source: "O*NET Online",
    url: "https://www.onetonline.org/",
    summary:
      "Career profiles list common tasks, skills, tools, and work activities for many job roles.",
    tags: ["career", "skills", "job", "analyst", "software", "cybersecurity", "interview"]
  },
  {
    title: "Microsoft Learn training modules",
    source: "Microsoft Learn",
    url: "https://learn.microsoft.com/training/",
    summary:
      "Free learning paths and modules for technical skills such as Azure, Power BI, GitHub, data, and app development.",
    tags: ["microsoft", "azure", "power bi", "data", "software", "cloud", "projects"]
  },
  {
    title: "CareerOneStop skill matcher and career exploration",
    source: "CareerOneStop",
    url: "https://www.careeronestop.org/",
    summary:
      "Student-friendly career exploration resources for comparing skills, training, resumes, and interview preparation.",
    tags: ["career", "student", "resume", "interview", "skills", "training"]
  },
  {
    title: "freeCodeCamp project-based learning",
    source: "freeCodeCamp",
    url: "https://www.freecodecamp.org/learn/",
    summary:
      "Hands-on coding courses and projects that help learners build portfolio evidence while practicing technical skills.",
    tags: ["software", "web", "python", "projects", "portfolio", "practice"]
  },
  {
    title: "Kaggle Learn micro-courses",
    source: "Kaggle Learn",
    url: "https://www.kaggle.com/learn",
    summary:
      "Short practical lessons for Python, data cleaning, machine learning, SQL, and data visualization.",
    tags: ["data", "analytics", "python", "sql", "machine learning", "portfolio"]
  }
];

export function getLocalKnowledge(profile: StudentProfile): KnowledgeResult {
  const query = [
    profile.course,
    profile.currentSkills,
    profile.careerGoal,
    profile.learningStyle,
    profile.notes
  ]
    .join(" ")
    .toLowerCase();

  const scoredItems = demoKnowledgeItems
    .map((item) => {
      const score = item.tags.reduce((total, tag) => {
        return query.includes(tag) ? total + 1 : total;
      }, 0);

      return { item, score };
    })
    .sort((a, b) => b.score - a.score);

  const citations = scoredItems.slice(0, 3).map(({ item }) => ({
    title: item.title,
    source: item.source,
    url: item.url,
    summary: item.summary
  }));

  return {
    mode: "local-demo",
    citations
  };
}
