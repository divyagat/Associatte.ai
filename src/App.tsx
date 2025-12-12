import Header from './components/Header';
import HeroSection from './components/HeroSection';
import SecondaryHero from './components/SecondaryHero';
import FeaturesSection from './components/FeaturesSection';
import StatsSection from './components/StatsSection';
import CTASection from './components/CTASection';
import LanguagesSection from './components/LanguagesSection';
import Footer from './components/Footer';

function App() {
  return (
    <div className="min-h-screen">
      <Header />
      <HeroSection />
      <SecondaryHero />
      <FeaturesSection />
      <StatsSection />
      <CTASection />
      <LanguagesSection />
      <Footer />
    </div>
  );
}

export default App;
