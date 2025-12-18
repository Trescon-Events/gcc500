import { Users, Rocket, Building2, Eye } from 'lucide-react';

const ValueProposition = () => {
  const values = [
    {
      icon: Users,
      title: 'Direct Influential Access',
      description: 'Bypass bureaucratic layers. Gain privileged access to Ministers & the MIDC chain for fast-tracked decisions.',
    },
    {
      icon: Rocket,
      title: 'Accelerate Your Roadmap',
      description: 'Shorten facility ramp-up times from months to weeks. Get clarity on the "MahaParwana" clearance & fiscal incentives.',
    },
    {
      icon: Building2,
      title: 'Elite Peer Networking',
      description: 'A closed-door gathering for Global CXOs. Join "Huddle" sessions with Fortune 500 companies.',
    },
    {
      icon: Eye,
      title: 'See The "Real" Ecosystem',
      description: 'Go "behind the curtain" with curated site visits to ready-to-move IT parks and AI campuses.',
    },
  ];

  return (
    <section id="about" className="section-padding bg-secondary/30">
      <div className="container-max mx-auto">
        {/* Section Intro */}
        <div className="text-center max-w-4xl mx-auto mb-16">
          <p className="font-body text-lg md:text-xl text-muted-foreground leading-relaxed">
            GCC500 is an invitation-only retreat blending{' '}
            <span className="text-primary font-semibold">policy access</span>,{' '}
            <span className="text-primary font-semibold">strategic dialogue</span>,{' '}
            <span className="text-primary font-semibold">cultural immersion</span>, and{' '}
            <span className="text-primary font-semibold">world-class hospitality</span>, 
            creating an unparalleled platform for global enterprises to invest, expand, 
            and innovate in Maharashtra.
          </p>
        </div>

        {/* Value Grid */}
        <div className="grid md:grid-cols-2 gap-6 lg:gap-8">
          {values.map((value, index) => (
            <div
              key={value.title}
              className="group glass rounded-2xl p-8 transition-all duration-500 hover:bg-primary/5 hover:border-primary/30 hover:-translate-y-1"
            >
              <div className="flex items-start gap-6">
                <div className="flex-shrink-0 w-14 h-14 rounded-xl bg-primary/10 flex items-center justify-center group-hover:bg-primary/20 transition-colors">
                  <value.icon className="w-7 h-7 text-primary" />
                </div>
                <div>
                  <h3 className="font-heading font-bold text-xl text-foreground mb-3 uppercase tracking-wide">
                    {value.title}
                  </h3>
                  <p className="font-body text-muted-foreground leading-relaxed">
                    {value.description}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ValueProposition;
