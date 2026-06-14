import type { StudentProfile } from "@/types/roadmap";

type ExampleProfileButtonProps = {
  onUseExample: (profile: StudentProfile) => void;
};

export const exampleProfile: StudentProfile = {
  course: "Data Analytics",
  currentSkills: "Excel, basic SQL, Power BI, Python basics",
  careerGoal: "Junior Data Analyst",
  timeline: "6 months",
  learningStyle: "practical projects",
  notes: "I want a plan that helps me build a portfolio before applying for internships."
};

export default function ExampleProfileButton({ onUseExample }: ExampleProfileButtonProps) {
  return (
    <button
      type="button"
      onClick={() => onUseExample(exampleProfile)}
      className="inline-flex items-center justify-center rounded-full border border-slate-200 bg-white px-4 py-2 text-sm font-bold text-slate-700 shadow-sm transition hover:-translate-y-0.5 hover:border-teal-200 hover:text-teal-800 hover:shadow-md dark:border-white/10 dark:bg-white/10 dark:text-white dark:hover:border-teal-300 dark:hover:bg-teal-300/10"
    >
      Use example
    </button>
  );
}
