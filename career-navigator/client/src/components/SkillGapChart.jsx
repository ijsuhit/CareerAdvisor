import React from "react";
export default function SkillGapChart({ currentSkills, neededSkills, transferableSkills }) {
  // ✏️ CUSTOMIZE VISUALIZATION
  return (
    <section className="w-full my-4">
      <h3 className="font-semibold mb-2">Skill Gap Analysis</h3>
      <div>
        <div>Skills you have ✅: {currentSkills.join(", ")}</div>
        <div>Skills you need 📚: {neededSkills.join(", ")}</div>
        <div>Transferable skills 🔄: {transferableSkills.join(", ")}</div>
      </div>
    </section>
  );
}