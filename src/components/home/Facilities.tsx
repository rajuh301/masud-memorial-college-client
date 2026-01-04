const facilities = ["Library", "Laboratory", "Hostel", "Sports", "Cafeteria"];

export default function Facilities() {
  return (
    <section className="bg-gray-50 py-20">
      <div className="max-w-7xl mx-auto px-4">
        <h2 className="text-3xl font-bold text-center mb-10">
          Campus Facilities
        </h2>

        <div className="grid sm:grid-cols-2 md:grid-cols-5 gap-6 text-center">
          {facilities.map((f) => (
            <div
              key={f}
              className="bg-white p-6 rounded-xl shadow hover:bg-blue-600 hover:text-white transition"
            >
              <p className="font-semibold">{f}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
