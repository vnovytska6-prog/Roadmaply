"use client";

import ComparisonSection from "@/components/ComparisonSection";
import FeatureSection from "@/components/FeatureSection";
import Footer from "@/components/Footer";
import Header from "@/components/Header";
import ReasoningSteps from "@/components/ReasoningSteps";
import RoadmapResult from "@/components/RoadmapResult";
import StudentProfileForm from "@/components/StudentProfileForm";
import type { Roadmap, StudentProfile } from "@/types/roadmap";
import { useState } from "react";

const emptyProfile: StudentProfile = {
  course: "",
  currentSkills: "",
  careerGoal: "",
  timeline: "",
  learningStyle: "",
  notes: ""
};

export default function Home() {
  const [profile, setProfile] = useState<StudentProfile>(emptyProfile);
  const [roadmap, setRoadmap] = useState<Roadmap | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState("");

  function handleUseExampleProfile(exampleProfile: StudentProfile) {
    setProfile(exampleProfile);
    window.setTimeout(() => {
      document.querySelector("#planner")?.scrollIntoView({ behavior: "smooth", block: "start" });
    }, 50);
  }

  async function generateRoadmap() {
    setIsLoading(true);
    setError("");

    try {
      const response = await fetch("/api/generate-roadmap", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify(profile)
      });

      const data = await response.json();

      if (!response.ok) {
        setError(data.error ?? "Please check the form and try again.");
        return;
      }

      setRoadmap(data);
    } catch {
      setError("The roadmap could not be generated. Please try again.");
    } finally {
      setIsLoading(false);
    }
  }

  return (
    <main className="relative min-h-screen overflow-hidden">
      <div className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
        <div className="ambient-plane left-[-8rem] top-24 h-64 w-[28rem] bg-sky-100/80 dark:bg-teal-500/20" />
        <div className="ambient-plane right-[-10rem] top-56 h-64 w-[30rem] bg-teal-100/75 dark:bg-violet-500/20" />
        <div className="ambient-plane bottom-[-5rem] left-1/3 h-56 w-[26rem] bg-violet-100/70 dark:bg-sky-500/10" />
      </div>

      <Header onUseExample={handleUseExampleProfile} />
      <FeatureSection />

      <section id="planner" className="mx-auto w-full max-w-[1240px] scroll-mt-24 px-5 py-10">
        <div className="mb-6 flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-sm font-black uppercase tracking-wide text-teal-700 dark:text-teal-300">
              Create your roadmap
            </p>
            <h2 className="mt-2 text-3xl font-black text-slate-950 dark:text-white">
              Plan what to learn next.
            </h2>
          </div>
          <p className="max-w-xl text-sm leading-6 text-slate-600 dark:text-slate-300">
            Add where you are now and Roadmaply will organize your next steps.
          </p>
        </div>

        <div className="grid gap-6 lg:grid-cols-2 lg:items-start">
          <StudentProfileForm
            profile={profile}
            isLoading={isLoading}
            error={error}
            onChange={setProfile}
            onSubmit={generateRoadmap}
          />
          <RoadmapResult roadmap={roadmap} isLoading={isLoading} />
        </div>
      </section>

      <ReasoningSteps />
      <ComparisonSection />
      <Footer />
    </main>
  );
}
