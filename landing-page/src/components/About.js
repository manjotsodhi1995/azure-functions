import React from 'react';

const About = () => {
  const values = [
    {
      title: 'Innovation First',
      description:
        'We stay ahead of the curve, adopting emerging technologies before they become mainstream to give our clients a competitive edge.',
    },
    {
      title: 'Transparent Process',
      description:
        'No black boxes. We keep you in the loop with clear communication, detailed reporting, and collaborative workflows.',
    },
    {
      title: 'Results Driven',
      description:
        'Every line of code, every architecture decision is measured against real business KPIs — not vanity metrics.',
    },
    {
      title: 'Long-term Partners',
      description:
        'We don\'t just deliver projects — we build lasting relationships. 85% of our clients have been with us for 3+ years.',
    },
  ];

  return (
    <section id="about" className="relative py-32 overflow-hidden">
      {/* Background */}
      <div className="absolute left-0 top-1/2 -translate-y-1/2 w-80 h-80 bg-primary-600/10 rounded-full blur-[120px]" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left — Story */}
          <div>
            <span className="text-primary-400 font-semibold text-sm tracking-widest uppercase mb-4 block">
              About NexaTech
            </span>
            <h2 className="text-4xl sm:text-5xl font-bold tracking-tight mb-6">
              Engineering excellence
              <br />
              <span className="text-gradient">since 2014</span>
            </h2>
            <p className="text-dark-400 text-lg leading-relaxed mb-6">
              Founded by a team of ex-FAANG engineers, NexaTech was born from a
              simple belief: every business deserves access to world-class
              technology. We started in a garage with three laptops and a
              whiteboard. Today, we're a 120-person team serving clients across
              four continents.
            </p>
            <p className="text-dark-400 text-lg leading-relaxed mb-10">
              Our approach blends Silicon Valley speed with enterprise-grade
              reliability. We don't just write code — we architect systems that
              grow with you.
            </p>

            {/* Mini Stats */}
            <div className="grid grid-cols-3 gap-6">
              {[
                { value: '120+', label: 'Engineers' },
                { value: '4', label: 'Continents' },
                { value: '98%', label: 'Retention Rate' },
              ].map((stat) => (
                <div key={stat.label}>
                  <div className="text-3xl font-bold text-gradient mb-1">
                    {stat.value}
                  </div>
                  <div className="text-sm text-dark-500">{stat.label}</div>
                </div>
              ))}
            </div>
          </div>

          {/* Right — Values */}
          <div className="space-y-6">
            {values.map((value, index) => (
              <div
                key={value.title}
                className="glass rounded-2xl p-6 hover:bg-dark-800/50 transition-all duration-300 group"
              >
                <div className="flex items-start gap-4">
                  <div className="flex-shrink-0 w-12 h-12 rounded-xl bg-gradient-to-br from-primary-600 to-primary-400 flex items-center justify-center text-white font-bold text-lg">
                    {String(index + 1).padStart(2, '0')}
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-white mb-2 group-hover:text-gradient transition-all duration-300">
                      {value.title}
                    </h3>
                    <p className="text-dark-400 leading-relaxed">
                      {value.description}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
