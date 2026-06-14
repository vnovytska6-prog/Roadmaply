import type { Citation } from "@/types/roadmap";

type ResourceCitationCardProps = {
  citation: Citation;
};

export default function ResourceCitationCard({ citation }: ResourceCitationCardProps) {
  return (
    <a
      href={citation.url}
      target="_blank"
      rel="noreferrer"
      className="lift-card block rounded-2xl border border-slate-200 bg-white p-4 shadow-sm transition hover:border-teal-300 dark:border-white/10 dark:bg-white/5 dark:hover:border-teal-300/50"
    >
      <p className="text-sm font-black text-slate-950 dark:text-white">{citation.title}</p>
      <p className="mt-1 text-xs font-bold uppercase tracking-wide text-teal-700 dark:text-teal-300">
        {citation.source}
      </p>
      <p className="mt-3 text-sm leading-6 text-slate-600 dark:text-slate-300">{citation.summary}</p>
    </a>
  );
}
