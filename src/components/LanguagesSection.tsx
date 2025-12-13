import { useEffect, useRef } from "react";
import { Rocket, CalendarDays, MessageCircle } from "lucide-react";

export default function CtaSection() {
  const sectionRef = useRef<HTMLElement | null>(null);

  /* Reveal on scroll */
  useEffect(() => {
    const elements = sectionRef.current?.querySelectorAll(".reveal");

    const observer = new IntersectionObserver(
      entries => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            entry.target.classList.add("show");
          }
        });
      },
      { threshold: 0.2 }
    );

    elements?.forEach(el => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="relative bg-[#f8edf1] py-24 overflow-hidden"
    >
      {/* Decorative Blobs */}
      <div className="blob blob-1" />
      <div className="blob blob-2" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Heading */}
        <div className="text-center mb-20 reveal">
          <h2 className="text-4xl md:text-5xl font-extrabold text-[#5a0b3d] mb-4">
            Ready to Transform Your Business With
            <br className="hidden sm:block" />
            AI Voice Agents?
          </h2>
          <p className="text-lg md:text-xl text-[#7a1f55] max-w-3xl mx-auto">
            Join the revolution that's already booking 50–70 appointments weekly.
          </p>
        </div>

        {/* Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
          {[Rocket, CalendarDays, MessageCircle].map((Icon, index) => (
            <div
              key={index}
              className="cta-card reveal"
              style={{ transitionDelay: `${index * 150}ms` }}
            >
              <div className="icon-circle float">
                <Icon className="w-7 h-7 text-white" />
              </div>

              <h3 className="text-2xl font-bold text-white mb-3">
                {index === 0 && "Start Free Trial"}
                {index === 1 && "Schedule Demo"}
                {index === 2 && "Talk to Expert"}
              </h3>

              <p className="text-purple-200 mb-8 leading-relaxed">
                {index === 0 &&
                  "Experience our AI voice agents with a complimentary trial."}
                {index === 1 &&
                  "See our AI agents in action with a personalized demo."}
                {index === 2 &&
                  "Discuss your requirements with our AI experts."}
              </p>

              <button className="cta-btn glow">
                {index === 0 && "Try Free Now →"}
                {index === 1 && "Book Demo →"}
                {index === 2 && "Contact Expert →"}
              </button>
            </div>
          ))}
        </div>
      </div>

      {/* INLINE CSS */}
      <style>{`
        /* Reveal */
        .reveal {
          opacity: 0;
          transform: translateY(40px);
          transition: all 0.9s ease;
        }
        .reveal.show {
          opacity: 1;
          transform: translateY(0);
        }

        /* Blobs */
        .blob {
          position: absolute;
          width: 300px;
          height: 300px;
          border-radius: 50%;
          filter: blur(80px);
          opacity: 0.25;
          animation: blob 12s infinite;
        }
        .blob-1 {
          background: #ec4899;
          top: -120px;
          left: -120px;
        }
        .blob-2 {
          background: #a855f7;
          bottom: -120px;
          right: -120px;
          animation-delay: 4s;
        }

        @keyframes blob {
          0%,100% { transform: translate(0,0); }
          50% { transform: translate(40px,-30px); }
        }

        /* Cards */
        .cta-card {
          background: linear-gradient(135deg, #7a0f3e, #4b0f4f);
          border-radius: 28px;
          padding: 32px;
          text-align: center;
          box-shadow: 0 30px 60px rgba(0,0,0,0.35);
          transition: transform 0.35s ease, box-shadow 0.35s ease;
        }
        .cta-card:hover {
          transform: translateY(-10px) scale(1.05);
          box-shadow: 0 45px 80px rgba(161,15,91,0.45);
        }

        /* Icon */
        .icon-circle {
          width: 64px;
          height: 64px;
          margin: 0 auto 24px;
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          background: linear-gradient(135deg, #ec4899, #a855f7);
        }

        @keyframes float {
          0%,100% { transform: translateY(0); }
          50% { transform: translateY(-10px); }
        }
        .float {
          animation: float 4s ease-in-out infinite;
        }

        /* Buttons */
        .cta-btn {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          padding: 12px 28px;
          border-radius: 16px;
          font-weight: 600;
          color: white;
          background: linear-gradient(90deg, #ec4899, #9a0f5b);
          transition: transform 0.3s ease, box-shadow 0.3s ease;
        }
        .cta-btn:hover {
          transform: translateY(-4px) scale(1.05);
          box-shadow: 0 15px 35px rgba(0,0,0,0.35);
        }

        @keyframes glow {
          0% { box-shadow: 0 0 0 rgba(236,72,153,0.6); }
          50% { box-shadow: 0 0 25px rgba(236,72,153,0.9); }
          100% { box-shadow: 0 0 0 rgba(236,72,153,0.6); }
        }
        .glow {
          animation: glow 2.5s infinite;
        }
      `}</style>
    </section>
  );
}
