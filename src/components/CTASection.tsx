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
    btnColor: "bg-red-700 hover:bg-red-800",
    iconBg: "bg-red-600",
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
    btnColor: "bg-pink-600 hover:bg-pink-700",
    iconBg: "bg-pink-500",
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
    btnColor: "bg-purple-700 hover:bg-purple-800",
    iconBg: "bg-purple-600",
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
    btnColor: "bg-rose-600 hover:bg-rose-700",
    iconBg: "bg-rose-500",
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
    btnColor: "bg-amber-600 hover:bg-amber-700 text-black",
    iconBg: "bg-amber-500",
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
    btnColor: "bg-red-800 hover:bg-red-900",
    iconBg: "bg-red-700",
  },
];

export default function OurSpecialty() {
  return (
    <section className="bg-[#f8edf1] py-24" id="OurSpecialty">
      <div className="max-w-7xl mx-auto px-4">

        {/* Heading */}
        <div className="text-center mb-20">
          <h2 className="text-4xl md:text-5xl font-extrabold text-[#5a0b3d] mb-4">
            Our Specialty
          </h2>
          <p className="text-[#7a1f55] text-lg max-w-2xl mx-auto">
            We provide industry-specific solutions tailored to your business needs
          </p>
        </div>

        {/* Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
          {specialties.map((item, index) => (
            <div
              key={index}
              className="
                relative
                rounded-3xl
                p-8
                text-white
                shadow-2xl
                flex flex-col justify-between
                overflow-hidden
                transition-transform duration-500 ease-in-out
                hover:scale-105 hover:shadow-2xl
                bg-gradient-to-br from-[#7a1f55] to-[#3a041e]
              "
            >
              {/* Icon */}
              <div className={`w-14 h-14 rounded-xl flex items-center justify-center mb-6 ${item.iconBg}`}>
                <item.icon className="w-7 h-7 text-white" />
              </div>

              {/* Title & Description */}
              <div>
                <h3 className="text-2xl font-bold mb-3">{item.title}</h3>
                <p className="text-purple-200 text-sm mb-6 leading-relaxed">
                  {item.desc}
                </p>

                {/* Points */}
                <ul className="space-y-3">
                  {item.points.map((point, i) => (
                    <li key={i} className="flex items-start gap-3">
                      <CheckCircle className="w-5 h-5 text-sky-300 mt-1" />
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
                    px-6 py-3
                    rounded-2xl
                    font-semibold
                    text-sm
                    uppercase
                    tracking-wide
                    shadow-lg
                    transition-all
                    hover:shadow-xl
                  `}
                >
                  Learn More →
                </button>
              </div>

              {/* Decorative Gradient Circle */}
              <div className="absolute -top-10 -right-10 w-32 h-32 rounded-full bg-pink-500 opacity-20 blur-3xl pointer-events-none"></div>
              <div className="absolute -bottom-10 -left-10 w-32 h-32 rounded-full bg-purple-500 opacity-20 blur-3xl pointer-events-none"></div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
