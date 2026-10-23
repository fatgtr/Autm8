import { useState } from 'react';
import { Plus, Minus } from 'lucide-react';

const faqs = [
  {
    q: 'How long does the process take?',
    a: 'Project timelines vary based on scope and complexity. A straightforward home theatre or audio system can be completed in a few days, while a whole-home automation build may take several weeks. We provide a detailed project schedule during the design phase so you always know what to expect.',
  },
  {
    q: 'How much does all this cost?',
    a: 'Every project is priced individually based on your requirements, property size, and chosen systems. We provide detailed, transparent quotes with no hidden costs. We work across a broad range of budgets and can suggest value-engineered options without compromising on quality.',
  },
  {
    q: 'Do you have service agreements?',
    a: 'Yes. We offer ongoing service and maintenance agreements that cover remote monitoring, firmware updates, preventative maintenance, and priority response. After-sales support is a core part of what we do, and it is how we have maintained long-term client relationships since 2008.',
  },
  {
    q: 'Can you do FIFO work?',
    a: 'Absolutely. We have extensive experience with fly-in fly-out project delivery across regional and remote Australia. Our team is mobile and equipped to deliver the same quality of work regardless of location.',
  },
  {
    q: 'Is my job too small for you?',
    a: 'No job is too small. Whether it is a single room upgrade, a new speaker install, or a full smart home build, we bring the same level of care and professionalism to every project. We genuinely enjoy helping people get more from their technology.',
  },
  {
    q: 'How do I know you are able to deliver?',
    a: 'We have been delivering results since 2008. Our director holds a Qualified Electrician licence plus specialist certifications across Crestron, Sonance, security, and CCTV. We carry all relevant licences and insurances, and our track record speaks for itself, with hundreds of completed projects across Australia and Europe.',
  },
];

export default function FAQ() {
  const [open, setOpen] = useState<number | null>(null);

  return (
    <section id="faq" className="py-28 bg-white">
      <div className="max-w-4xl mx-auto px-6 lg:px-8">
        <div className="text-center mb-16">
          <span className="inline-block text-brand-500 font-semibold text-sm tracking-widest uppercase mb-4">
            Common Questions
          </span>
          <h2 className="font-display font-bold text-4xl md:text-5xl text-dark-950 leading-tight">
            Got Questions? We Have Answers.
          </h2>
        </div>

        <div className="space-y-3">
          {faqs.map((faq, i) => (
            <div
              key={i}
              className="border border-dark-100 rounded-xl overflow-hidden transition-all duration-200 hover:border-brand-200"
            >
              <button
                className="w-full flex items-center justify-between gap-4 px-7 py-5 text-left hover:bg-dark-50 transition-colors"
                onClick={() => setOpen(open === i ? null : i)}
              >
                <span className="font-semibold text-dark-900 text-base">{faq.q}</span>
                <span className="shrink-0 w-7 h-7 bg-brand-50 rounded-full flex items-center justify-center">
                  {open === i ? (
                    <Minus className="w-4 h-4 text-brand-500" />
                  ) : (
                    <Plus className="w-4 h-4 text-brand-500" />
                  )}
                </span>
              </button>
              <div
                className={`overflow-hidden transition-all duration-300 ${
                  open === i ? 'max-h-64' : 'max-h-0'
                }`}
              >
                <p className="px-7 pb-6 text-dark-600 text-sm leading-relaxed">{faq.a}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
