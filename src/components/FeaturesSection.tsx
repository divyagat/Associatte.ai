import { Users, CheckCircle, Clock, Building, Zap, Globe } from 'lucide-react';

const features = [
  {
    icon: Users,
    title: 'Human-Like Conversations',
    description: 'Your AI agents sound so natural, no awkward time. Our AI agents engage naturally and build rapport.',
    gradient: 'from-purple-700 to-purple-900',
  },
  {
    icon: CheckCircle,
    title: 'Proven Results',
    description: '50-70 appointments booked weekly with success rates matching or exceeding human agents.',
    gradient: 'from-purple-800 to-purple-950',
  },
  {
    icon: Clock,
    title: '24/7 Availability',
    description: 'Your AI voice agents work around the clock, never missing a potential customer or opportunity.',
    gradient: 'from-gray-800 to-gray-900',
  },
  {
    icon: Building,
    title: 'Enterprise Grade',
    description: 'Trusted by companies with $10M+ revenue. Secure, reliable, and scalable for any business size.',
    gradient: 'from-purple-900 to-purple-950',
  },
  {
    icon: Zap,
    title: 'Lightning Fast Setup',
    description: 'Deploy AI agents in minutes, not months. Start booking appointments immediately.',
    gradient: 'from-gray-700 to-gray-900',
  },
  {
    icon: Globe,
    title: 'Multi-Language Native',
    description: 'Native-speaking agents in India. Now supporting 11 Indian languages natively.',
    gradient: 'from-purple-800 to-purple-950',
  },
];

export default function FeaturesSection() {
  return (
    <section id="features" className="bg-gradient-to-b from-gray-50 to-white py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Revolutionary Features That Drive Real Results
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Our AI voice agents don't just talk — they understand, engage, and convert. Built with cutting-edge technology and proven in real-world scenarios.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((feature, index) => (
            <div
              key={index}
              className={`bg-gradient-to-br ${feature.gradient} rounded-2xl p-8 text-white transform hover:scale-105 transition-transform duration-300`}
            >
              <div className="mb-6">
                <div className="w-16 h-16 bg-white bg-opacity-20 rounded-xl flex items-center justify-center">
                  <feature.icon className="w-8 h-8" />
                </div>
              </div>

              <h3 className="text-2xl font-bold mb-4">{feature.title}</h3>
              <p className="text-purple-100 leading-relaxed">{feature.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
