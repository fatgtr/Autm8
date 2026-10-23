import { Zap, Phone, Mail, MapPin, Facebook, Instagram, Linkedin } from 'lucide-react';

const footerLinks = {
  Services: [
    'Home Automation',
    'Whole-Home Audio',
    'Security Systems',
    'CCTV & Surveillance',
    'Lighting Control',
    'Intercom Systems',
  ],
  Company: ['About Us', 'Our Process', 'Portfolio', 'FAQ', 'Contact'],
};

export default function Footer() {
  const scrollTo = (href: string) => {
    document.querySelector(href)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <footer className="bg-dark-950 border-t border-dark-800">
      <div className="max-w-7xl mx-auto px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-14">
          {/* Brand */}
          <div className="lg:col-span-1">
            <a
              href="#home"
              onClick={(e) => { e.preventDefault(); scrollTo('#home'); }}
              className="flex items-center gap-2.5 group mb-5"
            >
              <div className="w-9 h-9 bg-brand-500 rounded-lg flex items-center justify-center">
                <Zap className="w-5 h-5 text-white" />
              </div>
              <div>
                <span className="font-display font-bold text-white text-lg tracking-tight">Autm8</span>
                <span className="font-display font-normal text-brand-400 text-lg tracking-tight"> Solutions</span>
              </div>
            </a>
            <p className="text-dark-400 text-sm leading-relaxed mb-6">
              Sydney&apos;s specialist in luxury home automation, integrated security, AV, and
              electrical, delivering seamless technology experiences since 2008.
            </p>
            <div className="flex gap-3">
              {[Facebook, Instagram, Linkedin].map((Icon, i) => (
                <a
                  key={i}
                  href="#"
                  className="w-9 h-9 bg-dark-800 hover:bg-brand-500 rounded-lg flex items-center justify-center transition-colors group"
                  aria-label="Social"
                >
                  <Icon className="w-4 h-4 text-dark-400 group-hover:text-white transition-colors" />
                </a>
              ))}
            </div>
          </div>

          {/* Services */}
          <div>
            <h4 className="font-display font-semibold text-white text-sm tracking-wider uppercase mb-5">
              Services
            </h4>
            <ul className="space-y-3">
              {footerLinks.Services.map((item) => (
                <li key={item}>
                  <a
                    href="#services"
                    onClick={(e) => { e.preventDefault(); scrollTo('#services'); }}
                    className="text-dark-400 hover:text-white text-sm transition-colors"
                  >
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Company */}
          <div>
            <h4 className="font-display font-semibold text-white text-sm tracking-wider uppercase mb-5">
              Company
            </h4>
            <ul className="space-y-3">
              {[
                { label: 'About Us', href: '#about' },
                { label: 'Our Process', href: '#about' },
                { label: 'Portfolio', href: '#projects' },
                { label: 'FAQ', href: '#faq' },
                { label: 'Contact', href: '#contact' },
              ].map((item) => (
                <li key={item.label}>
                  <a
                    href={item.href}
                    onClick={(e) => { e.preventDefault(); scrollTo(item.href); }}
                    className="text-dark-400 hover:text-white text-sm transition-colors"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-display font-semibold text-white text-sm tracking-wider uppercase mb-5">
              Contact
            </h4>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <Phone className="w-4 h-4 text-brand-400 mt-0.5 shrink-0" />
                <a href="tel:+61408299796" className="text-dark-400 hover:text-white text-sm transition-colors">
                  +61 408 299 796
                </a>
              </li>
              <li className="flex items-start gap-3">
                <Mail className="w-4 h-4 text-brand-400 mt-0.5 shrink-0" />
                <a href="mailto:central@autm8.com.au" className="text-dark-400 hover:text-white text-sm transition-colors break-all">
                  central@autm8.com.au
                </a>
              </li>
              <li className="flex items-start gap-3">
                <MapPin className="w-4 h-4 text-brand-400 mt-0.5 shrink-0" />
                <span className="text-dark-400 text-sm">
                  Based in Sydney, Australia.<br />
                  Projects nationwide &amp; Europe.
                </span>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="border-t border-dark-800 pt-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-dark-500 text-xs">
            &copy; {new Date().getFullYear()} Autm8 Solutions. All rights reserved.
          </p>
          <div className="flex gap-6">
            <a href="#" className="text-dark-500 hover:text-dark-300 text-xs transition-colors">
              Privacy Policy
            </a>
            <a href="#" className="text-dark-500 hover:text-dark-300 text-xs transition-colors">
              Terms &amp; Conditions
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
