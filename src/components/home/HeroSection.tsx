"use client";
import { useEffect, useState } from "react";

const slides = [
  {
    title: "Welcome to ABC College",
    highlight: "ABC College",
    description:
      "Empowering students with quality education, innovation, and skills for a better future.",
    image: "/college-hero-1.jpg",
  },
  {
    title: "Excellence in Education",
    highlight: "Excellence",
    description:
      "Modern classrooms, experienced teachers, and a bright academic environment.",
    image: "/college-hero-3.jpg",
  },
  {
    title: "Your Future Starts Here",
    highlight: "Future",
    description:
      "Join us to build a successful career with knowledge and discipline.",
    image: "/college-hero-4.jpg",
  },
  {
    title: "Your Future Starts Here",
    highlight: "Future",
    description:
      "Join us to build a successful career with knowledge and discipline.",
    image: "/college-hero-6.jpg",
  },
  {
    title: "Your Future Starts Here",
    highlight: "Future",
    description:
      "Join us to build a successful career with knowledge and discipline.",
    image: "/college-hero-7.jpg",
  },
];

export default function HeroSection() {
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrent((prev) => (prev + 1) % slides.length);
    }, 4000);
    return () => clearInterval(interval);
  }, []);

  return (
    <section
      className="
        pt-24 text-white overflow-hidden
        bg-gradient-to-r
        from-blue-500 via-indigo-600 to-purple-600
        dark:from-slate-900 dark:via-slate-800 dark:to-indigo-900
      "
    >
      <div className="max-w-7xl mx-auto px-4 py-20">
        <div className="grid md:grid-cols-2 gap-10 items-center">
          {/* Text */}
          <div className="relative h-[220px] sm:h-[200px]">
            {slides.map((slide, index) => (
              <div
                key={index}
                className={`absolute inset-0 transition-all duration-700 ${index === current
                    ? "opacity-100 translate-x-0"
                    : "opacity-0 translate-x-10"
                  }`}
              >
                <h1 className="text-3xl md:text-5xl font-bold leading-tight">
                  {slide.title.split(slide.highlight)[0]}
                  <span className="text-yellow-300">
                    {slide.highlight}
                  </span>
                </h1>

                <p className="mt-4 text-lg text-gray-200 dark:text-gray-300">
                  {slide.description}
                </p>

                <div className="mt-6 flex flex-wrap gap-4">
                  <button className="bg-yellow-400 text-black px-6 py-3 rounded-lg font-semibold hover:bg-yellow-300 transition">
                    Find Result
                  </button>
                  <button className="border border-white px-6 py-3 rounded-lg hover:bg-white hover:text-black transition">
                    Admission Info
                  </button>
                </div>
              </div>
            ))}
          </div>

          {/* Image */}
          <div className="relative h-[260px] sm:h-[320px] md:h-[380px] rounded-xl overflow-hidden shadow-lg">
            {slides.map((slide, index) => (
              <img
                key={index}
                src={slide.image}
                alt="College Slide"
                className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-700 ${index === current ? "opacity-100" : "opacity-0"
                  }`}
              />
            ))}
          </div>
        </div>

        {/* Dots */}
        <div className="flex justify-center mt-8 gap-2">
          {slides.map((_, index) => (
            <button
              key={index}
              onClick={() => setCurrent(index)}
              className={`w-3 h-3 rounded-full transition ${index === current
                  ? "bg-yellow-400"
                  : "bg-white/50 dark:bg-white/30"
                }`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
