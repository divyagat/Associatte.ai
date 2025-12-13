import { Phone } from "lucide-react";
import { useState } from "react";
import FeaturesSection from "./SecondaryHero";
// import StatsSection from "./StatsSection";
import CTASection from "./CTASection";
import LanguagesSection from "./LanguagesSection";
import NumbersAndCTA from "./NumbersAndCTA";

export default function HeroSection() {
  const [phone, setPhone] = useState("");
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);

  const handleSubmit = async () => {
    if (!phone || phone.length < 10) {
      alert("Please enter a valid mobile number");
      return;
    }

    setLoading(true);
    try {
      await fetch("https://your-backend.com/api/callback", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ phone, source: "hero_section" }),
      });

      setPhone("");
      setSuccess(true);
      setTimeout(() => setSuccess(false), 5000);
    } catch {
      alert("Something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      {/* HERO SECTION */}
      <section
        id="Home"
        className="relative overflow-hidden bg-gradient-to-br from-[#3e0010] to-[#6a0f2e] text-white"
      >
        {/* Background Blobs */}
        <div className="absolute top-[-150px] left-[-120px] w-[450px] h-[450px] bg-pink-600/30 rounded-full blur-3xl animate-blob" />
        <div className="absolute bottom-[-150px] right-[-120px] w-[400px] h-[400px] bg-purple-600/30 rounded-full blur-3xl animate-blob animation-delay-2000" />
        <div className="absolute inset-0 bg-gradient-to-b from-white/5 via-transparent to-black/30" />

        {/* CONTENT */}
        <div className="relative max-w-7xl mx-auto px-6 md:px-12 lg:px-20 py-16 md:py-20 flex flex-col-reverse md:flex-row items-center gap-10">

          {/* LEFT */}
          <div className="flex-1 space-y-6">
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold leading-tight">
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-pink-400 to-purple-400">
                AI Voice Agents
              </span>{" "}
              That Sell Like Humans
            </h1>

            <p className="text-lg sm:text-xl text-purple-100 max-w-xl leading-relaxed animate-fadeIn">
              24/7 AI sales associate with native fluency across 11+ Indian
              languages. Book 50–70 qualified appointments weekly with{" "}
              <span className="text-white font-semibold">
                98% human-level accuracy
              </span>.
            </p>

            <p className="text-sm sm:text-base text-purple-200 animate-fadeIn animation-delay-500">
              Serving India & Global Markets | $10M+ Revenue Clients
            </p>

            {/* CTA */}
            <div className="mt-4 max-w-md animate-fadeIn animation-delay-1000">
              {!success ? (
                <div className="flex flex-col sm:flex-row gap-3">
                  <input
                    type="tel"
                    placeholder="Enter your mobile number"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    className="flex-1 px-5 py-3 rounded-full bg-white/10 border border-white/20 text-white placeholder-purple-300 focus:outline-none focus:ring-2 focus:ring-pink-400 transition"
                  />
                  <button
                    onClick={handleSubmit}
                    disabled={loading}
                    className="bg-gradient-to-r from-pink-500 to-purple-600 hover:from-pink-600 hover:to-purple-700 px-6 py-3 rounded-full font-bold flex items-center gap-2 disabled:opacity-60 transition-all shadow-lg hover:scale-105"
                  >
                    {loading ? "Connecting..." : "Get a Call"}
                    <Phone size={18} />
                  </button>
                </div>
              ) : (
                <div className="p-4 rounded-xl bg-green-500/10 border border-green-400/30">
                  <p className="text-green-300 font-medium">
                    ✅ AI agent is calling you now
                  </p>
                  <p className="text-xs text-green-200 mt-1">
                    You can enter another number shortly
                  </p>
                </div>
              )}
            </div>
          </div>

          {/* RIGHT IMAGE */}
          <div className="flex-1 relative flex justify-center md:justify-end">
            <div className="absolute w-80 h-80 bg-purple-600/30 rounded-full blur-3xl animate-float" />
            <img
              src="/ChatGPT_Image_Dec_13__2025__06_46_52_PM-removebg-preview.png"
              alt="AI Voice Agent"
              className="relative w-64 md:w-72 lg:w-80 animate-float drop-shadow-2xl"
            />
          </div>
        </div>

        {/* ANIMATIONS */}
        <style jsx>{`
          @keyframes float {
            0%,
            100% {
              transform: translateY(0);
            }
            50% {
              transform: translateY(-12px);
            }
          }
          .animate-float {
            animation: float 5s ease-in-out infinite;
          }

          @keyframes blob {
            0%,
            100% {
              transform: translate(0, 0) scale(1);
            }
            33% {
              transform: translate(25px, -40px) scale(1.05);
            }
            66% {
              transform: translate(-20px, 20px) scale(0.95);
            }
          }
          .animate-blob {
            animation: blob 12s infinite;
          }

          @keyframes fadeIn {
            from {
              opacity: 0;
              transform: translateY(16px);
            }
            to {
              opacity: 1;
              transform: translateY(0);
            }
          }
          .animate-fadeIn {
            animation: fadeIn 1s ease forwards;
          }
          .animation-delay-500 {
            animation-delay: 0.5s;
          }
          .animation-delay-1000 {
            animation-delay: 1s;
          }
          .animation-delay-2000 {
            animation-delay: 2s;
          }
        `}</style>





        <style jsx>{`
/* ======================
   FADE UP
====================== */
@keyframes fadeUp {
  from {
    opacity: 0;
    transform: translateY(24px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}
.fade-up {
  animation: fadeUp 0.9s ease forwards;
}

/* Delay helpers */
.delay-200 { animation-delay: 0.2s; }
.delay-400 { animation-delay: 0.4s; }
.delay-600 { animation-delay: 0.6s; }
.delay-800 { animation-delay: 0.8s; }

/* ======================
   FLOATING IMAGE
====================== */
@keyframes float {
  0%, 100% {
    transform: translateY(0);
  }
  50% {
    transform: translateY(-14px);
  }
}
.float {
  animation: float 5s ease-in-out infinite;
}

/* ======================
   BLOB BACKGROUND
====================== */
@keyframes blob {
  0%, 100% {
    transform: translate(0, 0) scale(1);
  }
  33% {
    transform: translate(30px, -40px) scale(1.05);
  }
  66% {
    transform: translate(-20px, 20px) scale(0.95);
  }
}
.blob {
  animation: blob 12s infinite;
}

/* ======================
   CTA GLOW
====================== */
@keyframes glow {
  0% {
    box-shadow: 0 0 0 rgba(236, 72, 153, 0.6);
  }
  50% {
    box-shadow: 0 0 22px rgba(236, 72, 153, 0.9);
  }
  100% {
    box-shadow: 0 0 0 rgba(236, 72, 153, 0.6);
  }
}
.glow {
  animation: glow 2.5s infinite;
}
`}</style>

      </section>

      {/* OTHER SECTIONS */}
      <FeaturesSection />
      <NumbersAndCTA />
      {/* <StatsSection /> */}
      <CTASection />
      <LanguagesSection />
    </>
  );
}
