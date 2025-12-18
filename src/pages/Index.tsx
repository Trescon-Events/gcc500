import Navigation from '@/components/Navigation';
import HeroSection from '@/components/HeroSection';
import ValueProposition from '@/components/ValueProposition';
import WhyMaharashtra from '@/components/WhyMaharashtra';
import ExperienceSection from '@/components/ExperienceSection';
import StrategicPillars from '@/components/StrategicPillars';
import WhoAttends from '@/components/WhoAttends';
import Footer from '@/components/Footer';

const Index = () => {
  return (
    <main className="min-h-screen bg-background">
      <Navigation />
      <HeroSection />
      <ValueProposition />
      <WhyMaharashtra />
      <ExperienceSection />
      <StrategicPillars />
      <WhoAttends />
      <Footer />
    </main>
  );
};

export default Index;
