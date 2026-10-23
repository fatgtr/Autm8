import { useRef } from 'react';
import {
  Home,
  Building2,
  HardHat,
  Briefcase,
  Leaf,
  Zap,
  Shield,
  Wifi,
  Volume2,
  Lightbulb,
  Camera,
  DoorOpen,
} from 'lucide-react';

const clientTypes = [
  {
    icon: Home,
    title: 'Home Owners',
    description:
      'Building your dream home, renovating, or just tired of seven remotes on the coffee table? We tailor a seamless solution that suits your lifestyle.',
  },
  {
    icon: Building2,
    title: 'Strata Complexes',
    description:
      'Full-scale automation and security for multi-dwelling developments. We understand the unique demands of strata environments.',
  },
  {
    icon: HardHat,
    title: 'Developers',
    description:
      'Cost-effective, stand-out solutions that make your developments outshine the competition. We speak your language, on time and on budget.',
  },
  {
    icon: Briefcase,
    title: 'Consultants',
    description:
      'Progress through your project with confidence. We back you with a skill set that not only delivers your client\'s needs but aims to exceed them.',
  },
  {
    icon: Leaf,
    title: 'Landscape Architects',
    description:
      'As lighting transformed gardens at night, sound transforms them day and night. We design audio experiences that set the mood in any outdoor space.',
  },
  {
    icon: Zap,
    title: 'Trades',
    description:
      'Snookered on a job? Our director was a Sparkie for 17 years. We take a practical, best-practice approach and hold all relevant licences and insurances.',
  },
];

const capabilities = [
  { icon: Wifi, label: 'Home Automation', sub: 'Crestron & Schneider Electric' },
  { icon: Volume2, label: 'Whole-Home Audio', sub: 'Sonance Certified' },
  { icon: Shield, label: 'Security Systems', sub: 'Inner Range & Akuvox' },
  { icon: Camera, label: 'CCTV Systems', sub: 'HD Surveillance' },
  { icon: Lightbulb, label: 'Lighting Control', sub: 'Scenes & Schedules' },
  { icon: DoorOpen, label: 'Access & Intercoms', sub: 'Akuvox IP Systems' },
];

export default function Services() {
  const gridRef = useRef<HTMLDivElement>(null);

  return (
    <section id="services" className="py-28 bg-dark-950">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-20">
          <span className="inline-block text-brand-400 font-semibold text-sm tracking-widest uppercase mb-4">
            What We Do
          </span>
          <h2 className="font-display font-bold text-4xl md:text-5xl text-white leading-tight mb-6">
            A Full Spectrum of Expertise
          </h2>
          <p className="text-dark-300 text-lg leading-relaxed">
            With decades of on-site and behind-the-scenes experience, we offer a comprehensive range
            of services across automation, electrical, security, and AV integration.
          </p>
        </div>

        {/* Capabilities grid */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4 mb-20">
          {capabilities.map((cap) => (
            <div
              key={cap.label}
              className="group bg-dark-900 border border-dark-800 hover:border-brand-500/50 rounded-xl p-5 text-center transition-all duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-brand-500/10"
            >
              <div className="w-12 h-12 bg-brand-500/10 rounded-lg flex items-center justify-center mx-auto mb-3 group-hover:bg-brand-500/20 transition-colors">
                <cap.icon className="w-6 h-6 text-brand-400" />
              </div>
              <div className="text-white font-semibold text-sm mb-1">{cap.label}</div>
              <div className="text-dark-400 text-xs">{cap.sub}</div>
            </div>
          ))}
        </div>

        {/* Client types */}
        <div className="mb-12">
          <h3 className="font-display font-bold text-2xl text-white text-center mb-12">
            Who We Work With
          </h3>
          <div ref={gridRef} className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {clientTypes.map((item, i) => (
              <div
                key={item.title}
                className="group bg-dark-900 border border-dark-800 hover:border-brand-500/40 rounded-2xl p-7 transition-all duration-300 hover:-translate-y-1 hover:shadow-2xl hover:shadow-brand-500/10"
                style={{ animationDelay: `${i * 80}ms` }}
              >
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-brand-500/10 rounded-xl flex items-center justify-center shrink-0 group-hover:bg-brand-500/20 transition-colors">
                    <item.icon className="w-6 h-6 text-brand-400" />
                  </div>
                  <div>
                    <h4 className="font-display font-bold text-white text-lg mb-2">{item.title}</h4>
                    <p className="text-dark-400 text-sm leading-relaxed">{item.description}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Qualifications banner */}
        <div className="mt-16 bg-gradient-to-r from-brand-600 to-brand-700 rounded-2xl p-8 md:p-10 flex flex-col md:flex-row items-center justify-between gap-6">
          <div>
            <h3 className="font-display font-bold text-white text-2xl mb-2">
              Fully Licensed & Insured
            </h3>
            <p className="text-brand-100 text-sm leading-relaxed max-w-xl">
              Our director holds a Qualified Electrician licence alongside specialist certifications in
              CCTV, home automation, and security systems. All work meets Australian Standards and
              regulatory requirements.
            </p>
          </div>
          <a
            href="#contact"
            onClick={(e) => {
              e.preventDefault();
              document.querySelector('#contact')?.scrollIntoView({ behavior: 'smooth' });
            }}
            className="shrink-0 px-7 py-3.5 bg-white text-brand-700 font-semibold rounded-xl hover:bg-brand-50 transition-colors shadow-lg"
          >
            Talk to an Expert
          </a>
        </div>
      </div>
    </section>
  );
}
