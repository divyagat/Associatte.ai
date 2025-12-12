import { Sparkles } from 'lucide-react';

export default function Header() {
  return (
    <header className="bg-white shadow-sm sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <div className="flex items-center space-x-2">
            <div className="relative">
              <div className="w-10 h-10 bg-gradient-to-br from-purple-600 to-purple-800 rounded-lg flex items-center justify-center">
                <span className="text-white font-bold text-xl">A</span>
              </div>
              <Sparkles className="absolute -top-1 -right-1 w-4 h-4 text-purple-600" />
            </div>
            <span className="text-lg font-semibold text-gray-900">Associate AI</span>
          </div>

          <nav className="hidden md:flex items-center space-x-8">
            <a href="#" className="text-gray-700 hover:text-purple-600 transition-colors">Home</a>
            <a href="#features" className="text-gray-700 hover:text-purple-600 transition-colors">Features</a>
            <a href="#languages" className="text-gray-700 hover:text-purple-600 transition-colors">Languages</a>
            <a href="#speciality" className="text-gray-700 hover:text-purple-600 transition-colors">Our Speciality</a>
          </nav>
        </div>
      </div>
    </header>
  );
}
