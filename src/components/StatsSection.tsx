export default function SupportedLanguages() {
  const languages = [
    {
      native: "हिंदी",
      name: "Hindi",
      region: "North India",
      highlight: true,
    },
    {
      native: "मराठी",
      name: "Marathi",
      region: "Maharashtra",
    },
    {
      native: "ગુજરાતી",
      name: "Gujarati",
      region: "Gujarat",
    },
    {
      native: "ਪੰਜਾਬੀ",
      name: "Punjabi",
      region: "Punjab",
    },
    {
      native: "বাংলা",
      name: "Bengali",
      region: "West Bengal",
    },
    {
      native: "മലയാളം",
      name: "Malayalam",
      region: "Kerala",
    },
    {
      native: "తెలుగు",
      name: "Telugu",
      region: "Andhra Pradesh",
    },
    {
      native: "ಕನ್ನಡ",
      name: "Kannada",
      region: "Karnataka",
    },
    {
      native: "தமிழ்",
      name: "Tamil",
      region: "Tamil Nadu",
    },
    {
      native: "ଓଡ଼ିଆ",
      name: "Odia",
      region: "Odisha",
    },
    {
      native: "অসমীয়া",
      name: "Assamese",
      region: "Assam",
    },
  ];

  return (
    <section className="bg-[#fffafb] py-20">
      <div className="max-w-7xl mx-auto px-4">

        {/* Heading */}
        <div className="text-center mb-14">
          <h2 className="text-3xl md:text-4xl font-bold text-[#3a0a32]">
            Supported Languages
          </h2>
          <p className="text-purple-700 mt-2">
            All major Indian languages with native-level fluency
          </p>
        </div>

        {/* Language Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-6">
          {languages.map((lang, index) => (
            <div
              key={index}
              className={`
                relative
                rounded-2xl
                p-6
                text-center
                shadow-lg
                min-h-[170px]
                flex flex-col justify-center
                ${
                  lang.highlight
                    ? "bg-gradient-to-br from-[#b06ab3] to-[#7b337d]"
                    : "bg-gradient-to-br from-[#5a1e50] to-[#3a0a32]"
                }
                text-white
                hover:scale-105
                transition-transform
              `}
            >
              {/* Pioneer Badge */}
              {lang.highlight && (
                <span className="absolute -top-3 left-1/2 -translate-x-1/2 bg-green-500 text-white text-xs px-3 py-1 rounded-full font-semibold">
                  Pioneer
                </span>
              )}

              <div className="text-3xl font-bold mb-2">
                {lang.native}
              </div>

              <div className="font-semibold">
                {lang.name}
              </div>

              <div className="text-sm text-purple-200 mt-1">
                {lang.region}
              </div>
            </div>
          ))}
        </div>

        {/* Bottom Highlight Banner */}
        <div className="mt-20">
          <div
            className="
              bg-gradient-to-r from-[#5a1e50] via-[#3a0a32] to-black
              rounded-2xl
              px-6 py-12
              text-center
              shadow-xl
            "
          >
            <h3 className="text-xl md:text-2xl font-bold text-white mb-3">
              🏆 First ones to launch Indian AI Voice Agents in Hindi 🏆
            </h3>

            <p className="text-purple-200 max-w-4xl mx-auto text-sm md:text-base">
              We pioneered local language-speaking AI agents, revolutionizing
              customer engagement across India. Our agents understand local
              dialects, customs, and business practices perfectly.
            </p>
          </div>
        </div>

      </div>
    </section>
  );
}
