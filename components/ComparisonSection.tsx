const comparisons = [
  {
    title: "Generic AI chat",
    description: "Broad advice that can be hard to turn into weekly action."
  },
  {
    title: "Job boards",
    description: "Listings and requirements without a personal study plan."
  },
  {
    title: "Roadmaply",
    description: "Skill gaps, timeline, portfolio projects, interview prep, and next actions."
  }
];

export default function ComparisonSection() {
  return (
    <section className="mx-auto w-full max-w-[1240px] px-5 py-10">
      <div className="rounded-[1.8rem] border border-slate-200 bg-white p-6 shadow-soft dark:border-white/10 dark:bg-white/5 lg:p-8">
        <div className="mb-6">
          <p className="text-sm font-black uppercase tracking-wide text-violet-700 dark:text-violet-300">
            Why Roadmaply feels different
          </p>
          <h2 className="mt-2 text-3xl font-black text-slate-950 dark:text-white">
            It turns advice into a workspace.
          </h2>
        </div>

        <div className="grid gap-4 md:grid-cols-3">
          {comparisons.map((item, index) => (
            <article
              key={item.title}
              className={`rounded-2xl border p-5 ${
                index === 2
                  ? "border-teal-200 bg-teal-50 dark:border-teal-300/40 dark:bg-teal-400/10 dark:shadow-[0_0_34px_rgba(45,212,191,0.08)]"
                  : "border-slate-200 bg-slate-50 dark:border-white/10 dark:bg-white/5"
              }`}
            >
              <p className="text-lg font-black text-slate-950 dark:text-white">{item.title}</p>
              <p className="mt-2 text-sm leading-6 text-slate-600 dark:text-slate-300">
                {item.description}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
