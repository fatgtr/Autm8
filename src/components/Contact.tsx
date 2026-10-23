import { useState } from 'react';
import { Phone, Mail, MapPin, Send, CheckCircle } from 'lucide-react';

export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', phone: '', service: '', message: '' });
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    await new Promise((r) => setTimeout(r, 900));
    setLoading(false);
    setSubmitted(true);
  };

  return (
    <section id="contact" className="py-28 bg-dark-950">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
          {/* Left */}
          <div>
            <span className="inline-block text-brand-400 font-semibold text-sm tracking-widest uppercase mb-4">
              Get in Touch
            </span>
            <h2 className="font-display font-bold text-4xl md:text-5xl text-white leading-tight mb-6">
              Let&apos;s Make It Happen
            </h2>
            <p className="text-dark-300 text-lg leading-relaxed mb-10">
              Contact us for a consultation to achieve your goals with the creativity and quality you
              deserve. We work across the entire country as well as Europe.
            </p>

            <div className="space-y-6">
              {[
                {
                  icon: Phone,
                  label: 'Phone',
                  value: '+61 408 299 796',
                  href: 'tel:+61408299796',
                },
                {
                  icon: Mail,
                  label: 'Email',
                  value: 'central@autm8.com.au',
                  href: 'mailto:central@autm8.com.au',
                },
                {
                  icon: MapPin,
                  label: 'Location',
                  value: 'Based in Sydney, Australia. Projects nationwide & Europe.',
                  href: null,
                },
              ].map((item) => (
                <div key={item.label} className="flex items-start gap-4">
                  <div className="w-11 h-11 bg-brand-500/10 rounded-xl flex items-center justify-center shrink-0">
                    <item.icon className="w-5 h-5 text-brand-400" />
                  </div>
                  <div>
                    <div className="text-dark-400 text-xs font-semibold tracking-wider uppercase mb-1">
                      {item.label}
                    </div>
                    {item.href ? (
                      <a
                        href={item.href}
                        className="text-white font-medium hover:text-brand-300 transition-colors"
                      >
                        {item.value}
                      </a>
                    ) : (
                      <p className="text-white font-medium">{item.value}</p>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Right — form */}
          <div className="bg-dark-900 border border-dark-800 rounded-2xl p-8 md:p-10">
            {submitted ? (
              <div className="flex flex-col items-center justify-center text-center py-12">
                <CheckCircle className="w-16 h-16 text-brand-400 mb-5" />
                <h3 className="font-display font-bold text-2xl text-white mb-3">
                  Message Received
                </h3>
                <p className="text-dark-300 text-sm max-w-xs leading-relaxed">
                  Thanks for reaching out. We will be in touch within one business day to discuss
                  your project.
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5">
                <h3 className="font-display font-bold text-xl text-white mb-1">
                  Request a Consultation
                </h3>
                <p className="text-dark-400 text-sm mb-6">
                  Tell us about your project and we will get back to you promptly.
                </p>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label className="block text-xs font-semibold text-dark-400 uppercase tracking-wider mb-2">
                      Full Name *
                    </label>
                    <input
                      type="text"
                      name="name"
                      required
                      value={form.name}
                      onChange={handleChange}
                      placeholder="John Smith"
                      className="w-full bg-dark-800 border border-dark-700 focus:border-brand-500 rounded-xl px-4 py-3 text-white placeholder-dark-500 text-sm outline-none transition-colors"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-dark-400 uppercase tracking-wider mb-2">
                      Email *
                    </label>
                    <input
                      type="email"
                      name="email"
                      required
                      value={form.email}
                      onChange={handleChange}
                      placeholder="john@example.com"
                      className="w-full bg-dark-800 border border-dark-700 focus:border-brand-500 rounded-xl px-4 py-3 text-white placeholder-dark-500 text-sm outline-none transition-colors"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label className="block text-xs font-semibold text-dark-400 uppercase tracking-wider mb-2">
                      Phone
                    </label>
                    <input
                      type="tel"
                      name="phone"
                      value={form.phone}
                      onChange={handleChange}
                      placeholder="+61 4xx xxx xxx"
                      className="w-full bg-dark-800 border border-dark-700 focus:border-brand-500 rounded-xl px-4 py-3 text-white placeholder-dark-500 text-sm outline-none transition-colors"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-dark-400 uppercase tracking-wider mb-2">
                      Service Interested In
                    </label>
                    <select
                      name="service"
                      value={form.service}
                      onChange={handleChange}
                      className="w-full bg-dark-800 border border-dark-700 focus:border-brand-500 rounded-xl px-4 py-3 text-white text-sm outline-none transition-colors appearance-none"
                    >
                      <option value="" className="bg-dark-800">Select a service...</option>
                      <option value="home-automation" className="bg-dark-800">Home Automation</option>
                      <option value="av" className="bg-dark-800">Audio / Visual</option>
                      <option value="security" className="bg-dark-800">Security & Intercoms</option>
                      <option value="cctv" className="bg-dark-800">CCTV Systems</option>
                      <option value="electrical" className="bg-dark-800">Electrical</option>
                      <option value="strata" className="bg-dark-800">Strata / Commercial</option>
                      <option value="other" className="bg-dark-800">Other</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-dark-400 uppercase tracking-wider mb-2">
                    Tell us about your project
                  </label>
                  <textarea
                    name="message"
                    value={form.message}
                    onChange={handleChange}
                    rows={4}
                    placeholder="Describe your requirements, property type, location..."
                    className="w-full bg-dark-800 border border-dark-700 focus:border-brand-500 rounded-xl px-4 py-3 text-white placeholder-dark-500 text-sm outline-none transition-colors resize-none"
                  />
                </div>

                <button
                  type="submit"
                  disabled={loading}
                  className="w-full flex items-center justify-center gap-2 py-4 bg-brand-500 hover:bg-brand-400 disabled:bg-brand-700 text-white font-semibold rounded-xl transition-all duration-200 hover:shadow-xl hover:shadow-brand-500/30"
                >
                  {loading ? (
                    <span className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                  ) : (
                    <>
                      <Send className="w-4 h-4" />
                      Send Message
                    </>
                  )}
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
