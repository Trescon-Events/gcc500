import { useState, useEffect } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';

const ExperienceSection = () => {
  const [index, setIndex] = useState(2); // Start after cloned slides
  const [isTransitioning, setIsTransitioning] = useState(true);
  const [slidesToShow, setSlidesToShow] = useState(3);

  const experiences = [
    {
      image: 'src/assets/images/keynotes.png',
      title: 'Keynotes & Panels',
      description: 'Addresses from government dignitaries and global industry leaders',
    },
    {
      image: 'src/assets/images/roundtables.png',
      title: 'Sector-Specific Roundtables',
      description: 'Focused on Tech, BFSI, Healthcare, Retail and more',
    },
    {
      image: 'src/assets/images/cultural-showcases.png',
      title: "Cultural Showcases",
      description: "Immersive showcase of Maharashtra's arts, crafts, and cuisine",
    },
    {
      image: 'src/assets/images/guided-tours.png',
      title: 'Guided Tours',
      description: 'Site visits to BKC, Tech Parks, AI campuses, cultural sites and more',
    },
    {
      image: 'src/assets/images/innovation-zones.png',
      title: 'Innovation Zones',
      description: 'Touch and feel next-gen tech from local disruptors & MNCs',
    },
  ];

  // Responsive slides count
  useEffect(() => {
    const updateSlides = () => {
      if (window.innerWidth < 768) setSlidesToShow(1);
      else if (window.innerWidth < 1024) setSlidesToShow(2);
      else setSlidesToShow(3);
    };
    updateSlides();
    window.addEventListener('resize', updateSlides);
    return () => window.removeEventListener('resize', updateSlides);
  }, []);

  // Clone slides for infinite loop
  const slides = [
    ...experiences.slice(-slidesToShow),
    ...experiences,
    ...experiences.slice(0, slidesToShow),
  ];

  const slideWidth = 100 / slidesToShow;

  const next = () => {
    setIsTransitioning(true);
    setIndex((prev) => prev + 1);
  };

  const prev = () => {
    setIsTransitioning(true);
    setIndex((prev) => prev - 1);
  };

  // Infinite jump logic
  useEffect(() => {
    if (index === slides.length - slidesToShow) {
      setTimeout(() => {
        setIsTransitioning(false);
        setIndex(slidesToShow);
      }, 700);
    }

    if (index === 0) {
      setTimeout(() => {
        setIsTransitioning(false);
        setIndex(slides.length - slidesToShow * 2);
      }, 700);
    }
  }, [index, slides.length, slidesToShow]);

  return (
    <section id="experience" className="section-padding bg-secondary/20 overflow-hidden">
      <div className="container-max mx-auto">

        {/* Header */}
        <div className="text-center mb-14">
          <h2 className="font-heading font-bold text-4xl md:text-5xl lg:text-6xl uppercase tracking-wide">
            A Leadership Retreat
            <span className="block text-gradient-gold mt-2">Like No Other</span>
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto mt-4 text-lg">
            GCC500 is a 3-day immersive experience blending high-powered strategy with Maharashtra's rich cultural ethos.
          </p>
        </div>

        {/* Slider */}
        <div className="relative">
          <div className="overflow-hidden">
            <div
              className="flex"
              style={{
                transform: `translateX(-${index * slideWidth}%)`,
                transition: isTransitioning ? 'transform 0.7s ease-in-out' : 'none',
              }}
            >
              {slides.map((exp, i) => {
                const centerIndex = index + Math.floor(slidesToShow / 2);
                const isActive = i === centerIndex;

                return (
                  <div
                    key={`${exp.title}-${i}`}
                    className="px-4 flex-shrink-0"
                    style={{ width: `${slideWidth}%` }}
                  >
                    <div
                      className={`glass rounded-2xl overflow-hidden h-full transition-all duration-500 ${
                        isActive
                          ? 'scale-100 border border-primary/40'
                          : 'scale-95 opacity-70'
                      }`}
                    >
                      {/* FULL WIDTH IMAGE */}
                      <div className="w-full h-[260px] md:h-[300px] lg:h-[340px] overflow-hidden">
                        <img
                          src={exp.image}
                          alt={exp.title}
                          className="w-full h-full object-cover"
                        />
                      </div>

                      {/* CONTENT */}
                      <div className="p-6 text-center">
                        <h3 className="font-heading font-bold text-lg md:text-xl uppercase tracking-wide mb-3">
                          {exp.title}
                        </h3>
                        <p className="text-muted-foreground text-sm md:text-base leading-relaxed">
                          {exp.description}
                        </p>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Navigation */}
          <div className="flex justify-center gap-6 mt-10">
            <button
              onClick={prev}
              className="w-14 h-14 rounded-full glass flex items-center justify-center hover:bg-primary/10 transition"
            >
              <ChevronLeft className="w-6 h-6" />
            </button>

            <button
              onClick={next}
              className="w-14 h-14 rounded-full glass flex items-center justify-center hover:bg-primary/10 transition"
            >
              <ChevronRight className="w-6 h-6" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ExperienceSection;
