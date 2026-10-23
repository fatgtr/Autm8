import { useState, useEffect, useCallback } from 'react';
import { ArrowRight, ChevronDown, ChevronLeft, ChevronRight } from 'lucide-react';

const slides = [
  {
    url: 'https://autm8.com.au/wp-content/uploads/2019/10/CrestronHome_Lifestyle_Stairs-2_1920.jpg',
    label: 'Luxury Staircase Automation',
  },
  {
    url: 'https://autm8.com.au/wp-content/uploads/2019/10/CrestronHome_Lifestyle_HomeTheater_v2_1920.jpg',
    label: 'Dedicated Home Theatre',
  },
  {
    url: 'https://autm8.com.au/wp-content/uploads/2019/10/CrestronHome_Lifestyle_Kitchen-2_1920.jpg',
    label: 'Smart Kitchen Integration',
  },
  {
    url: 'https://autm8.com.au/wp-content/uploads/2019/10/CrestronHome_Lifestyle_Mobile-1_1920.jpg',
    label: 'Control at Your Fingertips',
  },
];

export default function Hero() {
  const [current, setCurrent] = useState(0);
  const [transitioning, setTransitioning] = useState(false);

  const scrollTo = (href: string) => {
    const el = document.querySelector(href);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  const goTo = useCallback(
    (index: number) => {
      if (transitioning) return;
      setTransitioning(true);
      setTimeout(() => {
        setCurrent(index);
        setTransitioning(false);
      }, 400);
    },
    [transitioning]
  );

  const next = useCallback(() => goTo((current + 1) % slides.length), [current, goTo]);
  const prev = useCallback(
    () => goTo((current - 1 + slides.length) % slides.length),
    [current, goTo]
  );

  useEffect(() => {
    const timer = setInterval(next, 6000);
    return () => clearInterval(timer);
  }, [next]);

  return (
    <section id="home" className="relative min-h-screen flex flex-col overflow-hidden">
      {/* Slideshow backgrounds */}
      {slides.map((slide, i) => (
        <div
          key={slide.url}
          className="absolute inset-0 transition-opacity duration-700 ease-in-out"
          style={{ opacity: i === current && !transitioning ? 1 : 0 }}
        >
          <img
            src={slide.url}
            alt={slide.label}
            className="w-full h-full object-cover object-center"
            loading={i === 0 ? 'eager' : 'lazy'}
          />
        </div>
      ))}

      {/* Overlays */}
      <div className="absolute inset-0 bg-dark-950/65" />
      <div className="absolute bottom-0 left-0 right-0 h-56 bg-gradient-to-t from-dark-950 to-transparent" />
      <div
        className="absolute inset-0 opacity-[0.04]"
        style={{
          backgroundImage: `linear-gradient(rgba(255,255,255,0.15) 1px, transparent 1px),
            linear-gradient(90deg, rgba(255,255,255,0.15) 1px, transparent 1px)`,
          backgroundSize: '80px 80px',
        }}
      />

      {/* Main content — occupies all available space above the bottom bar */}
      <div className="relative z-10 flex-1 flex flex-col items-center justify-center text-center px-6 lg:px-8 pt-28 pb-48">
        <div className="max-w-4xl w-full mx-auto space-y-6">
          {/* Badge */}
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-brand-500/20 border border-brand-500/30 rounded-full text-brand-300 text-sm font-medium animate-fade-in">
            <span className="w-2 h-2 bg-brand-400 rounded-full animate-pulse" />
            Sydney Based · Australia Wide &amp; Europe
          </div>

          {/* Heading */}
          <h1 className="font-display font-extrabold text-white leading-[1.1] animate-fade-up">
            <span className="block text-4xl sm:text-5xl md:text-6xl lg:text-7xl">
              Delivering More Than
            </span>
            <span className="block text-4xl sm:text-5xl md:text-6xl lg:text-7xl text-brand-400">
              Just Automation
            </span>
          </h1>

          {/* Subheading */}
          <p className="text-base md:text-lg text-white/70 max-w-2xl mx-auto leading-relaxed animate-fade-up animate-delay-100">
            Creating seamless technology experiences for luxury homes and strata complexes.
            From inception to completion, we simplify the complex.
          </p>

          {/* Brand tags */}
          <p className="text-sm text-white/45 max-w-xl mx-auto animate-fade-up animate-delay-200">
            Crestron &bull; Schneider Electric &bull; Sonance &bull; Inner Range &bull; Akuvox &bull; CCTV &bull; Licensed Electrician
          </p>

          {/* CTAs */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center pt-2 animate-fade-up animate-delay-300">
            <button
              onClick={() => scrollTo('#contact')}
              className="group flex items-center gap-2 px-8 py-4 bg-brand-500 hover:bg-brand-400 text-white font-semibold rounded-xl transition-all duration-200 hover:shadow-2xl hover:shadow-brand-500/40 hover:-translate-y-1"
            >
              Book a Consultation
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </button>
            <button
              onClick={() => scrollTo('#projects')}
              className="flex items-center gap-2 px-8 py-4 bg-white/10 hover:bg-white/20 text-white font-semibold rounded-xl transition-all duration-200 border border-white/20 hover:border-white/40 backdrop-blur-sm"
            >
              View Our Work
            </button>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-3 gap-6 sm:gap-10 max-w-lg mx-auto pt-8 animate-fade-up animate-delay-400">
            {[
              { value: '17+', label: 'Years in Business' },
              { value: '500+', label: 'Projects Completed' },
              { value: '100%', label: 'Licensed & Insured' },
            ].map((stat) => (
              <div key={stat.label} className="text-center">
                <div className="font-display font-bold text-2xl sm:text-3xl text-white mb-1">
                  {stat.value}
                </div>
                <div className="text-xs sm:text-sm text-white/50 leading-tight">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Bottom bar: dots + label + scroll — fixed band above the fold edge */}
      <div className="relative z-20 flex flex-col items-center gap-3 pb-8">
        {/* Dot indicators */}
        <div className="flex items-center gap-2">
          {slides.map((slide, i) => (
            <button
              key={i}
              onClick={() => goTo(i)}
              aria-label={slide.label}
              className={`transition-all duration-300 rounded-full ${
                i === current ? 'w-8 h-2 bg-brand-400' : 'w-2 h-2 bg-white/35 hover:bg-white/60'
              }`}
            />
          ))}
        </div>

        {/* Slide label */}
        <span className="text-white/35 text-xs tracking-widest uppercase">
          {slides[current].label}
        </span>

        {/* Scroll cue */}
        <button
          onClick={() => scrollTo('#about')}
          className="text-white/30 hover:text-white/70 transition-colors animate-bounce mt-1"
          aria-label="Scroll down"
        >
          <ChevronDown className="w-6 h-6" />
        </button>
      </div>

      {/* Side arrow controls */}
      <button
        onClick={prev}
        className="absolute left-4 md:left-8 top-1/2 -translate-y-1/2 z-20 w-11 h-11 bg-white/10 hover:bg-white/20 border border-white/20 hover:border-white/40 rounded-full flex items-center justify-center text-white backdrop-blur-sm transition-all duration-200 hover:scale-110"
        aria-label="Previous slide"
      >
        <ChevronLeft className="w-5 h-5" />
      </button>
      <button
        onClick={next}
        className="absolute right-4 md:right-8 top-1/2 -translate-y-1/2 z-20 w-11 h-11 bg-white/10 hover:bg-white/20 border border-white/20 hover:border-white/40 rounded-full flex items-center justify-center text-white backdrop-blur-sm transition-all duration-200 hover:scale-110"
        aria-label="Next slide"
      >
        <ChevronRight className="w-5 h-5" />
      </button>
    </section>
  );
}
