import { Brain, Users, Leaf, FlaskConical, Building2, Shield } from 'lucide-react';

const StrategicPillars = () => {
  const pillars = [
    {
      icon: Brain,
      title: 'Future Tech',
      subtitle: 'GenAI, Cloud, & Cyber Resilience',
      color: 'from-blue-500/20 to-purple-500/20',
    },
    {
      icon: Users,
      title: 'Talent & Skill',
      subtitle: 'Upskilling for a global workforce',
      color: 'from-green-500/20 to-teal-500/20',
    },
    {
      icon: Leaf,
      title: 'Sustainable GCCs',
      subtitle: 'ESG compliance & Green Operations',
      color: 'from-emerald-500/20 to-green-500/20',
    },
    {
      icon: FlaskConical,
      title: 'Product Leadership',
      subtitle: 'R&D & End-to-End Ownership',
      color: 'from-orange-500/20 to-amber-500/20',
    },
    {
      icon: Building2,
      title: 'Beyond Metros',
      subtitle: 'Identifying opportunities beyond cityscapes into Tier-2 growth',
      color: 'from-pink-500/20 to-rose-500/20',
    },
    {
      icon: Shield,
      title: 'Policy & Risk',
      subtitle: 'Regulatory Readiness',
      color: 'from-indigo-500/20 to-blue-500/20',
    },
  ];

  return (
    <section id="pillars" className="section-padding bg-background">
      <div className="container-max mx-auto">
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="font-heading font-bold text-4xl md:text-5xl lg:text-6xl text-foreground mb-4 uppercase tracking-wide">
            Pillars Driving
            <span className="block text-gradient-gold">GCC500</span>
          </h2>
        </div>

        {/* Bento Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6">
          {pillars.map((pillar, index) => (
            <div
              key={pillar.title}
              className={`group relative overflow-hidden glass rounded-2xl p-8 transition-all duration-500 hover:scale-[1.02] hover:border-primary/30 ${
                index === 0 ? 'lg:col-span-2 lg:row-span-1' : ''
              } ${index === 5 ? 'lg:col-span-2' : ''}`}
            >
              {/* Background Gradient */}
              <div className={`absolute inset-0 bg-gradient-to-br ${pillar.color} opacity-0 group-hover:opacity-100 transition-opacity duration-500`} />
              
              <div className="relative z-10">
                <div className="w-16 h-16 rounded-2xl bg-primary/10 flex items-center justify-center mb-6 group-hover:bg-primary/20 transition-colors">
                  <pillar.icon className="w-8 h-8 text-primary" />
                </div>
                <h3 className="font-heading font-bold text-2xl text-foreground mb-2 uppercase tracking-wide">
                  {pillar.title}
                </h3>
                <p className="font-body text-muted-foreground">
                  {pillar.subtitle}
                </p>
              </div>

              {/* Decorative corner */}
              <div className="absolute top-0 right-0 w-24 h-24 bg-gradient-to-bl from-primary/5 to-transparent rounded-bl-full" />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default StrategicPillars;
