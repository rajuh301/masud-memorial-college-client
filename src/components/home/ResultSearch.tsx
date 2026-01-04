"use client";
import { useState } from "react";

export default function ResultSearch() {
  const [roll, setRoll] = useState("");

  return (
    <section className="bg-white py-16">
      <div className="max-w-4xl mx-auto px-4 text-center">
        <h2 className="text-3xl font-bold">Find Your Result</h2>
        <p className="text-gray-500 mt-2">
          Enter your roll number to view your academic result
        </p>

        <div className="mt-6 flex flex-col sm:flex-row gap-4 justify-center">
          <input
            value={roll}
            onChange={(e) => setRoll(e.target.value)}
            placeholder="Enter Roll Number"
            className="border px-4 py-3 rounded-lg w-full sm:w-80 focus:outline-blue-500"
          />
          <button className="bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700">
            Search Result
          </button>
        </div>
      </div>
    </section>
  );
}
