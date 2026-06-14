"use client";

import { exampleProfile } from "@/components/ExampleProfileButton";
import type { StudentProfile } from "@/types/roadmap";
import { useEffect, useState } from "react";

type HeaderProps = {
  onUseExample: (profile: StudentProfile) => void;
};

function LogoMark() {
  return (
    <span className="relative flex h-9 w-9 items-center justify-center rounded-2xl bg-gradient-to-br from-teal-500 to-violet-600 shadow-lg shadow-teal-700/20">
      <span className="absolute h-4 w-4 rounded-full border-2 border-white/90" />
      <span className="absolute h-1.5 w-5 translate-x-1 rotate-45 rounded-full bg-white" />
    </span>
  );
}

function ThemeToggle() {
  const [theme, setTheme] = useState<"light" | "dark">("light");

  useEffect(() => {
    const savedTheme = window.localStorage.getItem("roadmaply-theme");
    const prefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
    const startingTheme = savedTheme === "dark" || (!savedTheme && prefersDark) ? "dark" : "light";

    setTheme(startingTheme);
    document.documentElement.classList.toggle("dark", startingTheme === "dark");
  }, []);

  function toggleTheme() {
    const nextTheme = theme === "dark" ? "light" : "dark";
    setTheme(nextTheme);
    document.documentElement.classList.toggle("dark", nextTheme === "dark");
    window.localStorage.setItem("roadmaply-theme", nextTheme);
  }

  return (
    <button
      type="button"
      onClick={toggleTheme}
      aria-label="Toggle color theme"
      className="flex h-10 w-10 items-center justify-center rounded-full border border-slate-200 bg-white text-sm font-black text-slate-700 shadow-sm transition hover:-translate-y-0.5 hover:border-teal-200 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100"
    >
      {theme === "dark" ? <span>&#9790;</span> : <span>&#9728;</span>}
    </button>
  );
}

function ProductMockup() {
  const phases = [
    ["30", "Learn basics"],
    ["60", "Build confidence"],
    ["90", "Show proof"]
  ];

  return (
    <div className="relative">
      <div className="absolute -inset-6 rounded-[2rem] bg-gradient-to-br from-teal-300/35 via-violet-300/30 to-sky-300/30 blur-3xl dark:from-teal-400/30 dark:via-violet-500/25 dark:to-sky-400/15" />
      <div className="hero-mockup relative rounded-[1.7rem] border border-white/80 bg-white/90 p-4 shadow-2xl shadow-slate-900/10 backdrop-blur dark:border-white/15 dark:bg-slate-950/90 dark:shadow-black/40">
        <div className="flex items-center gap-2 border-b border-slate-100 pb-3 dark:border-white/10">
          <span className="h-2.5 w-2.5 rounded-full bg-rose-400" />
          <span className="h-2.5 w-2.5 rounded-full bg-orange-300" />
          <span className="h-2.5 w-2.5 rounded-full bg-emerald-400" />
          <span className="ml-auto rounded-full bg-slate-100 px-3 py-1 text-xs font-bold text-slate-500 dark:bg-white/10 dark:text-slate-200">
            roadmaply.app
          </span>
        </div>

        <div className="mt-4 rounded-2xl border border-slate-100 bg-slate-50 p-4 dark:border-white/10 dark:bg-white/5">
          <p className="text-xs font-bold uppercase tracking-wide text-teal-700 dark:text-teal-300">
            Career goal
          </p>
          <p className="mt-1 text-lg font-black text-slate-950 dark:text-white">
            Junior Data Analyst
          </p>
          <div className="mt-3 flex flex-wrap gap-2">
            {["SQL", "Dashboards", "Case study"].map((skill) => (
              <span
                key={skill}
                className="rounded-full border border-slate-200 bg-white px-3 py-1 text-xs font-bold text-slate-700 dark:border-white/10 dark:bg-slate-900 dark:text-slate-100"
              >
                {skill}
              </span>
            ))}
          </div>
        </div>

        <div className="mt-4 grid gap-3 sm:grid-cols-3">
          {phases.map(([day, label], index) => (
            <div
              key={day}
              className="rounded-2xl border border-slate-100 bg-white p-3 dark:border-white/10 dark:bg-white/5"
            >
              <div className="flex items-center justify-between">
                <p className="text-lg font-black text-slate-950 dark:text-white">{day}</p>
                <span className="h-2 w-2 rounded-full bg-teal-500" />
              </div>
              <p className="mt-1 text-xs font-semibold text-slate-600 dark:text-slate-300">
                {label}
              </p>
              <div className="progress-line mt-3 h-1.5 rounded-full bg-gradient-to-r from-teal-400 to-violet-400" />
            </div>
          ))}
        </div>

        <div className="mt-4 grid gap-3 sm:grid-cols-2">
          {["Dashboard case study", "Interview story bank"].map((project) => (
            <div
              key={project}
              className="rounded-2xl border border-slate-100 bg-white p-3 dark:border-white/10 dark:bg-white/5"
            >
              <p className="text-sm font-black text-slate-900 dark:text-white">{project}</p>
              <p className="mt-1 text-xs leading-5 text-slate-500 dark:text-slate-400">
                Portfolio proof
              </p>
            </div>
          ))}
        </div>

        <div className="absolute -right-4 bottom-8 hidden w-48 rounded-2xl border border-teal-100 bg-white p-3 shadow-xl shadow-teal-900/10 dark:border-teal-300/30 dark:bg-slate-950 sm:block">
          <p className="text-xs font-bold uppercase tracking-wide text-teal-700 dark:text-teal-300">
            Resource
          </p>
          <p className="mt-1 text-sm font-black text-slate-950 dark:text-white">
            Trusted learning guide
          </p>
        </div>
      </div>
    </div>
  );
}

export default function Header({ onUseExample }: HeaderProps) {
  return (
    <header id="product" className="mx-auto w-full max-w-[1240px] px-5 pb-10 pt-5">
      <nav className="fixed left-1/2 top-4 z-30 flex w-[calc(100%-2.5rem)] max-w-[1240px] -translate-x-1/2 items-center justify-between rounded-full border border-white/80 bg-white/90 px-4 py-3 shadow-sm backdrop-blur-xl transition-colors duration-300 dark:border-white/15 dark:bg-slate-950/90">
        <a href="#product" className="flex items-center gap-3">
          <LogoMark />
          <span className="text-lg font-black text-slate-950 dark:text-white">Roadmaply</span>
        </a>

        <div className="hidden items-center gap-6 text-sm font-bold text-slate-600 dark:text-slate-200 lg:flex">
          <a className="transition hover:text-teal-700 dark:hover:text-teal-300" href="#product">
            Product
          </a>
          <a className="transition hover:text-teal-700 dark:hover:text-teal-300" href="#how-it-works">
            How it works
          </a>
          <a className="transition hover:text-teal-700 dark:hover:text-teal-300" href="#features">
            Features
          </a>
          <button
            type="button"
            onClick={() => onUseExample(exampleProfile)}
            className="transition hover:text-teal-700 dark:hover:text-teal-300"
          >
            Try example
          </button>
        </div>

        <div className="flex items-center gap-2">
          <ThemeToggle />
          <a
            className="hidden rounded-full bg-slate-950 px-4 py-2 text-sm font-black text-white shadow-lg shadow-slate-900/10 transition hover:-translate-y-0.5 hover:bg-teal-800 dark:bg-white dark:text-slate-950 dark:hover:bg-teal-100 sm:inline-flex"
            href="#planner"
          >
            Get roadmap
          </a>
        </div>
      </nav>

      <section className="grid gap-10 py-16 lg:grid-cols-[minmax(0,0.9fr)_minmax(22rem,0.78fr)] lg:items-center">
        <div>
          <p className="inline-flex rounded-full border border-teal-100 bg-teal-50 px-4 py-2 text-sm font-black text-teal-800 dark:border-teal-500/20 dark:bg-teal-500/10 dark:text-teal-200">
            AI study roadmap builder
          </p>
          <h1 className="mt-5 max-w-3xl text-4xl font-black tracking-normal text-slate-950 dark:text-white sm:text-5xl lg:text-6xl">
            Turn career goals into clear study roadmaps.
          </h1>
          <p className="mt-5 max-w-2xl text-lg leading-8 text-slate-600 dark:text-slate-300">
            Roadmaply helps students plan what to learn next, what to build, and how to show
            progress with confidence.
          </p>
          <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:items-center">
            <a
              href="#planner"
              className="inline-flex items-center justify-center rounded-full bg-gradient-to-r from-slate-950 to-teal-800 px-6 py-3 text-sm font-black text-white shadow-lg shadow-teal-900/15 transition hover:-translate-y-0.5 hover:shadow-xl dark:from-teal-400 dark:to-violet-400 dark:text-slate-950"
            >
              Create my roadmap
            </a>
            <button
              type="button"
              onClick={() => onUseExample(exampleProfile)}
              className="inline-flex items-center justify-center rounded-full border border-slate-200 bg-white px-5 py-3 text-sm font-black text-slate-700 transition hover:-translate-y-0.5 hover:border-teal-200 hover:text-teal-800 dark:border-white/10 dark:bg-white/10 dark:text-white dark:hover:border-teal-300 dark:hover:bg-teal-300/10"
            >
              Try example profile
            </button>
          </div>
          <div className="mt-6 flex flex-wrap gap-2">
            {["90-day plan", "Skill gaps", "Portfolio proof"].map((chip) => (
              <span
                key={chip}
                className="rounded-full border border-slate-200 bg-white/75 px-3 py-2 text-sm font-bold text-slate-700 dark:border-white/10 dark:bg-white/10 dark:text-slate-100"
              >
                {chip}
              </span>
            ))}
          </div>
        </div>

        <ProductMockup />
      </section>
    </header>
  );
}
