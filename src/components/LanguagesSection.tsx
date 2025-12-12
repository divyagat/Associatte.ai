const languages = [
  { name: 'हिंदी', english: 'Hindi' },
  { name: 'मराठी', english: 'Marathi' },
  { name: 'ગુજરાતી', english: 'Gujarati' },
  { name: 'ਪੰਜਾਬੀ', english: 'Punjabi' },
  { name: 'বাংলা', english: 'Bangla' },
];

export default function LanguagesSection() {
  return (
    <section id="languages" className="bg-gradient-to-b from-gray-50 to-white py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Supported Languages
          </h2>
          <p className="text-xl text-gray-600">
            All major Indian languages with native-level fluency
          </p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-6">
          {languages.map((language, index) => (
            <div
              key={index}
              className="bg-gradient-to-br from-purple-600 to-purple-800 rounded-2xl p-8 text-center text-white transform hover:scale-105 transition-transform duration-300 shadow-lg"
            >
              <div className="text-4xl font-bold mb-2">{language.name}</div>
              <div className="text-purple-200 text-sm">{language.english}</div>
            </div>
          ))}
        </div>

        <div className="mt-12 text-center">
          <p className="text-gray-600 text-lg">
            + 6 more Indian languages including Tamil, Telugu, Kannada, Malayalam, and more
          </p>
        </div>
      </div>
    </section>
  );
}
