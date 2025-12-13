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
  return (
    <section className="bg-[#fffafb] py-20">
      <div className="max-w-7xl mx-auto px-4">

        {/* Heading */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-black mb-4">
            Numbers That Speak For <br /> Themselves
          </h2>

          <p className="text-purple-700">
            Across India, our AI voice agents consistently deliver results that
            transform businesses and exceed expectations.
          </p>
        </div>

        {/* Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8 mb-24">
          {stats.map((item, index) => (
            <div
              key={index}
              className="
                bg-gradient-to-br from-[#3a0a32] to-[#2a0625]
                rounded-2xl
                p-8
                text-white
                shadow-xl
                min-h-[230px]
                flex flex-col justify-between
                hover:scale-105
                transition-transform duration-300
              "
            >
              <div className="w-12 h-12 bg-white/10 rounded-xl flex items-center justify-center mb-6">
                <item.icon className="w-6 h-6 text-purple-300" />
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

        {/* 🔥 CTA SECTION */}
        <div className="max-w-5xl mx-auto">
          <div
            className="
              bg-gradient-to-r from-[#5a1e50] via-[#3a0a32] to-black
              rounded-3xl
              px-6 py-14 sm:py-16
              text-center
              shadow-2xl
            "
          >
            <h3 className="text-2xl sm:text-3xl font-bold text-white mb-4">
              Ready to Join Our Success Stories?
            </h3>

            <p className="text-purple-200 max-w-2xl mx-auto mb-8">
              See how our AI voice agents can transform your business performance
              with measurable results and consistent growth.
            </p>

            <div className="flex flex-col sm:flex-row justify-center gap-4">
              <button
                className="
                  bg-white
                  text-purple-700
                  px-8 py-3
                  rounded-xl
                  font-semibold
                  hover:bg-purple-100
                  transition
                "
              >
                Start Your Trial
              </button>

              <button
                className="
                  bg-purple-200
                  text-purple-900
                  px-8 py-3
                  rounded-xl
                  font-semibold
                  hover:bg-purple-300
                  transition
                "
              >
                Schedule Demo
              </button>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
}
