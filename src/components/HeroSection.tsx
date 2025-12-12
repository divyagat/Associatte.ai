import { ArrowRight, Phone } from 'lucide-react';

export default function HeroSection() {
  return (
    <section className="relative bg-gradient-to-br from-purple-900 via-purple-800 to-pink-900 text-white overflow-hidden">
      <div className="absolute inset-0 bg-black opacity-40"></div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 md:py-32">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div className="space-y-6">
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold leading-tight">
              AI Voice Agents That Sell Like Humans
            </h1>

            <p className="text-lg md:text-xl text-purple-100 leading-relaxed">
              Associate AI is your dedicated, 24/7 AI sales associate, engineered to unlock unprecedented market reach and performance. We pioneered{' '}
              <span className="text-white font-semibold">native-speaking AI fluency across 11+ Indian languages</span>, delivering human-level engagement and perfect cultural accuracy. Forget slow setups: deploy our enterprise-grade AI agents in minutes, achieving{' '}
              <span className="text-white font-semibold">+98% human-level accuracy</span> while consistently booking 50-70 qualified appointments weekly.
            </p>

            <div className="pt-4">
              <p className="text-sm text-purple-200 mb-4">
                India & International Markets | $10M+ Revenue Clients
              </p>

              <div className="flex flex-col sm:flex-row gap-4">
                <button className="bg-white text-purple-900 px-6 py-3 rounded-lg font-semibold hover:bg-purple-50 transition-colors flex items-center justify-center space-x-2">
                  <span>Enter Your Contact to Quick Connect With Us</span>
                  <ArrowRight className="w-5 h-5" />
                </button>

                <button className="border-2 border-white text-white px-6 py-3 rounded-lg font-semibold hover:bg-white hover:text-purple-900 transition-colors flex items-center justify-center space-x-2">
                  <span>Submit / Get Call</span>
                  <Phone className="w-5 h-5" />
                </button>
              </div>
            </div>
          </div>

          <div className="flex justify-center items-center">
            <div className="relative">
              <div className="w-64 h-64 md:w-80 md:h-80 bg-gradient-to-br from-purple-500 to-pink-500 rounded-full opacity-20 blur-3xl absolute -inset-4"></div>
              <div className="relative bg-gradient-to-br from-purple-600 to-pink-600 rounded-3xl p-8 transform hover:scale-105 transition-transform duration-300">
                <div className="w-48 h-48 md:w-64 md:h-64 bg-gradient-to-br from-purple-400 to-pink-400 rounded-full flex items-center justify-center">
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
