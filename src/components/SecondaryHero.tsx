export default function SecondaryHero() {
  return (
    <section className="bg-gradient-to-br from-gray-800 via-gray-700 to-purple-900 text-white py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div className="space-y-6">
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold leading-tight">
              AI Voice Agents That Sell Like Humans
            </h2>

            <p className="text-lg text-gray-300 leading-relaxed">
              Associate AI is your dedicated, 24/7 AI sales associate, engineered to unlock unprecedented market reach and performance. We pioneered online-speaking AI fluency across 11+ Indian languages, delivering human-level engagement and perfect cultural accuracy. Forget slow setups: deploy our enterprise-grade AI agents in minutes, achieving +98 human-level accuracy while consistently booking 50-70 qualified appointments weekly.
            </p>

            <div className="pt-4">
              <p className="text-sm text-gray-400 mb-4">
                India & International Markets | $10M+ Revenue Clients
              </p>

              <div className="bg-white rounded-lg p-1 flex items-center max-w-md">
                <input
                  type="text"
                  placeholder="Enter Your Contact to Quick Connect With Us"
                  className="flex-1 px-4 py-3 text-gray-900 outline-none rounded-l-lg"
                />
                <button className="bg-purple-600 text-white px-6 py-3 rounded-lg font-semibold hover:bg-purple-700 transition-colors whitespace-nowrap">
                  Submit
                </button>
              </div>
            </div>
          </div>

          <div className="flex justify-center items-center">
            <div className="relative">
              <div className="w-64 h-64 md:w-80 md:h-80 bg-gradient-to-br from-purple-500 to-pink-500 rounded-full opacity-20 blur-3xl absolute -inset-4"></div>
              <div className="relative bg-gradient-to-br from-gray-700 to-purple-700 rounded-3xl p-8">
                <div className="w-48 h-48 md:w-64 md:h-64 bg-gradient-to-br from-purple-500 to-pink-500 rounded-full flex items-center justify-center">
                  <div className="text-6xl">🤖</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
