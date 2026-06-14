const steps = [
  {
    title: "Share your starting point",
    description: "Add your course, skills, goal, timeline, learning style, and notes."
  },
  {
    title: "Get a focused roadmap",
    description: "Roadmaply organizes your plan into skill gaps, phases, and next actions."
  },
  {
    title: "Build portfolio proof",
    description: "Use the project ideas and prep steps to show visible progress."
  }
];

export default function ReasoningSteps() {
  return (
    <section id="how-it-works" className="mx-auto w-full max-w-[1240px] scroll-mt-24 px-5 py-10">
      <div className="grid gap-8 rounded-[1.8rem] border border-slate-200 bg-white p-6 shadow-soft dark:border-white/10 dark:bg-white/5 lg:grid-cols-[0.8fr_1.2fr] lg:p-8">
        <div>
          <p className="text-sm font-black uppercase tracking-wide text-teal-700 dark:text-teal-300">
            How Roadmaply works
          </p>
          <h2 className="mt-2 text-3xl font-black text-slate-950 dark:text-white">
            A clearer path from goal to progress.
          </h2>
          <p className="mt-4 text-sm leading-7 text-slate-600 dark:text-slate-300">
            Roadmaply is designed to use trusted learning resources so recommendations can be
            grounded in useful material.
          </p>
        </div>

        <div className="grid gap-3 sm:grid-cols-3">
          {steps.map((step, index) => (
            <article
              key={step.title}
              className="lift-card rounded-2xl border border-slate-200 bg-slate-50/80 p-4 dark:border-white/10 dark:bg-slate-950/70"
            >
              <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-slate-950 text-sm font-black text-white dark:bg-gradient-to-br dark:from-teal-300 dark:to-violet-300 dark:text-slate-950">
                {index + 1}
              </span>
              <h3 className="mt-4 text-base font-black text-slate-950 dark:text-white">
                {step.title}
              </h3>
              <p className="mt-2 text-sm leading-6 text-slate-600 dark:text-slate-300">
                {step.description}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
