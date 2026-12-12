import { NextResponse } from "next/server";

import { omitAllLessonContent } from "@/lib/course-redaction";
import { fetchPublishedCourses } from "@/lib/strapi-courses";

export async function GET() {
  try {
    const courses = (await fetchPublishedCourses()).map(omitAllLessonContent);
    return NextResponse.json({ courses });
  } catch (error) {
    return NextResponse.json(
      {
        error:
          error instanceof Error
            ? error.message
            : "Unable to load AI courses.",
      },
      { status: 500 },
    );
  }
}
