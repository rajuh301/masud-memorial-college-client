export default function AboutCollege() {
  return (
    <section className="bg-gray-50 py-20">
      <div className="max-w-7xl mx-auto px-4 grid md:grid-cols-2 gap-10 items-center">
        <img
          src="/about-college.jpg"
          alt="About College"
          className="rounded-xl shadow-md"
        />

        <div>
          <h2 className="text-3xl font-bold mb-4">About Our College</h2>
          <p className="text-gray-600 leading-relaxed">
            ABC College is committed to academic excellence and holistic
            development. We provide a supportive learning environment where
            students thrive intellectually and socially.
          </p>
        </div>
      </div>
    </section>
  );
}
