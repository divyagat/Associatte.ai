/* Features Section */
export default function FeaturesSection() {
  return (
    <section className="bg-[#fdf0f7] py-20 sm:py-24">
      <div className="max-w-7xl mx-auto px-4">

        {/* Heading */}
        <div className="text-center max-w-3xl mx-auto mb-16 sm:mb-20">
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-[#5b0f2b] leading-snug">
            Revolutionary Features That <br /> Drive Real Results
          </h2>

          <p className="mt-4 sm:mt-6 text-[#862357] text-sm sm:text-lg md:text-xl">
            Our AI voice agents don’t just talk – they understand, engage, and convert. Built with cutting-edge technology and proven in real-world scenarios.
          </p>
        </div>

        {/* Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-10">
          <FeatureCard
            img="/icon_chat-bot-chatbot-artificial-Intelligence-AI-person-interaction-37.png"
            title="Human-Like Conversations"
            desc="Every second curated to add value – no wasted time. Our AI agents engage naturally and build genuine rapport."
          />

          <FeatureCard
            img="/icon_Artificial-Intelligence-AI-protection-shield-robot.png"
            title="Proven Results"
            desc="50–70 appointments booked weekly with success rates matching or exceeding human agents."
          />

          <FeatureCard
            img="/icon_Artificial-Intelligence-AI-response-time-stopwatch-robot.png"
            title="24/7 Availability"
            desc="Your AI voice agents work round the clock, never missing a potential customer or opportunity."
          />

          <FeatureCard
            img="/icon_Artificial-Intelligence-AI-questionnaire-document-robot.png"
            title="Enterprise Grade"
            desc="Trusted by companies making $10M+ revenue. Secure, reliable, and scalable for any business size."
          />

          <FeatureCard
            img="/icon_rocket-speed-Artificial-Intelligence-AI-robot.png"
            title="Lightning Fast Setup"
            desc="Deploy your AI voice agents in minutes, not months. Start booking appointments immediately."
          />

          <FeatureCard
            img="/icon_multilingual-translator-translate-language.png"
            title="Multi-Language Native"
            desc="First ones to launch local language-speaking agents in India. Now supporting 11 Indian languages natively."
          />
        </div>
      </div>
    </section>
  );
}

/* Feature Card */
function FeatureCard({ img, title, desc }) {
  return (
    <div
      className="
        rounded-3xl
        min-h-[300px] sm:min-h-[360px] 
        p-6 sm:p-10
        text-center
        text-white
        bg-gradient-to-br from-[#5b0f2b] via-[#7b1a40] to-[#a12b62]
        shadow-lg
        transform
        transition-all
        duration-300
        hover:-translate-y-2
        hover:shadow-[0_10px_30px_rgba(255,192,203,0.6)]
        flex flex-col justify-between
      "
    >
      <div>
        {/* Responsive Image */}
        <div className="flex justify-center mb-4 sm:mb-6">
          <img
            src={img}
            alt={title}
            className="w-10 h-10 sm:w-16 sm:h-16 md:w-16 lg:w-20 lg:h-20 object-contain"
          />
        </div>

        <h3 className="text-xl sm:text-2xl font-semibold mb-2 sm:mb-4 text-white">
          {title}
        </h3>

        <p className="text-xs sm:text-sm md:text-base text-purple-100 leading-relaxed">
          {desc}
        </p>
      </div>
    </div>
  );
}
