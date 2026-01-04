const departments = [
  "Science",
  "Arts",
  "Commerce",
  "Computer Science",
  "Mathematics",
  "Physics",
];

export default function Departments() {
  return (
    <section className="py-20">
      <div className="max-w-7xl mx-auto px-4">
        <h2 className="text-3xl font-bold text-center mb-10">
          Our Departments
        </h2>

        <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-6">
          {departments.map((dept) => (
            <div
              key={dept}
              className="bg-white p-6 rounded-xl shadow hover:shadow-lg transition"
            >
              <h3 className="text-xl font-semibold">{dept}</h3>
              <p className="text-gray-500 mt-2">
                Excellence in teaching and research.
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
