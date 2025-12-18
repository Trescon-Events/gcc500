import { ChevronDown } from 'lucide-react';
import heroBg from '@/assets/hero-bg.jpg';

const HeroSection = () => {
  const stats = [
    { value: '500+', label: 'Global Leaders' },
    { value: '50+', label: 'Speakers' },
    { value: '15+', label: 'Industry Verticals' },
    { value: '50+', label: 'Investors' },
    { value: '10+', label: 'Countries Represented' },
  ];

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background with overlay */}
      <div className="absolute inset-0 bg-gradient-to-b from-background via-background/95 to-background">
        <div 
          className="absolute inset-0 bg-cover bg-center opacity-30"
          style={{ backgroundImage: `url(${heroBg})` }}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-background via-background/70 to-background/40" />
      </div>

      {/* Decorative elements */}
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-primary/10 rounded-full blur-3xl animate-pulse-slow" />
      <div className="absolute bottom-1/4 right-1/4 w-64 h-64 bg-primary/5 rounded-full blur-3xl animate-float" />

      <div className="relative z-10 container-max px-6 lg:px-12 pt-32 pb-20">
        <div className="text-center max-w-5xl mx-auto">
          {/* Top Labels */}
          <div className="flex items-center justify-center gap-6 mb-8 animate-fade-in">
            <div className="glass px-4 py-2 rounded-full">
              <span className="text-xs text-muted-foreground uppercase tracking-wider">
                Managed by <span className="text-primary font-semibold">Trescon</span>
              </span>
            </div>
            <div className="glass px-4 py-2 rounded-full">
              <span className="text-xs text-muted-foreground uppercase tracking-wider">
                Host: <span className="text-primary font-semibold">Govt of Maharashtra</span>
              </span>
            </div>
          </div>

          {/* Main Headline */}
          <h1 className="font-heading font-bold text-6xl md:text-8xl lg:text-9xl tracking-tight mb-4 animate-slide-up">
            <span className="text-foreground">GCC</span>
            <span className="text-gradient-gold">500</span>
            <span className="block text-3xl md:text-4xl lg:text-5xl font-medium mt-4 text-foreground/90">
              MUMBAI
            </span>
          </h1>

          {/* Subheadline */}
          <p className="font-heading text-lg md:text-xl lg:text-2xl text-muted-foreground max-w-3xl mx-auto mb-6 animate-slide-up stagger-1">
            The World's Most Exclusive Global Capability Centers
            <span className="block text-primary">Leadership & Investment Retreat</span>
          </p>

          {/* Date & Location */}
          <div className="glass-gold inline-flex items-center gap-3 px-6 py-3 rounded-full mb-10 animate-slide-up stagger-2">
            <span className="text-primary font-heading font-semibold">XX June 2026</span>
            <span className="w-1 h-1 bg-primary rounded-full" />
            <span className="text-foreground/80">Mumbai, India</span>
          </div>

          {/* Tagline */}
          <p className="font-body text-lg text-muted-foreground mb-10 animate-slide-up stagger-3">
            Join Us Where the World Builds Its Next Global Capability Centers
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-16 animate-slide-up stagger-4">
            <a href="#request-invitation" className="btn-gold text-sm uppercase tracking-widest font-heading animate-pulse-glow">
              Request Invitation
            </a>
            <a href="#about" className="btn-outline-gold text-sm uppercase tracking-widest font-heading">
              Download Brochure
            </a>
          </div>

          {/* Stats Bar - Glassmorphism */}
          <div className="glass rounded-2xl p-6 md:p-8 animate-scale-in stagger-5">
            <div className="grid grid-cols-2 md:grid-cols-5 gap-6 md:gap-4">
              {stats.map((stat, index) => (
                <div key={stat.label} className="text-center">
                  <div className="font-heading font-bold text-3xl md:text-4xl text-primary mb-1">
                    {stat.value}
                  </div>
                  <div className="font-body text-xs md:text-sm text-muted-foreground uppercase tracking-wider">
                    {stat.label}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Scroll Indicator */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce">
          <ChevronDown className="w-8 h-8 text-primary/60" />
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
