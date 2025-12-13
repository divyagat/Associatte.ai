import {
  Home,
  HeartPulse,
  GraduationCap,
  Hotel,
  Headphones,
  Landmark,
  CheckCircle,
} from "lucide-react";

const specialties = [
  {
    icon: Home,
    title: "Real Estate",
    desc: "Proven in real estate market with 50–70 weekly appointments. Perfect for property inquiries, site visits, and lead qualification.",
    points: [
      "Property showcasing",
      "Site visit booking",
      "Lead qualification",
      "Follow-up automation",
    ],
    btnColor: "bg-blue-500 hover:bg-blue-600",
    iconBg: "bg-teal-500",
  },
  {
    icon: HeartPulse,
    title: "Healthcare",
    desc: "Streamline patient interactions with appointment booking, health assessments, and follow-up care coordination.",
    points: [
      "Appointment booking",
      "Symptom assessment",
      "Prescription reminders",
      "Health checkups",
    ],
    btnColor: "bg-orange-500 hover:bg-orange-600",
    iconBg: "bg-orange-500",
  },
  {
    icon: GraduationCap,
    title: "EdTech",
    desc: "Engage students and parents with personalized course recommendations, admission guidance, and enrollment support.",
    points: [
      "Course counseling",
      "Admission queries",
      "Demo scheduling",
      "Student onboarding",
    ],
    btnColor: "bg-purple-500 hover:bg-purple-600",
    iconBg: "bg-purple-500",
  },
  {
    icon: Hotel,
    title: "Hospitality",
    desc: "Enhance guest experience with reservation management, concierge services, and personalized recommendations.",
    points: [
      "Room booking",
      "Service requests",
      "Local recommendations",
      "Guest feedback",
    ],
    btnColor: "bg-emerald-500 hover:bg-emerald-600",
    iconBg: "bg-emerald-500",
  },
  {
    icon: Headphones,
    title: "Call Center",
    desc: "Boost efficiency and customer satisfaction with AI-powered telecalling that handles queries and automates responses.",
    points: [
      "Intelligent call routing",
      "Automated query handling",
      "Real-time customer insights",
      "Feedback & survey collection",
      "24/7 support availability",
    ],
    btnColor: "bg-yellow-400 hover:bg-yellow-500 text-black",
    iconBg: "bg-yellow-400",
  },
  {
    icon: Landmark,
    title: "Bank",
    desc: "Enhance customer engagement with AI-driven telecalling for seamless banking support and personalized guidance.",
    points: [
      "Automated account inquiries",
      "Loan & credit card assistance",
      "Transaction updates & alerts",
      "Investment & product recommendations",
      "24/7 support availability",
    ],
    btnColor: "bg-blue-600 hover:bg-blue-700",
    iconBg: "bg-blue-600",
  },
];

export default function OurSpecialty() {
  return (
    <section className="bg-[#fffafb] py-20 ">
      <div className="max-w-7xl mx-auto px-4 ">

        {/* Heading */}
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-[#3a0a32] mb-3">
            Our Specialty
          </h2>
          <p className="text-purple-700">
            We provide industry-specific solutions tailored to your business needs
          </p>
        </div>

        {/* Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {specialties.map((item, index) => (
            <div
              key={index}
              className="
                bg-gradient-to-br from-[#5a1e50] to-[#2a0625]
                rounded-2xl
                p-8
                text-white
                shadow-xl
                min-h-[420px]
                flex flex-col justify-between
              "
            >
              {/* Top */}
              <div>
                <div className={`w-12 h-12 rounded-xl flex items-center justify-center mb-4 ${item.iconBg}`}>
                  <item.icon className="w-6 h-6 text-white" />
                </div>

                <h3 className="text-xl font-bold mb-2">{item.title}</h3>
                <p className="text-purple-200 text-sm mb-6 leading-relaxed">
                  {item.desc}
                </p>

                <ul className="space-y-3">
                  {item.points.map((point, i) => (
                    <li key={i} className="flex items-start gap-3">
                      <CheckCircle className="w-5 h-5 text-sky-300 mt-0.5" />
                      <span className="text-sm">{point}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Button */}
              <div className="mt-8">
                <button
                  className={`
                    ${item.btnColor}
                    px-5 py-2.5
                    rounded-lg
                    text-sm
                    font-semibold
                    inline-flex items-center gap-2
                    transition
                  `}
                >
                  Learn More →
                </button>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
