import { useEffect, useRef } from "react";
import {
  Calendar,
  Headphones,
  Users,
  Globe,
  TrendingUp,
  Award,
} from "lucide-react";

const stats = [
  {
    icon: Calendar,
    value: "50–70",
    title: "Weekly Appointments",
    desc: "Consistent booking performance Across India.",
  },
  {
    icon: Headphones,
    value: "24/7",
    title: "Telecaller That Never Sleeps",
    desc: "Deliver instant, human-like conversations that your customers love.",
  },
  {
    icon: Users,
    value: "11",
    title: "Indian Languages",
    desc: "Including Hindi, Marathi, Tamil, Malayalam, Telugu, Kannada & more.",
  },
  {
    icon: Globe,
    value: "$10M+",
    title: "Client Revenue",
    desc: "Trusted by enterprises in Dubai and international markets",
  },
  {
    icon: TrendingUp,
    value: "98%",
    title: "Success Rate",
    desc: "Call success rates on par or greater than human agents",
  },
  {
    icon: Award,
    value: "1st",
    title: "Local Language AI Agent",
    desc: "First ones to launch local language-speaking agents in India",
  },
];

export default function NumbersSection() {
  const sectionRef = useRef(null);

  useEffect(() => {
    const elements = sectionRef.current.querySelectorAll(".fade-up");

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

    elements.forEach(el => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return (
    <section ref={sectionRef} className="bg-[#fffafb] py-20" id="NumbersSection">
      <div className="max-w-7xl mx-auto px-4">

        {/* Heading */}
        <div className="text-center max-w-3xl mx-auto mb-16 fade-up">
          <h2 className="text-3xl md:text-4xl font-bold text-black mb-4">
            Numbers That Speak For <br /> Themselves
          </h2>
          <p className="text-purple-700">
            Across India, our AI voice agents consistently deliver results.
          </p>
        </div>

        {/* Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8 mb-24">
          {stats.map((item, index) => (
            <div
              key={index}
              className="stat-card fade-up"
              style={{ transitionDelay: `${index * 120}ms` }}
            >
              <div className="icon-box">
                <item.icon className="w-6 h-6 text-purple-300 icon-pulse" />
              </div>

              <div>
                <h3 className="text-2xl font-bold mb-1">{item.value}</h3>
                <p className="font-semibold mb-2">{item.title}</p>
                <p className="text-sm text-purple-200 leading-relaxed">
                  {item.desc}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* CTA */}
        <div className="max-w-5xl mx-auto fade-up">
          <div className="cta-box">
            <h3 className="text-2xl sm:text-3xl font-bold text-white mb-4">
              Ready to Join Our Success Stories?
            </h3>

            <p className="text-purple-200 max-w-2xl mx-auto mb-8">
              See how our AI voice agents transform business performance.
            </p>

            <div className="flex flex-col sm:flex-row justify-center gap-4">
              <button className="cta-btn primary">Start Your Trial</button>
              <button className="cta-btn secondary">Schedule Demo</button>
            </div>
          </div>
        </div>

      </div>

      {/* INLINE CSS */}
      <style>{`
        /* Fade animation */
        .fade-up {
          opacity: 0;
          transform: translateY(30px);
          transition: all 0.9s ease;
        }
        .fade-up.show {
          opacity: 1;
          transform: translateY(0);
        }

        /* Cards */
        .stat-card {
          background: linear-gradient(135deg, #3a0a32, #2a0625);
          border-radius: 20px;
          padding: 32px;
          min-height: 230px;
          color: white;
          box-shadow: 0 20px 40px rgba(0,0,0,0.25);
          display: flex;
          flex-direction: column;
          justify-content: space-between;
          transition: transform 0.35s ease, box-shadow 0.35s ease;
        }
        .stat-card:hover {
          transform: translateY(-10px) scale(1.05);
          box-shadow: 0 30px 60px rgba(122,42,100,0.45);
        }

        /* Icon */
        .icon-box {
          width: 48px;
          height: 48px;
          background: rgba(255,255,255,0.1);
          border-radius: 12px;
          display: flex;
          align-items: center;
          justify-content: center;
          margin-bottom: 24px;
        }

        @keyframes pulse {
          0%,100% { transform: scale(1); }
          50% { transform: scale(1.15); }
        }
        .icon-pulse {
          animation: pulse 3s infinite;
        }

        /* CTA */
        .cta-box {
          background: linear-gradient(90deg, #5a1e50, #3a0a32, #000);
          border-radius: 28px;
          padding: 3.5rem 1.5rem;
          text-align: center;
          box-shadow: 0 40px 80px rgba(0,0,0,0.4);
        }

        .cta-btn {
          padding: 12px 32px;
          border-radius: 14px;
          font-weight: 600;
          transition: transform 0.3s ease, box-shadow 0.3s ease;
        }
        .cta-btn.primary {
          background: white;
          color: #6b21a8;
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
