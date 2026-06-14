const features = [
  {
    icon: "01",
    title: "Find your skill gaps",
    description: "Compare your current skills with your target role so you know what to learn next."
  },
  {
    icon: "02",
    title: "Plan the next 90 days",
    description: "Break a big career goal into a practical 30, 60, and 90 day learning path."
  },
  {
    icon: "03",
    title: "Build portfolio proof",
    description: "Get project ideas that help you show progress instead of only listing skills."
  },
  {
    icon: "04",
    title: "Prepare for interviews",
    description: "Turn your projects and learning progress into stories you can explain clearly."
  }
];

export default function FeatureSection() {
  return (
    <section id="features" className="mx-auto w-full max-w-[1240px] scroll-mt-24 px-5 py-10">
      <div className="mb-6 flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="text-sm font-black uppercase tracking-wide text-teal-700 dark:text-teal-300">
            Features
          </p>
          <h2 className="mt-2 text-3xl font-black text-slate-950 dark:text-white">
            More useful than a loose checklist.
          </h2>
        </div>
        <p className="max-w-xl text-sm leading-6 text-slate-600 dark:text-slate-300">
          Roadmaply turns a student profile into organized decisions: what to learn, what to
          build, and what to do next.
        </p>
      </div>

      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
        {features.map((feature) => (
          <article
            key={feature.title}
            className="lift-card rounded-[1.35rem] border border-slate-200 bg-white p-5 shadow-sm dark:border-white/10 dark:bg-white/5"
          >
            <span className="flex h-10 w-10 items-center justify-center rounded-2xl bg-slate-950 text-sm font-black text-white dark:bg-gradient-to-br dark:from-teal-300 dark:to-violet-300 dark:text-slate-950">
              {feature.icon}
            </span>
            <h3 className="mt-5 text-lg font-black text-slate-950 dark:text-white">
              {feature.title}
            </h3>
            <p className="mt-2 text-sm leading-6 text-slate-600 dark:text-slate-300">
              {feature.description}
            </p>
          </article>
        ))}
      </div>
    </section>
  );
}
