import { getLocalKnowledge } from "@/lib/demoKnowledgeBase";
import type { Citation, KnowledgeResult, StudentProfile } from "@/types/roadmap";

function buildQuery(profile: StudentProfile) {
  return [
    `Course or major: ${profile.course}`,
    `Current skills: ${profile.currentSkills}`,
    `Career goal: ${profile.careerGoal}`,
    `Timeline: ${profile.timeline}`,
    `Learning style: ${profile.learningStyle}`,
    profile.notes ? `Notes: ${profile.notes}` : ""
  ]
    .filter(Boolean)
    .join("\n");
}

function mapFoundryResults(data: unknown): Citation[] {
  if (!data || typeof data !== "object") {
    return [];
  }

  const record = data as {
    results?: unknown[];
    value?: unknown[];
    citations?: unknown[];
  };

  const rawItems = record.results ?? record.value ?? record.citations ?? [];

  return rawItems
    .slice(0, 3)
    .map((item) => {
      const result = item as {
        title?: string;
        source?: string;
        url?: string;
        content?: string;
        summary?: string;
      };

      return {
        title: result.title ?? "Knowledge base result",
        source: result.source ?? "Foundry IQ knowledge base",
        url: result.url ?? "#",
        summary: result.summary ?? result.content ?? "Retrieved from the configured knowledge layer."
      };
    })
    .filter((citation) => citation.summary.length > 0);
}

export async function retrieveKnowledge(profile: StudentProfile): Promise<KnowledgeResult> {
  const endpoint = process.env.FOUNDRY_IQ_ENDPOINT;
  const apiKey = process.env.FOUNDRY_IQ_API_KEY;
  const knowledgeBase = process.env.FOUNDRY_IQ_KNOWLEDGE_BASE;

  if (!endpoint || !apiKey || !knowledgeBase) {
    return getLocalKnowledge(profile);
  }

  try {
    const response = await fetch(endpoint, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "api-key": apiKey,
        Authorization: `Bearer ${apiKey}`
      },
      body: JSON.stringify({
        knowledgeBase,
        query: buildQuery(profile),
        topK: 3
      })
    });

    if (!response.ok) {
      return getLocalKnowledge(profile);
    }

    const data = await response.json();
    const citations = mapFoundryResults(data);

    if (citations.length === 0) {
      return getLocalKnowledge(profile);
    }

    return {
      mode: "foundry-iq",
      citations
    };
  } catch {
    return getLocalKnowledge(profile);
  }
}
