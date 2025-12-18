import {
  Award,
  FileCheck,
  GraduationCap,
  Shield,
} from 'lucide-react';

// ✅ IMPORT IMAGE
import maharashtraImage from '../assets/images/gcc500-maharashtra-map.png';


const WhyMaharashtra = () => {
  const highlights = [
    { icon: Award, text: '#1 Ease of Doing Business' },
    { icon: FileCheck, text: 'MahaParwana Single-Window Clearance' },
    { icon: GraduationCap, text: '5,000+ Colleges & 350k Annual Grads' },
    { icon: Shield, text: 'Robust GCC Policy 2025 Incentives' },
  ];

  return (
    <section id="maharashtra" className="section-padding bg-background">
      <div className="container-max mx-auto">

        {/* HEADER */}
        <div className="text-center mb-16">
          <h2 className="font-heading font-bold text-4xl md:text-5xl lg:text-6xl text-foreground mb-4 uppercase tracking-wide">
            Powering Maharashtra&apos;s
            <span className="block text-gradient-gold">
              Trillion-Dollar Economy
            </span>
          </h2>
          <p className="font-body text-lg text-muted-foreground max-w-2xl mx-auto">
            Maharashtra&apos;s Super Corridor provides a plethora of opportunities
            making it a premier GCC launchpad
          </p>
        </div>

        {/* 🔴 IMAGE SECTION (REPLACED MAP COMPLETELY) */}
        <div className="glass rounded-3xl p-6 md:p-10 mb-12">
          <img
            src={maharashtraImage}
            alt="Maharashtra Overview"
            className="w-full h-auto rounded-2xl object-contain"
          />
        </div>

        {/* HIGHLIGHTS */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          {highlights.map((item) => (
            <div
              key={item.text}
              className="glass rounded-xl p-4 text-center transition-all duration-300 hover:bg-primary/5 hover:border-primary/30"
            >
              <item.icon className="w-8 h-8 text-primary mx-auto mb-3" />
              <span className="font-body text-sm text-foreground block">
                {item.text}
              </span>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};

export default WhyMaharashtra;
