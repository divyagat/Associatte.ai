import { Calendar, Headphones, Languages, DollarSign, TrendingUp, Award } from 'lucide-react';

const stats = [
  {
    icon: Calendar,
    number: '50-70',
    title: 'Weekly Appointments',
    description: 'Consistent booking performance Across India.',
  },
  {
    icon: Headphones,
    number: '24/7',
    title: 'Telecaller That Never Sleeps',
    description: 'Deliver Instant, human-like conversations that your customers love.',
  },
  {
    icon: Languages,
    number: '11',
    title: 'Indian Languages',
    description: 'Including Hindi, Marathi, Tamil, Malayalam, Telugu, Kannada & more.',
  },
  {
    icon: DollarSign,
    number: '$10M+',
    title: 'Client Revenue',
    description: 'Trusted by enterprises in Dubai and international markets.',
  },
  {
    icon: TrendingUp,
    number: '98%',
    title: 'Success Rate',
    description: 'Call success rates on par or greater than human agents.',
  },
  {
    icon: Award,
    number: '1st',
    title: 'Local Language AI Agent',
    description: 'First ones to launch local language-speaking agents in India.',
  },
];

export default function StatsSection() {
  return (
    <section className="bg-white py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Numbers That Speak For Themselves
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Across India, our AI voice agents consistently deliver results that transform businesses and exceed expectations.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {stats.map((stat, index) => (
            <div
              key={index}
              className="bg-gradient-to-br from-purple-900 to-purple-950 rounded-2xl p-8 text-white transform hover:scale-105 transition-transform duration-300"
            >
              <div className="mb-6">
                <div className="w-12 h-12 bg-purple-700 bg-opacity-50 rounded-lg flex items-center justify-center">
                  <stat.icon className="w-6 h-6" />
                </div>
              </div>

              <div className="text-4xl font-bold mb-2">{stat.number}</div>
              <h3 className="text-xl font-semibold mb-3">{stat.title}</h3>
              <p className="text-purple-200 leading-relaxed">{stat.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
