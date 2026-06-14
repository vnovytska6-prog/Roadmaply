import { generateRoadmap } from "@/lib/generateRoadmap";
import type { StudentProfile } from "@/types/roadmap";
import { NextResponse } from "next/server";

function isValidProfile(profile: Partial<StudentProfile>) {
  return Boolean(
    profile.course &&
      profile.currentSkills &&
      profile.careerGoal &&
      profile.timeline &&
      profile.learningStyle
  );
}

export async function POST(request: Request) {
  try {
    const profile = (await request.json()) as Partial<StudentProfile>;

    if (!isValidProfile(profile)) {
      return NextResponse.json(
        { error: "Please fill in course, skills, career goal, timeline, and learning style." },
        { status: 400 }
      );
    }

    const roadmap = await generateRoadmap(profile as StudentProfile);
    return NextResponse.json(roadmap);
  } catch {
    return NextResponse.json(
      { error: "Something went wrong while creating the roadmap." },
      { status: 500 }
    );
  }
}
