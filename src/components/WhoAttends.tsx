import { Lock, CheckCircle } from 'lucide-react';

const WhoAttends = () => {
  const sectors = [
    'Tech/IT',
    'Financial Services',
    'Health & Life Sciences',
    'Manufacturing & Industry 4.0',
    'Consumer/Retail',
    'Supply Chain',
    'Media',
    'Energy',
    'Sustainability',
  ];

  const benefits = [
    'A chance to present your GCC ownership or expansion mandates.',
    'Access to the "Closed-door sessions" and exclusive networking events.',
    'Partake in keynotes and panels and help shape discussions.',
  ];

  return (
    <section id="who-attends" className="section-padding bg-secondary/30">
      <div className="container-max mx-auto">
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="font-heading font-bold text-4xl md:text-5xl lg:text-6xl text-foreground mb-4 uppercase tracking-wide">
            Where The World's GCC
            <span className="block text-gradient-gold">Decision Makers Convene</span>
          </h2>
        </div>

        {/* Sectors Tag Cloud */}
        <div className="mb-16">
          <h3 className="font-heading font-semibold text-xl text-foreground mb-8 text-center uppercase tracking-wider">
            Sectors in Focus
          </h3>
          <div className="flex flex-wrap justify-center gap-3">
            {sectors.map((sector) => (
              <span
                key={sector}
                className="glass px-5 py-2.5 rounded-full font-body text-sm text-foreground/80 hover:bg-primary/10 hover:text-primary hover:border-primary/30 transition-all duration-300 cursor-default"
              >
                {sector}
              </span>
            ))}
          </div>
        </div>

        {/* Exclusivity Box */}
        <div className="max-w-4xl mx-auto">
          <div className="relative glass-gold rounded-3xl p-8 md:p-12 overflow-hidden">
            {/* Lock Icon */}
            <div className="absolute top-6 right-6 w-12 h-12 rounded-full bg-primary/20 flex items-center justify-center">
              <Lock className="w-6 h-6 text-primary" />
            </div>

            <div className="mb-8">
              <p className="font-body text-lg text-muted-foreground leading-relaxed mb-6">
                GCC500 is not a conference. It is a{' '}
                <span className="text-primary font-semibold">strategic investment platform</span>{' '}
                designed to influence boardroom decisions. The objective is not footfall, but{' '}
                <span className="text-foreground font-medium">firm commitments, new GCCs, expansions, and long-term global partnerships</span>{' '}
                for Maharashtra.
              </p>
              <p className="font-heading font-bold text-xl text-foreground uppercase tracking-wide">
                Therefore, participation in this event is subject to{' '}
                <span className="text-primary">invitations only</span>.
              </p>
            </div>

            {/* What This Means */}
            <div className="border-t border-primary/20 pt-8">
              <h4 className="font-heading font-semibold text-lg text-foreground mb-6 uppercase tracking-wider">
                What this means:
              </h4>
              <ul className="space-y-4">
                {benefits.map((benefit) => (
                  <li key={benefit} className="flex items-start gap-3">
                    <CheckCircle className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
                    <span className="font-body text-muted-foreground">{benefit}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        {/* Final CTA */}
        <div id="request-invitation" className="text-center mt-16">
          <p className="font-body text-lg text-muted-foreground mb-8">
            If you have plans to expand operations, submit your expression of interest.
          </p>
          <a
            href="#"
            className="inline-flex btn-gold text-lg uppercase tracking-widest font-heading animate-pulse-glow"
          >
            Express Interest
          </a>
        </div>
      </div>
    </section>
  );
};

export default WhoAttends;
