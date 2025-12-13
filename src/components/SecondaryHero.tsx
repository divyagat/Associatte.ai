import {
  Clock,
  Rocket,
  ShieldCheck,
  Languages,
  Smile,
  CheckCircle,
} from "lucide-react";

export default function FeaturesSection() {
  return (
    <section className="bg-[#fff7fb] py-20">
      <div className="max-w-7xl mx-auto px-4">

        {/* Heading */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-[#4b145c]">
            Revolutionary Features That <br /> Drive Real Results
          </h2>

          <p className="mt-4 text-[#7a3b7d]">
            Our AI voice agents don’t just talk – they understand, engage,
            and convert. Built with cutting-edge technology and proven
            in real-world scenarios.
          </p>
        </div>

        {/* Cards Grid */}
        <div
          className="
            grid
            grid-cols-1
            sm:grid-cols-2
            lg:grid-cols-3
            gap-8 sm:gap-10 lg:gap-16
            mx-0 sm:mx-6 lg:mx-24
          "
        >
          <FeatureCard
            icon={<Smile size={42} />}
            title="Human-Like Conversations"
            desc="Every second curated to add value – no wasted time. Our AI agents engage naturally and build genuine rapport."
          />

          <FeatureCard
            icon={<CheckCircle size={42} />}
            title="Proven Results"
            desc="50–70 appointments booked weekly with success rates matching or exceeding human agents."
          />

          <FeatureCard
            icon={<Clock size={42} />}
            title="24/7 Availability"
            desc="Your AI voice agents work round the clock, never missing a potential customer or opportunity."
          />

          <FeatureCard
            icon={<ShieldCheck size={42} />}
            title="Enterprise Grade"
            desc="Trusted by companies making $10M+ revenue. Secure, reliable, and scalable for any business size."
          />

          <FeatureCard
            icon={<Rocket size={42} />}
            title="Lightning Fast Setup"
            desc="Deploy your AI voice agents in minutes, not months. Start booking appointments immediately."
          />

          <FeatureCard
            icon={<Languages size={42} />}
            title="Multi-Language Native"
            desc="First to launch local language-speaking agents in India. Now supporting 11 Indian languages natively."
          />
        </div>
      </div>
    </section>
  );
}

/* Feature Card */
function FeatureCard({ icon, title, desc }) {
  return (
    <div
      className="
        rounded-2xl
        min-h-[340px]
        p-10
        text-center text-white
        bg-gradient-to-br from-[#2b2b2b] via-[#4b145c] to-[#6b2c6f]
        shadow-lg
        hover:scale-105
        transition-transform duration-300
        flex flex-col justify-between
      "
    >
      <div>
        <div className="flex justify-center mb-6 text-yellow-300">
          {icon}
        </div>

        <h3 className="text-xl font-semibold mb-4">
          {title}
        </h3>

        <p className="text-sm text-purple-100 leading-relaxed">
          {desc}
        </p>
      </div>
    </div>
  );
}
