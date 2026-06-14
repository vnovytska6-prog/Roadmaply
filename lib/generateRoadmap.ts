import { retrieveKnowledge } from "@/lib/foundryIq";
import type { Citation, KnowledgeResult, Roadmap, StudentProfile } from "@/types/roadmap";

const disclaimer =
  "This is guidance only. Students should verify important career or education decisions.";

function splitSkills(skills: string) {
  return skills
    .split(/,|\n/)
    .map((skill) => skill.trim())
    .filter(Boolean);
}

function chooseTargetSkills(profile: StudentProfile) {
  const goal = `${profile.careerGoal} ${profile.course}`.toLowerCase();

  if (goal.includes("data") || goal.includes("analyst")) {
    return ["SQL", "data cleaning", "statistics", "dashboard storytelling", "portfolio case studies"];
  }

  if (goal.includes("software") || goal.includes("developer") || goal.includes("web")) {
    return ["Git", "TypeScript", "API basics", "testing", "deployed portfolio projects"];
  }

  if (goal.includes("cyber")) {
    return ["networking basics", "Linux", "security tools", "risk analysis", "incident writeups"];
  }

  if (goal.includes("design") || goal.includes("ux")) {
    return ["user research", "wireframing", "accessibility", "case studies", "portfolio presentation"];
  }

  return ["role research", "core tools", "project practice", "communication", "portfolio evidence"];
}

function findSkillGaps(profile: StudentProfile) {
  const currentSkills = splitSkills(profile.currentSkills).join(" ").toLowerCase();
  const targetSkills = chooseTargetSkills(profile);

  return targetSkills.filter((skill) => !currentSkills.includes(skill.toLowerCase()));
}

function buildMockRoadmap(
  profile: StudentProfile,
  knowledge: KnowledgeResult,
  generationMode: Roadmap["generationMode"] = "demo"
): Roadmap {
  const skillGaps = findSkillGaps(profile);
  const strongestSkills = splitSkills(profile.currentSkills).slice(0, 3).join(", ");
  const learningStyle = profile.learningStyle || "practical learning";

  return {
    profileSummary: `${profile.course} student aiming for ${profile.careerGoal} in ${profile.timeline}. Current strengths include ${strongestSkills || "early beginner skills"}. The plan focuses on ${learningStyle} and portfolio evidence.`,
    skillGaps:
      skillGaps.length > 0
        ? skillGaps
        : ["You already listed many relevant basics, so the main gap is showing them through polished projects."],
    plan30Days: [
      `Review 3 job descriptions for ${profile.careerGoal} and highlight repeated skills.`,
      `Pick two missing skills from the gap list and study them for 4 focused sessions each week.`,
      `Create one small practice task that connects your ${profile.course} background to the career goal.`,
      "Save notes, screenshots, and links because they can become portfolio material later."
    ],
    plan60Days: [
      "Build a guided project using a realistic dataset, brief, or case scenario.",
      "Ask a classmate, mentor, or online community for feedback on the project direction.",
      "Update your resume with skills you can explain clearly, not just tools you have tried once.",
      "Practice explaining your project in 60 seconds using the problem, action, result format."
    ],
    plan90Days: [
      "Turn the best project into a clean portfolio case study with goal, process, screenshots, and outcome.",
      "Create two smaller supporting projects that show different strengths.",
      "Prepare interview stories about learning, debugging, teamwork, and tradeoffs.",
      `Apply to a small batch of internships, student roles, or entry-level ${profile.careerGoal} opportunities.`
    ],
    portfolioProjects: [
      `${profile.careerGoal} starter project based on a real student or community problem.`,
      `Before-and-after improvement project that shows how your ${profile.course} knowledge helps decision making.`,
      "A short portfolio case study that includes research, build steps, final result, and reflection."
    ],
    interviewPrep: [
      "Prepare a simple answer for why this career goal fits your course and interests.",
      "Practice explaining each portfolio project without reading notes.",
      "Make a list of 8 common role-specific questions and answer them out loud.",
      "Write two STAR stories about learning something difficult and finishing a project."
    ],
    nextActions: [
      "Choose one skill gap to work on this week.",
      "Create a project folder and write a short project brief.",
      "Bookmark the cited resources and use them to validate the roadmap.",
      "Schedule two 45-minute study blocks before the end of the week."
    ],
    citations: knowledge.citations,
    generationMode,
    knowledgeMode: knowledge.mode,
    disclaimer
  };
}

function buildPrompt(profile: StudentProfile, citations: Citation[]) {
  return `You are StudyPath Planner, a student career and study planning agent.

Return only valid JSON that matches this shape:
{
  "profileSummary": "short paragraph",
  "skillGaps": ["gap"],
  "plan30Days": ["step"],
  "plan60Days": ["step"],
  "plan90Days": ["step"],
  "portfolioProjects": ["idea"],
  "interviewPrep": ["step"],
  "nextActions": ["action"]
}

Student profile:
- Course or major: ${profile.course}
- Current skills: ${profile.currentSkills}
- Career goal: ${profile.careerGoal}
- Timeline: ${profile.timeline}
- Learning style: ${profile.learningStyle}
- Notes: ${profile.notes || "None"}

Knowledge citations to use as grounding:
${citations.map((citation, index) => `${index + 1}. ${citation.title} - ${citation.summary}`).join("\n")}

Keep the answer practical, student-friendly, and realistic for a hackathon MVP.`;
}

function parseJsonFromText(text: string) {
  const start = text.indexOf("{");
  const end = text.lastIndexOf("}");

  if (start === -1 || end === -1) {
    throw new Error("No JSON object found in AI response.");
  }

  return JSON.parse(text.slice(start, end + 1));
}

function completeRoadmap(
  partial: Partial<Roadmap>,
  profile: StudentProfile,
  knowledge: KnowledgeResult,
  generationMode: Roadmap["generationMode"]
): Roadmap {
  const fallback = buildMockRoadmap(profile, knowledge, generationMode);

  return {
    profileSummary: partial.profileSummary ?? fallback.profileSummary,
    skillGaps: partial.skillGaps?.length ? partial.skillGaps : fallback.skillGaps,
    plan30Days: partial.plan30Days?.length ? partial.plan30Days : fallback.plan30Days,
    plan60Days: partial.plan60Days?.length ? partial.plan60Days : fallback.plan60Days,
    plan90Days: partial.plan90Days?.length ? partial.plan90Days : fallback.plan90Days,
    portfolioProjects: partial.portfolioProjects?.length
      ? partial.portfolioProjects
      : fallback.portfolioProjects,
    interviewPrep: partial.interviewPrep?.length ? partial.interviewPrep : fallback.interviewPrep,
    nextActions: partial.nextActions?.length ? partial.nextActions : fallback.nextActions,
    citations: knowledge.citations,
    generationMode,
    knowledgeMode: knowledge.mode,
    disclaimer
  };
}

async function generateWithOpenAI(profile: StudentProfile, knowledge: KnowledgeResult) {
  const apiKey = process.env.OPENAI_API_KEY;

  if (!apiKey) {
    return null;
  }

  const response = await fetch("https://api.openai.com/v1/chat/completions", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${apiKey}`
    },
    body: JSON.stringify({
      model: process.env.OPENAI_MODEL || "gpt-4o-mini",
      messages: [{ role: "user", content: buildPrompt(profile, knowledge.citations) }],
      temperature: 0.4
    })
  });

  if (!response.ok) {
    return null;
  }

  const data = await response.json();
  const content = data.choices?.[0]?.message?.content;

  if (!content) {
    return null;
  }

  return completeRoadmap(parseJsonFromText(content), profile, knowledge, "openai");
}

async function generateWithAzureOpenAI(profile: StudentProfile, knowledge: KnowledgeResult) {
  const endpoint = process.env.AZURE_OPENAI_ENDPOINT;
  const apiKey = process.env.AZURE_OPENAI_API_KEY;
  const deployment = process.env.AZURE_OPENAI_DEPLOYMENT;

  if (!endpoint || !apiKey || !deployment) {
    return null;
  }

  const apiVersion = process.env.AZURE_OPENAI_API_VERSION || "2024-10-21";
  const url = `${endpoint.replace(/\/$/, "")}/openai/deployments/${deployment}/chat/completions?api-version=${apiVersion}`;

  const response = await fetch(url, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "api-key": apiKey
    },
    body: JSON.stringify({
      messages: [{ role: "user", content: buildPrompt(profile, knowledge.citations) }],
      temperature: 0.4
    })
  });

  if (!response.ok) {
    return null;
  }

  const data = await response.json();
  const content = data.choices?.[0]?.message?.content;

  if (!content) {
    return null;
  }

  return completeRoadmap(parseJsonFromText(content), profile, knowledge, "azure-openai");
}

export async function generateRoadmap(profile: StudentProfile): Promise<Roadmap> {
  const knowledge = await retrieveKnowledge(profile);

  try {
    const azureRoadmap = await generateWithAzureOpenAI(profile, knowledge);
    if (azureRoadmap) {
      return azureRoadmap;
    }

    const openAiRoadmap = await generateWithOpenAI(profile, knowledge);
    if (openAiRoadmap) {
      return openAiRoadmap;
    }
  } catch {
    return buildMockRoadmap(profile, knowledge);
  }

  return buildMockRoadmap(profile, knowledge);
}
