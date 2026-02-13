import React from 'react';

const projects = [
  {
    title: 'FinVault Banking Platform',
    category: 'Fintech',
    description:
      'A next-gen digital banking platform processing $2B+ in transactions annually with 99.99% uptime.',
    tags: ['React', 'Node.js', 'AWS', 'PostgreSQL'],
    gradient: 'from-blue-600 to-cyan-500',
    metric: '$2B+ processed',
  },
  {
    title: 'MedSync Health Portal',
    category: 'Healthcare',
    description:
      'HIPAA-compliant telehealth platform connecting 50,000+ patients with healthcare providers in real-time.',
    tags: ['Next.js', 'Python', 'Azure', 'FHIR'],
    gradient: 'from-emerald-600 to-teal-500',
    metric: '50K+ patients',
  },
  {
    title: 'LogiTrack Fleet System',
    category: 'Logistics',
    description:
      'Real-time fleet management and route optimization system reducing fuel costs by 23% across 10,000 vehicles.',
    tags: ['React Native', 'Go', 'GCP', 'IoT'],
    gradient: 'from-orange-600 to-amber-500',
    metric: '23% cost reduction',
  },
  {
    title: 'EduSphere LMS',
    category: 'EdTech',
    description:
      'AI-powered learning management system serving 200+ institutions and 1M+ students with personalized curricula.',
    tags: ['Vue.js', '.NET', 'Azure', 'ML'],
    gradient: 'from-violet-600 to-purple-500',
    metric: '1M+ students',
  },
];

const Portfolio = () => {
  return (
    <section id="portfolio" className="relative py-32 overflow-hidden">
      {/* Background */}
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-primary-600/10 rounded-full blur-[120px]" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-20">
          <span className="text-primary-400 font-semibold text-sm tracking-widest uppercase mb-4 block">
            Our Work
          </span>
          <h2 className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight mb-6">
            Projects that
            <br />
            <span className="text-gradient">move industries</span>
          </h2>
          <p className="text-lg text-dark-400 leading-relaxed">
            From startups to Fortune 500s, we've delivered transformative solutions
            across every major sector.
          </p>
        </div>

        {/* Projects Grid */}
        <div className="grid md:grid-cols-2 gap-8">
          {projects.map((project) => (
            <div
              key={project.title}
              className="group relative glass rounded-3xl overflow-hidden hover:-translate-y-1 transition-all duration-500 hover:shadow-2xl hover:shadow-primary-900/10"
            >
              {/* Gradient Header Bar */}
              <div
                className={`h-2 bg-gradient-to-r ${project.gradient}`}
              />

              <div className="p-8">
                {/* Category & Metric */}
                <div className="flex items-center justify-between mb-4">
                  <span className="text-xs font-semibold tracking-widest uppercase text-dark-400">
                    {project.category}
                  </span>
                  <span
                    className={`text-sm font-bold bg-gradient-to-r ${project.gradient} bg-clip-text text-transparent`}
                  >
                    {project.metric}
                  </span>
                </div>

                {/* Title */}
                <h3 className="text-2xl font-bold text-white mb-3 group-hover:text-gradient transition-all duration-300">
                  {project.title}
                </h3>

                {/* Description */}
                <p className="text-dark-400 leading-relaxed mb-6">
                  {project.description}
                </p>

                {/* Tags */}
                <div className="flex flex-wrap gap-2">
                  {project.tags.map((tag) => (
                    <span
                      key={tag}
                      className="px-3 py-1 text-xs font-medium text-dark-300 bg-dark-800/60 rounded-lg border border-dark-700/50"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* CTA */}
        <div className="text-center mt-16">
          <a
            href="#contact"
            className="inline-flex items-center gap-2 px-8 py-4 glass text-white font-semibold rounded-2xl hover:bg-dark-800/60 transition-all duration-300 hover:-translate-y-0.5 group"
          >
            Discuss Your Project
            <span className="transition-transform duration-300 group-hover:translate-x-1">
              &rarr;
            </span>
          </a>
        </div>
      </div>
    </section>
  );
};

export default Portfolio;
