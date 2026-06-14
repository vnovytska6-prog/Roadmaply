"use client";

import ResourceCitationCard from "@/components/ResourceCitationCard";
import type { Roadmap } from "@/types/roadmap";
import { useState } from "react";

type RoadmapResultProps = {
  roadmap: Roadmap | null;
  isLoading: boolean;
};

type TabName = "overview" | "roadmap" | "projects" | "resources";

type PhaseStyle = {
  badge: string;
  dot: string;
  line: string;
};

const tabs: { id: TabName; label: string }[] = [
  { id: "overview", label: "Overview" },
  { id: "roadmap", label: "Roadmap" },
  { id: "projects", label: "Projects" },
  { id: "resources", label: "Resources" }
];

const chipStyles = [
  "bg-teal-50 text-teal-800 border-teal-200 dark:bg-teal-500/10 dark:text-teal-200 dark:border-teal-500/20",
  "bg-violet-50 text-violet-800 border-violet-200 dark:bg-violet-500/10 dark:text-violet-200 dark:border-violet-500/20",
  "bg-sky-50 text-sky-800 border-sky-200 dark:bg-sky-500/10 dark:text-sky-200 dark:border-sky-500/20",
  "bg-orange-50 text-orange-800 border-orange-200 dark:bg-orange-500/10 dark:text-orange-200 dark:border-orange-500/20",
  "bg-emerald-50 text-emerald-800 border-emerald-200 dark:bg-emerald-500/10 dark:text-emerald-200 dark:border-emerald-500/20"
];

const phaseStyles: PhaseStyle[] = [
  {
    badge: "bg-teal-50 text-teal-800 border-teal-200 dark:bg-teal-500/10 dark:text-teal-200 dark:border-teal-500/20",
    dot: "bg-teal-600 dark:bg-teal-300",
    line: "from-teal-500 to-sky-500"
  },
  {
    badge: "bg-violet-50 text-violet-800 border-violet-200 dark:bg-violet-500/10 dark:text-violet-200 dark:border-violet-500/20",
    dot: "bg-violet-600 dark:bg-violet-300",
    line: "from-violet-500 to-indigo-500"
  },
  {
    badge: "bg-orange-50 text-orange-800 border-orange-200 dark:bg-orange-500/10 dark:text-orange-200 dark:border-orange-500/20",
    dot: "bg-orange-500 dark:bg-orange-300",
    line: "from-orange-400 to-rose-400"
  }
];

const projectDetails = [
  {
    description: "Turn a realistic student or community problem into a clear case study.",
    reason: "It shows practical skill beyond coursework.",
    difficulty: "Starter",
    proof: "GitHub case study"
  },
  {
    description: "Use your tools to investigate, improve, and explain a result.",
    reason: "It gives you a concrete story for applications.",
    difficulty: "Focused",
    proof: "Dashboard screenshot"
  },
  {
    description: "Create a polished piece that is easy to discuss in interviews.",
    reason: "It proves you can communicate your process.",
    difficulty: "Portfolio",
    proof: "Short write-up"
  }
];

function LoadingState() {
  return (
    <section className="app-panel flex min-h-[32rem] flex-col justify-center p-6">
      <div className="mx-auto h-12 w-12 rounded-2xl bg-gradient-to-br from-slate-950 to-teal-700 p-2 shadow-lg shadow-teal-900/15 dark:from-teal-400 dark:to-violet-400">
        <div className="h-full w-full animate-spin rounded-full border-4 border-white/25 border-t-white dark:border-slate-950/25 dark:border-t-slate-950" />
      </div>
      <p className="mt-5 text-center text-xl font-black text-slate-950 dark:text-white">
        Building your roadmap...
      </p>
      <p className="mx-auto mt-2 max-w-sm text-center text-sm leading-6 text-slate-600 dark:text-slate-300">
        Organizing your skills, projects, and next steps into a plan you can actually follow.
      </p>

      <div className="mt-7 grid gap-3 sm:grid-cols-3">
        {["Skill gaps", "Timeline", "Projects"].map((label) => (
          <div
            key={label}
            className="rounded-2xl border border-slate-200 bg-slate-50 p-4 dark:border-white/10 dark:bg-white/5"
          >
            <p className="text-xs font-black uppercase tracking-wide text-slate-500 dark:text-slate-400">
              {label}
            </p>
            <div className="shimmer mt-4 h-3 rounded-full bg-slate-200 dark:bg-slate-800" />
            <div className="shimmer mt-3 h-3 w-2/3 rounded-full bg-slate-200 dark:bg-slate-800" />
          </div>
        ))}
      </div>
    </section>
  );
}

function EmptyState() {
  return (
    <section className="app-panel min-h-[32rem] p-6">
      <div>
        <p className="text-sm font-bold uppercase tracking-wide text-teal-700 dark:text-teal-300">
          Roadmap preview
        </p>
        <h2 className="mt-2 text-2xl font-black text-slate-950 dark:text-white">
          Your roadmap will appear here
        </h2>
        <p className="mt-3 max-w-xl text-sm leading-6 text-slate-600 dark:text-slate-300">
          Start with your profile and Roadmaply will build a plan you can actually follow.
        </p>
      </div>

      <div className="mt-6 space-y-5">
        <div>
          <p className="text-xs font-black uppercase tracking-wide text-slate-500 dark:text-slate-400">
            Skill gaps
          </p>
          <div className="mt-3 flex flex-wrap gap-2">
            {["Skill gap", "Portfolio proof", "Interview prep"].map((skill) => (
              <span
                key={skill}
                className="rounded-full border border-slate-200 bg-slate-50 px-3 py-2 text-xs font-bold text-slate-500 dark:border-white/10 dark:bg-white/10 dark:text-slate-300"
              >
                {skill}
              </span>
            ))}
          </div>
        </div>

        <div className="grid gap-3 sm:grid-cols-3">
          {["30 days", "60 days", "90 days"].map((label, index) => (
            <div
              key={label}
              className="rounded-2xl border border-slate-200 bg-white p-4 dark:border-white/10 dark:bg-white/5"
            >
              <div className="flex items-center gap-2">
                <span className={`h-2.5 w-2.5 rounded-full ${phaseStyles[index].dot}`} />
                <p className="text-sm font-black text-slate-800 dark:text-slate-100">{label}</p>
              </div>
              <div className={`progress-line mt-4 h-1.5 rounded-full bg-gradient-to-r ${phaseStyles[index].line}`} />
              <div className="mt-4 space-y-2">
                <div className="shimmer h-2 rounded-full bg-slate-100 dark:bg-slate-800" />
                <div className="shimmer h-2 w-2/3 rounded-full bg-slate-100 dark:bg-slate-800" />
              </div>
            </div>
          ))}
        </div>

        <div className="grid gap-3 sm:grid-cols-3">
          {[1, 2, 3].map((item) => (
            <div
              key={item}
              className="rounded-2xl border border-slate-200 bg-slate-50 p-4 dark:border-white/10 dark:bg-white/5"
            >
              <div className="shimmer h-3 w-2/3 rounded-full bg-slate-200 dark:bg-slate-800" />
              <div className="shimmer mt-3 h-2 rounded-full bg-slate-100 dark:bg-slate-800" />
              <div className="shimmer mt-2 h-2 w-4/5 rounded-full bg-slate-100 dark:bg-slate-800" />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function SkillChips({ skills }: { skills: string[] }) {
  return (
    <div className="flex flex-wrap gap-2">
      {skills.map((skill, index) => (
        <span
          key={skill}
          className={`rounded-full border px-3 py-2 text-sm font-bold ${chipStyles[index % chipStyles.length]}`}
        >
          {skill}
        </span>
      ))}
    </div>
  );
}

function OverviewTab({ roadmap }: { roadmap: Roadmap }) {
  return (
    <div className="space-y-4">
      <section className="section-block">
        <p className="text-sm font-bold uppercase tracking-wide text-teal-700 dark:text-teal-300">
          Personalized summary
        </p>
        <p className="mt-3 text-sm leading-6 text-slate-600 dark:text-slate-300">
          {roadmap.profileSummary}
        </p>
      </section>

      <section className="section-block">
        <h3 className="section-title">Skill gaps</h3>
        <div className="mt-3">
          <SkillChips skills={roadmap.skillGaps} />
        </div>
      </section>

      <div className="grid gap-4 lg:grid-cols-[minmax(0,1fr)_17rem]">
        <section className="section-block">
          <h3 className="section-title">Top next actions</h3>
          <div className="mt-4 grid gap-3">
            {roadmap.nextActions.slice(0, 3).map((action, index) => (
              <div
                key={action}
                className="flex gap-3 rounded-2xl border border-slate-100 bg-slate-50 p-3 dark:border-white/10 dark:bg-white/5"
              >
                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-white text-sm font-black text-teal-800 shadow-sm dark:bg-teal-300 dark:text-slate-950">
                  {index + 1}
                </span>
                <p className="pt-1 text-sm font-semibold leading-6 text-slate-700 dark:text-slate-300">
                  {action}
                </p>
              </div>
            ))}
          </div>
        </section>

        <section className="rounded-[1.25rem] border border-slate-200 bg-gradient-to-br from-slate-950 to-teal-900 p-5 text-white shadow-lg shadow-slate-900/10 dark:border-teal-300/30 dark:from-slate-950 dark:to-teal-950 dark:shadow-[0_0_34px_rgba(45,212,191,0.08)]">
          <p className="text-sm font-bold uppercase tracking-wide text-teal-200">
            Readiness snapshot
          </p>
          <div className="mt-4 space-y-4">
            <div>
              <p className="text-3xl font-black">{roadmap.skillGaps.length}</p>
              <p className="text-sm text-slate-200">priority skill gaps</p>
            </div>
            <div className="h-px bg-white/15" />
            <div>
              <p className="text-3xl font-black">{roadmap.portfolioProjects.length}</p>
              <p className="text-sm text-slate-200">project ideas</p>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}

function RoadmapPhase({
  label,
  title,
  goal,
  items,
  style
}: {
  label: string;
  title: string;
  goal: string;
  items: string[];
  style: PhaseStyle;
}) {
  return (
    <article className="lift-card rounded-2xl border border-slate-200 bg-white p-4 dark:border-white/10 dark:bg-white/5">
      <div className="flex items-start gap-3">
        <span className={`mt-1 h-3 w-3 shrink-0 rounded-full ${style.dot}`} />
        <div>
          <span className={`rounded-full border px-2.5 py-1 text-xs font-black ${style.badge}`}>
            {label}
          </span>
          <h4 className="mt-3 text-base font-black text-slate-950 dark:text-white">{title}</h4>
          <p className="mt-1 text-sm leading-6 text-slate-600 dark:text-slate-300">{goal}</p>
        </div>
      </div>
      <div className={`progress-line mt-4 h-1.5 rounded-full bg-gradient-to-r ${style.line}`} />
      <ul className="mt-4 space-y-3">
        {items.slice(0, 3).map((item) => (
          <li key={item} className="flex gap-3 text-sm leading-6 text-slate-700 dark:text-slate-300">
            <span className="mt-1.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-slate-100 text-[0.7rem] font-black text-slate-700 dark:bg-teal-300/20 dark:text-teal-100">
              &#10003;
            </span>
            <span>{item}</span>
          </li>
        ))}
      </ul>
    </article>
  );
}

function RoadmapTab({ roadmap }: { roadmap: Roadmap }) {
  const phases = [
    {
      label: "First 30 days",
      title: "Learn the basics",
      goal: "Build the foundation and create a realistic study rhythm.",
      items: roadmap.plan30Days,
      style: phaseStyles[0]
    },
    {
      label: "Next 60 days",
      title: "Build confidence",
      goal: "Move from practice into feedback, structure, and clearer proof.",
      items: roadmap.plan60Days,
      style: phaseStyles[1]
    },
    {
      label: "Next 90 days",
      title: "Create portfolio proof",
      goal: "Polish your best work and prepare to explain it well.",
      items: roadmap.plan90Days,
      style: phaseStyles[2]
    }
  ];

  return (
    <section className="section-block">
      <div>
        <h3 className="section-title">30 / 60 / 90 day roadmap</h3>
        <p className="mt-1 text-sm text-slate-600 dark:text-slate-300">
          A connected path from learning basics to building proof.
        </p>
      </div>
      <div className="relative mt-5 grid gap-4 xl:grid-cols-3">
        <div className="pointer-events-none absolute left-4 right-4 top-[1.35rem] hidden h-px bg-gradient-to-r from-teal-200 via-violet-200 to-orange-200 dark:from-teal-500/35 dark:via-violet-500/35 dark:to-orange-500/35 xl:block" />
        {phases.map((phase) => (
          <RoadmapPhase
            key={phase.label}
            label={phase.label}
            title={phase.title}
            goal={phase.goal}
            items={phase.items}
            style={phase.style}
          />
        ))}
      </div>
    </section>
  );
}

function ProjectsTab({ roadmap }: { roadmap: Roadmap }) {
  return (
    <section className="section-block">
      <h3 className="section-title">Portfolio projects</h3>
      <div className="mt-4 grid gap-3 md:grid-cols-3">
        {roadmap.portfolioProjects.map((project, index) => {
          const details = projectDetails[index % projectDetails.length];

          return (
            <article
              key={project}
              className="lift-card rounded-2xl border border-slate-200 bg-white p-4 dark:border-white/10 dark:bg-white/5"
            >
              <div className="flex items-center justify-between gap-3">
                <p className="text-xs font-black uppercase tracking-wide text-teal-700 dark:text-teal-300">
                  Project {index + 1}
                </p>
                <span className="rounded-full bg-violet-50 px-2.5 py-1 text-xs font-black text-violet-800 dark:bg-violet-500/10 dark:text-violet-200">
                  {details.difficulty}
                </span>
              </div>
              <h4 className="mt-3 text-base font-black leading-6 text-slate-950 dark:text-white">
                {project}
              </h4>
              <p className="mt-3 text-sm leading-6 text-slate-600 dark:text-slate-300">
                {details.description}
              </p>
              <p className="mt-3 rounded-xl bg-orange-50 px-3 py-2 text-xs font-bold leading-5 text-orange-800 dark:bg-orange-500/10 dark:text-orange-200">
                Why it helps: {details.reason}
              </p>
              <p className="mt-3 text-xs font-bold uppercase tracking-wide text-slate-500 dark:text-slate-400">
                Proof output: {details.proof}
              </p>
            </article>
          );
        })}
      </div>
    </section>
  );
}

function ResourcesTab({ roadmap }: { roadmap: Roadmap }) {
  return (
    <section className="section-block">
      <div>
        <h3 className="section-title">Learning resources</h3>
        <p className="mt-1 text-sm leading-6 text-slate-600 dark:text-slate-300">
          Useful sources that help shape the roadmap and give you places to explore next.
        </p>
      </div>
      <div className="mt-4 grid gap-3 lg:grid-cols-3">
        {roadmap.citations.map((citation) => (
          <ResourceCitationCard key={`${citation.source}-${citation.title}`} citation={citation} />
        ))}
      </div>
    </section>
  );
}

export default function RoadmapResult({ roadmap, isLoading }: RoadmapResultProps) {
  const [activeTab, setActiveTab] = useState<TabName>("overview");

  if (isLoading) {
    return <LoadingState />;
  }

  if (!roadmap) {
    return <EmptyState />;
  }

  return (
    <section className="app-panel p-5">
      <div className="flex flex-col gap-4 border-b border-slate-100 pb-5 dark:border-white/10 lg:flex-row lg:items-start lg:justify-between">
        <div>
          <p className="text-sm font-bold uppercase tracking-wide text-teal-700 dark:text-teal-300">
            Roadmap ready
          </p>
          <h2 className="mt-2 text-2xl font-black text-slate-950 dark:text-white">
            Your personalized roadmap
          </h2>
          <p className="mt-2 max-w-2xl text-sm leading-6 text-slate-600 dark:text-slate-300">
            Review the overview, timeline, project proof, and learning resources in one place.
          </p>
        </div>
      </div>

      <div className="mt-4 flex gap-2 overflow-x-auto rounded-2xl border border-slate-200 bg-slate-50 p-1 dark:border-white/10 dark:bg-white/5">
        {tabs.map((tab) => (
          <button
            key={tab.id}
            type="button"
            onClick={() => setActiveTab(tab.id)}
            className={`rounded-xl px-4 py-2 text-sm font-black transition ${
              activeTab === tab.id
                ? "bg-white text-slate-950 shadow-sm dark:bg-teal-300 dark:text-slate-950"
                : "text-slate-500 hover:text-slate-950 dark:text-slate-300 dark:hover:text-white"
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      <div className="mt-5">
        {activeTab === "overview" ? <OverviewTab roadmap={roadmap} /> : null}
        {activeTab === "roadmap" ? <RoadmapTab roadmap={roadmap} /> : null}
        {activeTab === "projects" ? <ProjectsTab roadmap={roadmap} /> : null}
        {activeTab === "resources" ? <ResourcesTab roadmap={roadmap} /> : null}
      </div>
    </section>
  );
}

