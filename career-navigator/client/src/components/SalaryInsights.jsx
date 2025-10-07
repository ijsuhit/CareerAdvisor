import React from "react";
export default function SalaryInsights({ expectedSalary, city }) {
  return (
    <section className="w-full my-4">
      <h3 className="font-semibold mb-2">Salary Expectation</h3>
      <p>Expected: ₹{expectedSalary} in {city}</p>
    </section>
  );
}