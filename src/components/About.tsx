import { useEffect, useRef } from 'react';
import { Search, PenTool, Wrench, HeartHandshake } from 'lucide-react';

const steps = [
  {
    icon: Search,
    title: 'Consultation',
    description:
      'It all starts here. We find out your basic requirements and start piecing together the basis of a solution tailored specifically for you.',
  },
  {
    icon: PenTool,
    title: 'Design',
    description:
      'We design a solution to meet or exceed your requirements, fully documented so everyone knows exactly what to expect before work begins.',
  },
  {
    icon: Wrench,
    title: 'Installation',
    description:
      'We designed it, so we install it. Using our own project management and staff means tighter control and a superior finished result.',
  },
  {
    icon: HeartHandshake,
    title: 'After Sales',
    description:
      'We stand behind every project. After-sales training and ongoing support are the foundation of our long-term client relationships.',
  },
];

function useInView(ref: React.RefObject<Element>, threshold = 0.15) {
  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('in-view');
        }
      },
      { threshold }
    );
    const el = ref.current;
    if (el) observer.observe(el);
    return () => { if (el) observer.unobserve(el); };
  }, [ref, threshold]);
}

export default function About() {
  const sectionRef = useRef<HTMLDivElement>(null);
  useInView(sectionRef as React.RefObject<Element>);

  return (
    <section id="about" className="py-28 bg-white">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        {/* Intro */}
        <div className="max-w-3xl mb-20">
          <span className="inline-block text-brand-500 font-semibold text-sm tracking-widest uppercase mb-4">
            About Autm8 Solutions
          </span>
          <h2 className="font-display font-bold text-4xl md:text-5xl text-dark-950 leading-tight mb-6">
            Turning Ideas Into Reality Since 2008
          </h2>
          <p className="text-dark-600 text-lg leading-relaxed mb-4">
            Since its inception in 2008, Autm8 Solutions has completed hundreds of projects across
            Domestic, Commercial and Industrial sectors throughout Australia and Europe. Our director
            brings 17+ years of hands-on electrical experience, ensuring every project is grounded in
            real-world practicality.
          </p>
          <p className="text-dark-600 text-lg leading-relaxed">
            Whether you require a home theatre, a complete integrated living experience, or a
            full-scale strata automation system. Our team works with you to deliver on budget and on
            time. We specialise in luxury homes and strata complexes, with a portfolio that speaks for
            itself.
          </p>
        </div>

        {/* Process steps */}
        <div ref={sectionRef} className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {steps.map((step, i) => (
            <div
              key={step.title}
              className="group relative opacity-0 translate-y-6 transition-all duration-700 [.in-view_&]:opacity-100 [.in-view_&]:translate-y-0"
              style={{ transitionDelay: `${i * 120}ms` }}
            >
              {/* Connector line */}
              {i < steps.length - 1 && (
                <div className="hidden lg:block absolute top-8 left-full w-full h-px bg-gradient-to-r from-brand-200 to-transparent z-0" />
              )}

              <div className="relative z-10 bg-dark-50 rounded-2xl p-7 h-full border border-dark-100 group-hover:border-brand-200 group-hover:shadow-xl group-hover:shadow-brand-500/8 transition-all duration-300 group-hover:-translate-y-1">
                <div className="w-14 h-14 bg-brand-500/10 rounded-xl flex items-center justify-center mb-5 group-hover:bg-brand-500/20 transition-colors">
                  <step.icon className="w-7 h-7 text-brand-500" />
                </div>
                <div className="text-xs font-bold text-brand-400 tracking-widest uppercase mb-2">
                  Step {i + 1}
                </div>
                <h3 className="font-display font-bold text-xl text-dark-900 mb-3">{step.title}</h3>
                <p className="text-dark-600 text-sm leading-relaxed">{step.description}</p>
              </div>
            </div>
          ))}
        </div>

        {/* Brand logos */}
        <div className="mt-20 pt-14 border-t border-dark-100">
          <p className="text-center text-sm font-semibold text-dark-400 tracking-widest uppercase mb-10">
            Certified Partners & Brands
          </p>
          <div className="flex flex-wrap justify-center items-center gap-x-12 gap-y-6">
            {['Crestron', 'Schneider Electric', 'Sonance', 'Inner Range', 'Akuvox', 'CCTV Systems'].map((brand) => (
              <span
                key={brand}
                className="text-dark-400 font-display font-semibold text-base hover:text-brand-500 transition-colors"
              >
                {brand}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
