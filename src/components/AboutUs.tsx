import React from "react";

export default function AboutUs(): JSX.Element {
  return (
    <div className="bg-[#f7e9ee] text-[#4b0f2b] min-h-screen overflow-hidden">

      {/* ================= HERO ================= */}
      <section className="relative bg-gradient-to-r from-[#4b0f2b] via-[#6a1836] to-[#8b1e3f] text-white py-12 sm:py-16 px-4 sm:px-10 text-center">
        <div className="absolute -top-24 -left-24 w-56 h-56 sm:w-72 sm:h-72 bg-[#8b1e3f]/30 rounded-full blur-3xl animate-blob" />
        <div className="absolute -bottom-24 -right-24 w-56 h-56 sm:w-72 sm:h-72 bg-[#6a1836]/30 rounded-full blur-3xl animate-blob animation-delay-2000" />

        <div className="relative max-w-4xl mx-auto">
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-extrabold leading-tight">
            About{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#f4b6c6] to-[#ffe0e8]">
              Associate.ai
            </span>
          </h1>
          <p className="mt-4 text-sm sm:text-base md:text-lg opacity-90">
            Powering intelligent conversations for high-growth businesses worldwide.
          </p>
        </div>
      </section>

      {/* ================= STATS ================= */}
      <section className="max-w-7xl mx-auto px-4 sm:px-10 py-12 sm:py-16 grid grid-cols-2 sm:grid-cols-4 gap-4 sm:gap-6 text-center">
        {[
          { value: "50–70+", label: "Weekly Appointments" },
          { value: "11+", label: "Indian Languages" },
          { value: "98%", label: "Human Accuracy" },
          { value: "24/7", label: "AI Availability" },
        ].map((stat, i) => (
          <div
            key={i}
            className="bg-white/95 rounded-3xl p-5 sm:p-6 shadow-lg hover:scale-105 transition"
          >
            <h3 className="text-2xl sm:text-3xl font-bold text-[#8b1e3f]">
              {stat.value}
            </h3>
            <p className="text-xs sm:text-sm md:text-base text-[#5f1a35] mt-1">
              {stat.label}
            </p>
          </div>
        ))}
      </section>

      {/* ================= OUR STORY ================= */}
      <section className="max-w-7xl mx-auto px-4 sm:px-10 py-12 sm:py-16 grid grid-cols-1 md:grid-cols-2 gap-10 md:gap-14 items-center">
        <div className="space-y-4 sm:space-y-5">
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold">
            Our Story
          </h2>
          <p className="text-sm sm:text-base md:text-lg text-[#5f1a35] leading-relaxed">
            Associate.ai was built to solve one critical problem: businesses lose
            revenue when calls go unanswered, follow-ups are delayed, or language
            barriers exist.
          </p>
          <p className="text-sm sm:text-base md:text-lg text-[#5f1a35] leading-relaxed">
            Our AI voice agents handle conversations naturally — qualifying leads,
            booking appointments, and supporting customers without human fatigue.
          </p>
        </div>

        <img
          src="/about-us-image.png"
          alt="Associate.ai story"
          className="w-full max-w-xs sm:max-w-sm md:max-w-md mx-auto rounded-3xl shadow-2xl hover:scale-105 transition"
        />
      </section>

      {/* ================= MISSION / VISION / VALUES ================= */}
      <section className="max-w-7xl mx-auto px-4 sm:px-10 py-12 sm:py-16 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
        {[
          {
            title: "Our Mission",
            text: "Help businesses scale conversations and revenue using AI voice agents that feel human.",
          },
          {
            title: "Our Vision",
            text: "To become the global standard for AI-powered customer engagement.",
          },
          {
            title: "Our Values",
            text: "Accuracy, empathy, innovation, and relentless customer focus.",
          },
        ].map((item, i) => (
          <div
            key={i}
            className="bg-white/95 p-6 sm:p-7 rounded-3xl shadow-xl hover:shadow-2xl transition"
          >
            <h3 className="text-lg sm:text-xl md:text-2xl font-bold mb-2">
              {item.title}
            </h3>
            <p className="text-sm sm:text-base md:text-lg text-[#5f1a35]">
              {item.text}
            </p>
          </div>
        ))}
      </section>

      {/* ================= INDUSTRIES ================= */}
      <section className="max-w-7xl mx-auto px-4 sm:px-10 py-12 sm:py-16">
        <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-center mb-8">
          Industries We Serve
        </h2>

        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-6 gap-4 sm:gap-6 text-center">
          {[
            "Real Estate",
            "Healthcare",
            "Education",
            "Hospitality",
            "Banking",
            "Customer Support",
          ].map((industry, i) => (
            <div
              key={i}
              className="bg-white/95 py-4 px-2 rounded-2xl shadow hover:scale-105 transition text-xs sm:text-sm md:text-base font-medium"
            >
              {industry}
            </div>
          ))}
        </div>
      </section>

      {/* ================= TEAM ================= */}
      <section className="max-w-7xl mx-auto px-4 sm:px-10 py-12 sm:py-16">
        <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-center mb-10">
          Leadership Team
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {[
            { name: "John Doe", role: "CEO", img: "/team-1.png" },
            { name: "Jane Smith", role: "CTO", img: "/team-2.png" },
            { name: "Alex Johnson", role: "Head of AI", img: "/team-3.png" },
            { name: "Maria Lee", role: "Growth Lead", img: "/team-4.png" },
          ].map((member, i) => (
            <div
              key={i}
              className="bg-white/95 p-6 rounded-3xl shadow-xl text-center hover:scale-105 transition"
            >
              <img
                src={member.img}
                alt={member.name}
                className="w-20 h-20 sm:w-24 sm:h-24 mx-auto rounded-full mb-4"
              />
              <h4 className="font-semibold text-sm sm:text-base md:text-lg">
                {member.name}
              </h4>
              <p className="text-xs sm:text-sm md:text-base text-[#8b1e3f]">
                {member.role}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* ================= CTA ================= */}
      <section className="bg-gradient-to-r from-[#4b0f2b] via-[#6a1836] to-[#8b1e3f] py-14 sm:py-20 text-white text-center px-4">
        <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold">
          Ready to Grow Faster?
        </h2>
        <p className="text-sm sm:text-base md:text-lg mt-3 opacity-90 max-w-xl mx-auto">
          Deploy AI voice agents that never miss a lead.
        </p>
        <button className="mt-6 w-full sm:w-auto bg-white text-[#4b0f2b] px-8 py-3 rounded-full font-semibold shadow-lg hover:scale-105 transition">
          Book a Demo
        </button>
      </section>

      {/* ================= ANIMATIONS ================= */}
      <style jsx>{`
        @keyframes blob {
          0%,100% { transform: translate(0,0) scale(1); }
          33% { transform: translate(20px,-20px) scale(1.05); }
          66% { transform: translate(-10px,10px) scale(0.95); }
        }
        .animate-blob { animation: blob 14s infinite; }
        .animation-delay-2000 { animation-delay: 2s; }
      `}</style>
    </div>
  );
}
