import React from "react";
export default function CourseCard({ course }) {
  // course: { name, link, provider, cost }
  return (
    <div className="border rounded-lg p-4 mb-4 bg-white">
      <a href={course.link} target="_blank" rel="noopener noreferrer" className="text-blue-600 font-semibold">{course.name}</a>
      <div>{course.provider}</div>
      <div>{course.cost ? `₹${course.cost}` : "Free"}</div>
    </div>
  );
}