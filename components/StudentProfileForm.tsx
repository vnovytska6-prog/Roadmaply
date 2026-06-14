"use client";

import ExampleProfileButton from "@/components/ExampleProfileButton";
import type { StudentProfile } from "@/types/roadmap";

type StudentProfileFormProps = {
  profile: StudentProfile;
  isLoading: boolean;
  error: string;
  onChange: (profile: StudentProfile) => void;
  onSubmit: () => void;
};

const timelineOptions = ["3 months", "6 months", "9 months", "1 year"];
const learningStyleOptions = [
  "practical projects",
  "short lessons",
  "reading and notes",
  "video tutorials",
  "mentor feedback"
];

function FieldLabel({ children }: { children: string }) {
  return <span className="mb-2 block text-sm font-bold text-slate-800 dark:text-slate-200">{children}</span>;
}

export default function StudentProfileForm({
  profile,
  isLoading,
  error,
  onChange,
  onSubmit
}: StudentProfileFormProps) {
  function updateField(field: keyof StudentProfile, value: string) {
    onChange({
      ...profile,
      [field]: value
    });
  }

  return (
    <section className="app-panel p-5">
      <div className="flex flex-col gap-3 border-b border-slate-100 pb-5 dark:border-slate-800 sm:flex-row sm:items-start sm:justify-between">
        <div>
          <p className="text-sm font-black uppercase tracking-wide text-teal-700 dark:text-teal-300">
            Your starting point
          </p>
          <h2 className="mt-1 text-2xl font-black text-slate-950 dark:text-white">
            Tell Roadmaply a few details
          </h2>
          <p className="mt-2 text-sm leading-6 text-slate-600 dark:text-slate-300">
            The plan fits your current level, goal, timeline, and learning style.
          </p>
        </div>
        <ExampleProfileButton onUseExample={onChange} />
      </div>

      <form
        className="mt-5 space-y-4"
        onSubmit={(event) => {
          event.preventDefault();
          onSubmit();
        }}
      >
        <label className="block">
          <FieldLabel>Course or major</FieldLabel>
          <input
            value={profile.course}
            onChange={(event) => updateField("course", event.target.value)}
            placeholder="Computer Science, Business, Data Analytics..."
            className="input-surface text-sm"
          />
        </label>

        <label className="block">
          <FieldLabel>Current skills</FieldLabel>
          <textarea
            value={profile.currentSkills}
            onChange={(event) => updateField("currentSkills", event.target.value)}
            placeholder="Excel, basic SQL, Python basics..."
            rows={3}
            className="input-surface resize-none text-sm"
          />
        </label>

        <label className="block">
          <FieldLabel>Career goal</FieldLabel>
          <input
            value={profile.careerGoal}
            onChange={(event) => updateField("careerGoal", event.target.value)}
            placeholder="Junior Data Analyst, Frontend Developer..."
            className="input-surface text-sm"
          />
        </label>

        <div className="grid gap-4 sm:grid-cols-2">
          <label className="block">
            <FieldLabel>Timeline</FieldLabel>
            <select
              value={profile.timeline}
              onChange={(event) => updateField("timeline", event.target.value)}
              className="input-surface appearance-none text-sm"
            >
              <option value="">Choose timeline</option>
              {timelineOptions.map((option) => (
                <option key={option} value={option}>
                  {option}
                </option>
              ))}
            </select>
          </label>

          <label className="block">
            <FieldLabel>Learning style</FieldLabel>
            <select
              value={profile.learningStyle}
              onChange={(event) => updateField("learningStyle", event.target.value)}
              className="input-surface appearance-none text-sm"
            >
              <option value="">Choose style</option>
              {learningStyleOptions.map((option) => (
                <option key={option} value={option}>
                  {option}
                </option>
              ))}
            </select>
          </label>
        </div>

        <label className="block">
          <FieldLabel>Notes</FieldLabel>
          <textarea
            value={profile.notes ?? ""}
            onChange={(event) => updateField("notes", event.target.value)}
            placeholder="Anything Roadmaply should consider?"
            rows={3}
            className="input-surface resize-none text-sm"
          />
        </label>

        {error ? (
          <p className="rounded-2xl border border-red-200 bg-red-50 px-3 py-2 text-sm font-semibold text-red-700 dark:border-red-500/25 dark:bg-red-500/10 dark:text-red-200">
            {error}
          </p>
        ) : null}

        <button
          type="submit"
          disabled={isLoading}
          className="group w-full rounded-2xl bg-gradient-to-r from-slate-950 to-teal-800 px-4 py-3.5 text-sm font-black text-white shadow-lg shadow-teal-900/15 transition hover:-translate-y-0.5 hover:shadow-xl disabled:cursor-not-allowed disabled:from-slate-400 disabled:to-slate-400 dark:from-teal-400 dark:to-violet-400 dark:text-slate-950"
        >
          <span className="inline-flex items-center gap-2">
            {isLoading ? "Building your roadmap" : "Generate roadmap"}
            {isLoading ? (
              <span className="inline-flex gap-1" aria-hidden="true">
                <span className="h-1.5 w-1.5 animate-bounce rounded-full bg-current [animation-delay:-0.2s]" />
                <span className="h-1.5 w-1.5 animate-bounce rounded-full bg-current [animation-delay:-0.1s]" />
                <span className="h-1.5 w-1.5 animate-bounce rounded-full bg-current" />
              </span>
            ) : (
              <span className="transition group-hover:translate-x-1" aria-hidden="true">
                &#8594;
              </span>
            )}
          </span>
        </button>
      </form>
    </section>
  );
}
