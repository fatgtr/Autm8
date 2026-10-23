import { useState } from 'react';
import { ChevronLeft, ChevronRight, Quote } from 'lucide-react';

const testimonials = [
  {
    body: "Ben Clay was responsible for the setting up of our Smart Home System which included a WiFi network, business connections to the home office and a TV and audio system which were all integrated through the entire house. Ben was exceptional to work with from start to finish. With his thorough knowledge of everything technical, coupled with a friendly yet professional demeanor, he was able to get us through the process with very little stress indeed. I was amazed given the complexities of the job that Ben was able to get everything in sync the first time. Ben went above and beyond what was necessary in order to make us feel confident and at ease with a system we had never experienced before. Once the job was completed Ben was always at hand to help with any queries we had regarding the network. Unlike many others we encountered during the renovation, Ben would always pick up or return our calls immediately if there was anything we needed explained. On more than one occasion Ben would go out of his way to drop in if we needed his help. I would thoroughly recommend Ben for any IT or AV jobs whether small or large and we intend to use him again on our next project.",
    name: 'Name withheld',
    role: 'Client',
  },
  {
    body: "Ben Clay, through his company Autm8, undertook the installation of a number of systems throughout our Milsons Point apartment in 2018–2019. He installed a complete apartment control system, our televisions (both Bang & Olufsen and Sony); in addition, he installed a theatre surround sound plus an audio system throughout our apartment. Sometime later, we installed thermal blinds and controls, outdoor fans and heaters along the length of our balcony. All of these works were undertaken by Ben in a pleasant and competent manner and, even with the complexity of the system, have all worked well. Ben is a highly competent technician and an easy man to work with and understand. I have found his installation skills, his after sales service and his attitude to work exemplary. He has not hesitated to assist me in all follow-up work and with problems as and when they have occurred. I would have no hesitation in recommending Ben Clay for any further work.",
    name: 'Stuart Craig',
    role: 'Client',
  },
  {
    body: "I have found Ben and his team at Autm8 to be honest, reliable and a pleasure to deal with. Their knowledge of the latest products and technologies has surpassed my expectations. I am kept informed when work has been completed via a daily progress report. I would highly recommend Autm8 to anyone who is looking for a professional company to deal with.",
    name: 'M. Carr',
    role: 'Client',
  },
  {
    body: "At PSR, we develop interactive e-learning programs for the international oil industry using 3D models and animations to create a virtual learning environment. With offices in Sydney, the UK and Croatia, we are totally dependent on the internet. We recently moved premises and, despite rigorously following Telstra changeover procedures, discovered that we did not have telephone or ADSL service. After two days with no service we called in Autm8 Solutions who identified the cause of the problem as a crossed pair in the pit outside the premises. Autm8 Solutions spent several painful hours contacting Telstra Technical Support who eventually admitted that the fault was their responsibility. After 16 days with no service, Autm8 Solutions then installed our internet system and we managed to resume normal operations. Frankly, without the initiative and sheer determination of Autm8 Solutions, I doubt that we would ever have got this problem resolved and I have no hesitation in confidently recommending their services. They put Telstra to shame, that's for sure.",
    name: 'Ed',
    role: 'Director, PSR Refining Services Pty Ltd',
  },
  {
    body: "Autm8 were one of 3 companies I had quote to do our garden lighting and exterior power. I elected to go with them not because they were the cheapest quote but because they instilled confidence in what they were going to do and picked up on several important issues that the others had neglected to. Ben was polite, approachable and professional in all aspects of the quotation and explained in depth exactly why he had specified each part of the equipment for the job. The work was carried out within the time suggested and he removed all of the packaging and cleaned up after the job which was fantastic. The end result way exceeded my expectations and we couldn't be more delighted. We have no hesitation in offering the highest recommendation to Autm8 and will be using them exclusively in the future.",
    name: 'J. Lewis',
    role: 'Client',
  },
];

function Avatar({ name }: { name: string }) {
  const initials = name
    .split(' ')
    .filter((w) => w !== 'withheld')
    .map((w) => w[0])
    .slice(0, 2)
    .join('')
    .toUpperCase();

  return (
    <div className="w-12 h-12 rounded-full bg-brand-500/15 border border-brand-500/30 flex items-center justify-center shrink-0">
      <span className="text-brand-500 font-bold text-sm">{initials}</span>
    </div>
  );
}

export default function Testimonials() {
  const [index, setIndex] = useState(0);

  const prev = () => setIndex((i) => (i - 1 + testimonials.length) % testimonials.length);
  const next = () => setIndex((i) => (i + 1) % testimonials.length);

  const t = testimonials[index];

  return (
    <section id="testimonials" className="py-28 bg-dark-950 overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <span className="inline-block text-brand-400 font-semibold text-sm tracking-widest uppercase mb-4">
            Client Testimonials
          </span>
          <h2 className="font-display font-bold text-4xl md:text-5xl text-white leading-tight">
            What Our Clients Say
          </h2>
        </div>

        {/* Cards row — show 1 focused + peek on either side */}
        <div className="relative flex items-center gap-6">
          {/* Prev button */}
          <button
            onClick={prev}
            className="shrink-0 w-11 h-11 rounded-full bg-dark-800 hover:bg-brand-500 border border-dark-700 hover:border-brand-500 flex items-center justify-center transition-all duration-200 group z-10"
            aria-label="Previous testimonial"
          >
            <ChevronLeft className="w-5 h-5 text-dark-300 group-hover:text-white transition-colors" />
          </button>

          {/* Testimonial card */}
          <div className="flex-1 min-w-0">
            <div className="relative bg-dark-900 border border-dark-700 rounded-3xl p-8 md:p-12">
              {/* Decorative quote */}
              <div className="absolute top-8 right-8 md:top-10 md:right-10 opacity-10">
                <Quote className="w-20 h-20 text-brand-400 fill-brand-400" />
              </div>

              {/* Stars */}
              <div className="flex gap-1 mb-8">
                {Array.from({ length: 5 }).map((_, i) => (
                  <svg key={i} className="w-5 h-5 text-amber-400 fill-amber-400" viewBox="0 0 20 20">
                    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                  </svg>
                ))}
              </div>

              {/* Quote body */}
              <blockquote className="text-dark-200 text-base md:text-lg leading-relaxed mb-10 max-w-4xl">
                &ldquo;{t.body}&rdquo;
              </blockquote>

              {/* Author */}
              <div className="flex items-center gap-4">
                <Avatar name={t.name} />
                <div>
                  <p className="font-display font-semibold text-white">{t.name}</p>
                  <p className="text-dark-400 text-sm">{t.role}</p>
                </div>
              </div>
            </div>
          </div>

          {/* Next button */}
          <button
            onClick={next}
            className="shrink-0 w-11 h-11 rounded-full bg-dark-800 hover:bg-brand-500 border border-dark-700 hover:border-brand-500 flex items-center justify-center transition-all duration-200 group z-10"
            aria-label="Next testimonial"
          >
            <ChevronRight className="w-5 h-5 text-dark-300 group-hover:text-white transition-colors" />
          </button>
        </div>

        {/* Dot indicators */}
        <div className="flex justify-center gap-2.5 mt-10">
          {testimonials.map((_, i) => (
            <button
              key={i}
              onClick={() => setIndex(i)}
              className={`transition-all duration-300 rounded-full ${
                i === index
                  ? 'w-8 h-2.5 bg-brand-500'
                  : 'w-2.5 h-2.5 bg-dark-700 hover:bg-dark-500'
              }`}
              aria-label={`Go to testimonial ${i + 1}`}
            />
          ))}
        </div>

        {/* Counter */}
        <p className="text-center text-dark-500 text-sm mt-5">
          {index + 1} of {testimonials.length}
        </p>
      </div>
    </section>
  );
}
