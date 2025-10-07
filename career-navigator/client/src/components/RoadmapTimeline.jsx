import React from "react";
export default function RoadmapTimeline({ roadmap }) {
  // ✏️ CUSTOMIZE TIMELINE UI
  return (
    <section className="w-full my-4">
      <h3 className="font-semibold mb-2">6-Month Roadmap</h3>
      <ul>
        {roadmap.map((month, idx) => (
          <li key={idx} className="mb-2 border-l-4 pl-2 border-blue-400">
            <strong>Month {month.number}</strong>: {month.focus} (Courses: {month.courses.join(", ")}, Projects: {month.projects.join(", ")}, {month.hours} hrs/week)
          </li>
        ))}
      </ul>
    </section>
  );
}