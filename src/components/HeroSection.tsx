import { ArrowRight, Phone } from "lucide-react";

export default function HeroSection() {
  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-[#2a002f] via-[#4b145c] to-[#2a002f] text-white">

      {/* Overlay */}
      <div className="absolute inset-0 bg-black/30"></div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 md:py-28">
        <div className="grid md:grid-cols-2 gap-14 items-center">

          {/* LEFT CONTENT */}
          <div>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold leading-tight text-purple-200">
              AI Voice Agents That Sell Like Humans
            </h1>

            <p className="mt-6 text-base md:text-lg text-purple-100 leading-relaxed max-w-xl">
              Associate.ai is your dedicated, 24/7 AI sales associate, engineered
              to unlock unprecedented market reach and performance. We pioneered
              <span className="text-white font-semibold">
                {" "}native-speaking AI fluency across 11+ Indian languages
              </span>, delivering human-level engagement and perfect cultural
              accuracy. Deploy enterprise-grade AI agents in minutes with
              <span className="text-white font-semibold">
                {" "}98% human-level accuracy
              </span> while booking 50–70 qualified appointments weekly.
            </p>

            <p className="mt-6 text-sm text-purple-300">
              India & International Markets | $10M+ Revenue Clients
            </p>

            {/* CTA BUTTONS */}
            <div className="mt-8 flex flex-col sm:flex-row gap-4">
              <button className="bg-purple-600 hover:bg-purple-500 transition px-6 py-3 rounded-lg font-medium flex items-center justify-center gap-2">
                Enter Your Contact to Quick Connect With Us
                <ArrowRight size={18} />
              </button>

              <button className="border border-purple-300 hover:bg-purple-300 hover:text-purple-900 transition px-6 py-3 rounded-lg font-medium flex items-center justify-center gap-2">
                Submit / Get Call
                <Phone size={18} />
              </button>
            </div>
          </div>

          {/* RIGHT IMAGE */}
          <div className="relative flex justify-center">
            {/* Glow */}
            <div className="absolute w-72 h-72 md:w-96 md:h-96 bg-purple-600/30 rounded-full blur-3xl"></div>

            {/* Floating Robot */}
            <img
              src="/Images/ai-robot.png" // replace with your robot image
              alt="AI Robot"
              className="relative w-64 md:w-80 animate-float"
            />
          </div>
        </div>
      </div>

      {/* Floating animation */}
      <style jsx>{`
        @keyframes float {
          0% {
            transform: translateY(0px);
          }
          50% {
            transform: translateY(-15px);
          }
          100% {
            transform: translateY(0px);
          }
        }
        .animate-float {
          animation: float 4s ease-in-out infinite;
        }
      `}</style>
    </section>
  );
}
