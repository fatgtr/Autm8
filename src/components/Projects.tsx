import { ArrowRight, MapPin } from 'lucide-react';

const projects = [
  {
    title: 'Sunrise Residence',
    subtitle: 'Sydney, NSW',
    category: 'Luxury Home Automation',
    description:
      'A contemporary building surrounded by soothing water features. Full Crestron integration, Sonance whole-home audio, and automated lighting zones that respond to natural rhythms.',
    tags: ['Crestron', 'Sonance', 'Lighting Control', 'CCTV'],
    image: 'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=800&q=80',
    accent: 'from-amber-500/20 to-orange-600/10',
  },
  {
    title: 'Singapore Residence',
    subtitle: 'Singapore',
    category: 'Asian Inspired Home',
    description:
      'An Asian-inspired residence featuring light, bright spaces with hidden automation. Technology disappears into the architecture, invisible until needed.',
    tags: ['Schneider Electric', 'Akuvox', 'Security', 'AV Integration'],
    image: 'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=800&q=80',
    accent: 'from-emerald-500/20 to-teal-600/10',
  },
  {
    title: 'Danish Project',
    subtitle: 'Copenhagen, Denmark',
    category: 'Architectural Integration',
    description:
      'Striking contemporary architecture on the outside contrasts with seamlessly hidden technology inside. A showcase of how automation can be truly invisible.',
    tags: ['Crestron', 'Inner Range', 'Lighting', 'Intercom'],
    image: 'https://images.unsplash.com/photo-1600585154526-990dced4db0d?w=800&q=80',
    accent: 'from-sky-500/20 to-blue-600/10',
  },
  {
    title: 'Strata Complex',
    subtitle: 'Sydney CBD, NSW',
    category: 'Strata & Commercial',
    description:
      'Multi-building strata development with centralised access control, building-wide CCTV, Akuvox IP intercoms, and a unified building management interface.',
    tags: ['Akuvox', 'CCTV', 'Access Control', 'BMS'],
    image: 'https://images.unsplash.com/photo-1486325212027-8081e485255e?w=800&q=80',
    accent: 'from-slate-500/20 to-gray-600/10',
  },
];

export default function Projects() {
  return (
    <section id="projects" className="py-28 bg-dark-50">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-16">
          <div className="max-w-xl">
            <span className="inline-block text-brand-500 font-semibold text-sm tracking-widest uppercase mb-4">
              Our Portfolio
            </span>
            <h2 className="font-display font-bold text-4xl md:text-5xl text-dark-950 leading-tight">
              A Sample of Our Best Work
            </h2>
          </div>
          <a
            href="#contact"
            onClick={(e) => {
              e.preventDefault();
              document.querySelector('#contact')?.scrollIntoView({ behavior: 'smooth' });
            }}
            className="group flex items-center gap-2 text-brand-500 font-semibold hover:text-brand-600 transition-colors shrink-0"
          >
            Discuss Your Project
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </a>
        </div>

        {/* Project grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {projects.map((project, i) => (
            <article
              key={project.title}
              className="group relative bg-white rounded-2xl overflow-hidden border border-dark-100 hover:border-dark-200 shadow-sm hover:shadow-2xl hover:shadow-dark-900/10 transition-all duration-400 hover:-translate-y-1"
            >
              {/* Image */}
              <div className="relative h-52 overflow-hidden">
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                />
                <div className={`absolute inset-0 bg-gradient-to-br ${project.accent}`} />
                <div className="absolute top-4 left-4">
                  <span className="px-3 py-1 bg-white/90 backdrop-blur-sm rounded-full text-xs font-semibold text-dark-700">
                    {project.category}
                  </span>
                </div>
              </div>

              {/* Content */}
              <div className="p-7">
                <div className="flex items-start justify-between gap-4 mb-3">
                  <h3 className="font-display font-bold text-xl text-dark-900">{project.title}</h3>
                  <div className="flex items-center gap-1 text-dark-400 text-xs shrink-0 mt-1">
                    <MapPin className="w-3.5 h-3.5" />
                    {project.subtitle}
                  </div>
                </div>
                <p className="text-dark-600 text-sm leading-relaxed mb-5">{project.description}</p>
                <div className="flex flex-wrap gap-2">
                  {project.tags.map((tag) => (
                    <span
                      key={tag}
                      className="px-3 py-1 bg-brand-50 text-brand-600 rounded-full text-xs font-medium"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </article>
          ))}
        </div>

        {/* Bottom CTA */}
        <div className="mt-16 text-center">
          <p className="text-dark-500 mb-6 text-lg">
            Every project is unique. Let&apos;s talk about yours.
          </p>
          <a
            href="#contact"
            onClick={(e) => {
              e.preventDefault();
              document.querySelector('#contact')?.scrollIntoView({ behavior: 'smooth' });
            }}
            className="inline-flex items-center gap-2 px-8 py-4 bg-brand-500 hover:bg-brand-400 text-white font-semibold rounded-xl transition-all duration-200 hover:shadow-xl hover:shadow-brand-500/30 hover:-translate-y-0.5"
          >
            Start Your Project
            <ArrowRight className="w-4 h-4" />
          </a>
        </div>
      </div>
    </section>
  );
}
