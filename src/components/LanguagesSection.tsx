import { Rocket, CalendarDays, MessageCircle } from "lucide-react";

export default function CtaSection() {
  return (
    <section className="bg-white py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Heading */}
        <div className="text-center mb-14">
          <h2 className="text-4xl md:text-5xl font-bold text-[#4b2354] mb-4">
            Ready to Transform Your Business With
            <br className="hidden sm:block" />
            AI Voice Agents?
          </h2>
          <p className="text-lg md:text-xl text-gray-500 max-w-3xl mx-auto">
            Join the revolution that's already booking 50–70 appointments weekly.
            Start with a free trial and experience the power of human-like AI conversations.
          </p>
        </div>

        {/* Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          
          {/* Card 1 */}
          <div className="bg-gradient-to-br from-[#2c082d] to-[#4b0f4f] rounded-2xl p-8 text-center shadow-xl hover:-translate-y-2 transition-all duration-300">
            <div className="w-14 h-14 mx-auto mb-6 flex items-center justify-center rounded-full bg-teal-400">
              <Rocket className="text-white w-6 h-6" />
            </div>

            <h3 className="text-2xl font-semibold text-white mb-3">
              Start Free Trial
            </h3>

            <p className="text-gray-300 mb-8">
              Experience our AI voice agents with a complimentary trial.
              See the results before you commit.
            </p>

            <button className="inline-flex items-center gap-2 bg-sky-500 hover:bg-sky-600 text-white font-medium px-6 py-3 rounded-lg transition">
              Try Free Now →
            </button>
          </div>

          {/* Card 2 */}
          <div className="bg-gradient-to-br from-[#2c082d] to-[#4b0f4f] rounded-2xl p-8 text-center shadow-xl hover:-translate-y-2 transition-all duration-300">
            <div className="w-14 h-14 mx-auto mb-6 flex items-center justify-center rounded-full bg-purple-400">
              <CalendarDays className="text-white w-6 h-6" />
            </div>

            <h3 className="text-2xl font-semibold text-white mb-3">
              Schedule Demo
            </h3>

            <p className="text-gray-300 mb-8">
              See our AI agents in action with a personalized demo tailored
              to your industry needs.
            </p>

            <button className="inline-flex items-center gap-2 bg-purple-500 hover:bg-purple-600 text-white font-medium px-6 py-3 rounded-lg transition">
              Book Demo →
            </button>
          </div>

          {/* Card 3 */}
          <div className="bg-gradient-to-br from-[#2c082d] to-[#4b0f4f] rounded-2xl p-8 text-center shadow-xl hover:-translate-y-2 transition-all duration-300">
            <div className="w-14 h-14 mx-auto mb-6 flex items-center justify-center rounded-full bg-orange-400">
              <MessageCircle className="text-white w-6 h-6" />
            </div>

            <h3 className="text-2xl font-semibold text-white mb-3">
              Talk to Expert
            </h3>

            <p className="text-gray-300 mb-8">
              Discuss your specific requirements with our AI voice technology experts.
            </p>

            <button className="inline-flex items-center gap-2 bg-orange-500 hover:bg-orange-600 text-white font-medium px-6 py-3 rounded-lg transition">
              Contact Expert →
            </button>
          </div>

        </div>
      </div>
    </section>
  );
}
