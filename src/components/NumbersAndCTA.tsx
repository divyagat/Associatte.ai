import { useEffect, useRef } from "react";

interface Stat {
  img?: string;
  emoji?: string;
  value: string;
  title: string;
  desc: string;
}

const stats: Stat[] = [
  { img: "/NumbersAndCTA/1f4c5.svg", value: "50–70", title: "Weekly Appointments", desc: "Consistent booking performance Across India." },
  { emoji: "🎧", value: "24/7", title: "Telecaller That Never Sleeps", desc: "Deliver instant, human-like conversations that your customers love." },
  { img: "/NumbersAndCTA/1f465.svg", value: "11", title: "Indian Languages", desc: "Including Hindi, Marathi, Tamil, Malayalam, Telugu, Kannada & more." },
  { img: "/NumbersAndCTA/1f310.svg", value: "$10M+", title: "Client Revenue", desc: "Trusted by enterprises in Dubai and international markets" },
  { img: "/NumbersAndCTA/1f4c8.svg", value: "98%", title: "Success Rate", desc: "Call success rates on par or greater than human agents" },
  { img: "/NumbersAndCTA/1f3c5.svg", value: "1st", title: "Local Language AI Agent", desc: "First ones to launch local language-speaking agents in India" },
];

export default function NumbersAndCTA(): JSX.Element {
  const sectionRef = useRef<HTMLElement | null>(null);

  const handleStartTrial = (): void => {
    window.location.href = "/start-trial";
  };

  const handleScheduleDemo = (): void => {
    window.location.href = "/schedule-demo";
  };

  /* Scroll Animation */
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
    <section ref={sectionRef} className="bg-[#fdf0f7] py-20">
      <div className="max-w-7xl mx-auto px-4">

        {/* Heading */}
        <div className="text-center max-w-3xl mx-auto mb-16 reveal">
          <h2 className="text-3xl md:text-4xl font-bold text-[#5b0f2b] mb-4">
            Numbers That Speak For <br /> Themselves
          </h2>
          <p className="text-purple-700 text-lg md:text-xl">
            Across India, our AI voice agents consistently deliver results that transform businesses.
          </p>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
          {stats.map((item, index) => (
            <div
              key={index}
              className="stat-card reveal"
              style={{ transitionDelay: `${index * 120}ms` }}
            >
              <div className="icon-box float">
                {item.emoji ? (
                  <span>{item.emoji}</span>
                ) : (
                  <img src={item.img} alt={item.title} />
                )}
              </div>

              <div>
                <h3 className="text-2xl font-bold mb-1">{item.value}</h3>
                <p className="font-semibold mb-2">{item.title}</p>
                <p className="text-sm text-purple-200 leading-relaxed">{item.desc}</p>
              </div>
            </div>
          ))}
        </div>

        {/* CTA */}
        <div className="max-w-5xl mx-auto reveal">
          <div className="cta-box">
            <h3 className="text-2xl sm:text-3xl font-bold text-white mb-4">
              Ready to Join Our Success Stories?
            </h3>

            <p className="text-purple-200 max-w-2xl mx-auto mb-8">
              See how our AI voice agents can transform your business performance with measurable results.
            </p>

            <div className="flex flex-col sm:flex-row justify-center gap-4">
              <button onClick={handleStartTrial} className="cta-btn primary">
                Start Your Trial
              </button>
              <button onClick={handleScheduleDemo} className="cta-btn secondary">
                Schedule Demo
              </button>
            </div>
          </div>
        </div>

      </div>

      {/* INLINE CSS */}
      <style>{`
        /* Reveal */
        .reveal {
          opacity: 0;
          transform: translateY(30px);
          transition: all 0.9s ease;
        }
        .reveal.show {
          opacity: 1;
          transform: translateY(0);
        }

        /* Cards */
        .stat-card {
          background: linear-gradient(135deg, #5b0f2b, #7b1a40, #a12b62);
          border-radius: 20px;
          padding: 32px;
          color: white;
          min-height: 240px;
          display: flex;
          flex-direction: column;
          justify-content: space-between;
          box-shadow: 0 20px 45px rgba(0,0,0,0.3);
          transition: transform 0.35s ease, box-shadow 0.35s ease;
        }
        .stat-card:hover {
          transform: translateY(-10px) scale(1.05);
          box-shadow: 0 35px 70px rgba(161,43,98,0.45);
        }

        /* Icon */
        .icon-box {
          width: 48px;
          height: 48px;
          background: rgba(255,255,255,0.15);
          border-radius: 12px;
          display: flex;
          align-items: center;
          justify-content: center;
          margin-bottom: 24px;
          font-size: 1.5rem;
        }
        .icon-box img {
          width: 24px;
          height: 24px;
        }

        /* Floating */
        @keyframes float {
          0%,100% { transform: translateY(0); }
          50% { transform: translateY(-10px); }
        }
        .float {
          animation: float 4.5s ease-in-out infinite;
        }

        /* CTA */
        .cta-box {
          background: linear-gradient(90deg, #7b1a40, #5b0f2b, #3a0a32);
          border-radius: 28px;
          padding: 3.5rem 1.5rem;
          text-align: center;
          box-shadow: 0 45px 90px rgba(0,0,0,0.4);
        }

        .cta-btn {
          padding: 12px 32px;
          border-radius: 14px;
          font-weight: 600;
          transition: transform 0.3s ease, box-shadow 0.3s ease;
        }
        .cta-btn.primary {
          background: #ffffff;
          color: #6b0f2b;
        }
        .cta-btn.secondary {
          background: #e9d5ff;
          color: #4a044e;
        }
        .cta-btn:hover {
          transform: translateY(-4px) scale(1.06);
          box-shadow: 0 15px 35px rgba(0,0,0,0.35);
        }
      `}</style>
    </section>
  );
}
