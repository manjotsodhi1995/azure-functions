import React from 'react';

const testimonials = [
  {
    quote:
      'NexaTech transformed our entire infrastructure in 6 months. We went from constant downtime to 99.99% availability. Their team feels like an extension of ours.',
    name: 'Sarah Chen',
    role: 'CTO, FinVault',
    company: 'FinVault',
  },
  {
    quote:
      'The level of technical depth and strategic thinking is unmatched. They didn\'t just build what we asked for — they challenged our assumptions and delivered something better.',
    name: 'Marcus Rodriguez',
    role: 'VP Engineering, MedSync',
    company: 'MedSync',
  },
  {
    quote:
      'We evaluated 12 agencies before choosing NexaTech. Best decision we made. They delivered our platform 3 weeks ahead of schedule and 15% under budget.',
    name: 'Aisha Patel',
    role: 'CEO, LogiTrack',
    company: 'LogiTrack',
  },
];

const Testimonials = () => {
  return (
    <section id="testimonials" className="relative py-32 overflow-hidden">
      {/* Background */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-primary-600/8 rounded-full blur-[150px]" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-20">
          <span className="text-primary-400 font-semibold text-sm tracking-widest uppercase mb-4 block">
            Testimonials
          </span>
          <h2 className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight mb-6">
            Trusted by
            <br />
            <span className="text-gradient">industry leaders</span>
          </h2>
        </div>

        {/* Testimonials Grid */}
        <div className="grid md:grid-cols-3 gap-8">
          {testimonials.map((testimonial) => (
            <div
              key={testimonial.name}
              className="glass rounded-3xl p-8 flex flex-col justify-between hover:-translate-y-1 transition-all duration-500 hover:shadow-2xl hover:shadow-primary-900/10"
            >
              {/* Quote Mark */}
              <div>
                <div className="text-5xl font-serif text-primary-500/30 leading-none mb-4">
                  &ldquo;
                </div>
                <p className="text-dark-200 leading-relaxed text-lg mb-8">
                  {testimonial.quote}
                </p>
              </div>

              {/* Author */}
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-full bg-gradient-to-br from-primary-500 to-primary-700 flex items-center justify-center text-white font-bold text-lg">
                  {testimonial.name.charAt(0)}
                </div>
                <div>
                  <div className="font-semibold text-white">
                    {testimonial.name}
                  </div>
                  <div className="text-sm text-dark-400">{testimonial.role}</div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Logos Strip */}
        <div className="mt-20 text-center">
          <p className="text-sm text-dark-500 mb-8 tracking-widest uppercase font-medium">
            Trusted by teams at
          </p>
          <div className="flex flex-wrap items-center justify-center gap-x-12 gap-y-6">
            {['FinVault', 'MedSync', 'LogiTrack', 'EduSphere', 'CloudNine', 'DataPrime'].map(
              (company) => (
                <span
                  key={company}
                  className="text-xl font-bold text-dark-600 hover:text-dark-400 transition-colors duration-300 tracking-tight"
                >
                  {company}
                </span>
              )
            )}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
