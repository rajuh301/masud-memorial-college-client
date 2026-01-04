const stats = [
  { label: "Students", value: "5,000+" },
  { label: "Teachers", value: "150+" },
  { label: "Departments", value: "20+" },
  { label: "Awards", value: "50+" },
];

export default function Statistics() {
  return (
    <section className="bg-blue-600 py-16 text-white">
      <div className="max-w-7xl mx-auto px-4 grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
        {stats.map((item) => (
          <div key={item.label}>
            <h3 className="text-4xl font-bold">{item.value}</h3>
            <p className="mt-2 text-gray-200">{item.label}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
