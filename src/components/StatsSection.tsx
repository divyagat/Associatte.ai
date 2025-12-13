import React from "react";

export default function SupportedLanguages(): JSX.Element {
  const languages = [
    { native: "हिंदी", name: "Hindi", region: "North India", highlight: true },
    { native: "मराठी", name: "Marathi", region: "Maharashtra" },
    { native: "ગુજરાતી", name: "Gujarati", region: "Gujarat" },
    { native: "ਪੰਜਾਬੀ", name: "Punjabi", region: "Punjab" },
    { native: "বাংলা", name: "Bengali", region: "West Bengal" },
    { native: "മലയാളം", name: "Malayalam", region: "Kerala" },
    { native: "తెలుగు", name: "Telugu", region: "Andhra Pradesh" },
    { native: "ಕನ್ನಡ", name: "Kannada", region: "Karnataka" },
    { native: "தமிழ்", name: "Tamil", region: "Tamil Nadu" },
    { native: "ଓଡ଼ିଆ", name: "Odia", region: "Odisha" },
    { native: "অসমীয়া", name: "Assamese", region: "Assam" },
  ];

  return (
    <section className="bg-[#fbf1f4] py-16 sm:py-20" id="Languages">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">

        {/* ================= HEADING ================= */}
        <div className="text-center mb-12 sm:mb-16">
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-[#6a1233]">
            Supported Languages
          </h2>
          <p className="text-[#8b3557] mt-3 text-sm sm:text-base md:text-lg max-w-2xl mx-auto">
            Native-level AI fluency across India’s most spoken languages
          </p>
        </div>

        {/* ================= LANGUAGE CARDS ================= */}
        <div
          className="
            flex gap-4 overflow-x-auto scrollbar-hide
            sm:grid sm:grid-cols-2
            md:grid-cols-3
            lg:grid-cols-5
            sm:gap-6
          "
        >
          {languages.map((lang, index) => (
            <div
              key={index}
              className={`
                relative
                flex-shrink-0 sm:flex-shrink
                w-60 sm:w-auto
                min-h-[160px] sm:min-h-[180px]
                rounded-3xl
                p-5 sm:p-6 md:p-7
                text-center
                shadow-md
                flex flex-col justify-center
                transition-all duration-300
                hover:-translate-y-1
                hover:shadow-[0_18px_40px_rgba(160,60,95,0.35)]
                ${
                  lang.highlight
                    ? "bg-gradient-to-br from-[#d989a3] via-[#c35b83] to-[#9b365e] text-white"
                    : "bg-gradient-to-br from-[#7a1f3d] via-[#8e2b4f] to-[#a53a63] text-white"
                }
              `}
            >
              {/* Highlight Badge */}
              {lang.highlight && (
                <span className="absolute -top-3 left-1/2 -translate-x-1/2 bg-[#c03b6a] text-white text-xs sm:text-sm px-4 py-1 rounded-full font-semibold shadow">
                  Pioneer
                </span>
              )}

              <div className="text-2xl sm:text-3xl md:text-4xl font-bold mb-1 tracking-wide">
                {lang.native}
              </div>
              <div className="font-semibold text-lg sm:text-xl">
                {lang.name}
              </div>
              <div className="text-sm sm:text-base text-[#f4c8d6] mt-1">
                {lang.region}
              </div>
            </div>
          ))}
        </div>

        {/* ================= BOTTOM HIGHLIGHT ================= */}
        <div className="mt-16 sm:mt-20">
          <div
            className="
              relative overflow-hidden
              bg-gradient-to-r from-[#8e2b4f] via-[#7a1f3d] to-[#6a1233]
              rounded-3xl
              px-6 sm:px-10 py-12 sm:py-16
              text-center
              shadow-xl
            "
          >
            <h3 className="text-xl sm:text-2xl md:text-3xl font-bold text-white mb-4">
              🏆 India’s First Hindi-Native AI Voice Agents
            </h3>

            <p className="text-[#f6c6d6] max-w-4xl mx-auto text-sm sm:text-base md:text-lg leading-relaxed">
              We pioneered culturally-aware Indian language AI, enabling
              businesses to engage customers naturally across regions,
              dialects, and conversational nuances.
            </p>

            {/* Decorative Burgundy Glow */}
            <div className="absolute -top-12 -right-12 w-48 h-48 bg-[#c03b6a] rounded-full opacity-20 blur-3xl animate-pulse" />
          </div>
        </div>

      </div>
    </section>
  );
}
