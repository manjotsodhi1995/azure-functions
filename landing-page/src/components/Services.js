import React from 'react';

const services = [
  {
    number: '01',
    title: 'Cloud Solutions',
    description:
      'Architect and migrate your infrastructure to AWS, Azure, or GCP with zero-downtime strategies and cost optimization.',
    tags: ['AWS', 'Azure', 'GCP', 'Kubernetes'],
    gradient: 'from-blue-500 to-cyan-400',
  },
  {
    number: '02',
    title: 'Cybersecurity',
    description:
      'Protect your digital assets with enterprise-grade security audits, penetration testing, and 24/7 threat monitoring.',
    tags: ['SOC 2', 'Pen Testing', 'Zero Trust', 'SIEM'],
    gradient: 'from-red-500 to-orange-400',
  },
  {
    number: '03',
    title: 'Custom Software',
    description:
      'From MVPs to enterprise platforms — we design and build scalable applications tailored to your business logic.',
    tags: ['React', 'Node.js', '.NET', 'Python'],
    gradient: 'from-primary-500 to-violet-400',
  },
  {
    number: '04',
    title: 'IT Consulting',
    description:
      'Strategic technology roadmaps, digital transformation guidance, and CTO-as-a-Service for growing businesses.',
    tags: ['Strategy', 'Roadmaps', 'Audits', 'Training'],
    gradient: 'from-emerald-500 to-teal-400',
  },
  {
    number: '05',
    title: 'Data & Analytics',
    description:
      'Turn raw data into actionable insights with modern data pipelines, BI dashboards, and machine learning models.',
    tags: ['BigQuery', 'Snowflake', 'Tableau', 'ML'],
    gradient: 'from-amber-500 to-yellow-400',
  },
  {
    number: '06',
    title: 'DevOps & SRE',
    description:
      'Accelerate delivery with CI/CD pipelines, infrastructure-as-code, and site reliability engineering practices.',
    tags: ['Docker', 'Terraform', 'CI/CD', 'Monitoring'],
    gradient: 'from-pink-500 to-rose-400',
  },
];

const Services = () => {
  return (
    <section id="services" className="relative py-32 overflow-hidden">
      {/* Background accent */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-primary-600/10 rounded-full blur-[120px]" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        {/* Section Header */}
        <div className="max-w-3xl mb-20">
          <span className="text-primary-400 font-semibold text-sm tracking-widest uppercase mb-4 block">
            What We Do
          </span>
          <h2 className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight mb-6">
            End-to-end IT services
            <br />
            <span className="text-gradient">built for scale</span>
          </h2>
          <p className="text-lg text-dark-400 leading-relaxed">
            We combine deep technical expertise with strategic thinking to deliver
            solutions that drive real business outcomes.
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service) => (
            <div
              key={service.number}
              className="group relative glass rounded-3xl p-8 hover:bg-dark-800/50 transition-all duration-500 hover:-translate-y-1 hover:shadow-2xl hover:shadow-primary-900/10"
            >
              {/* Number */}
              <span
                className={`text-sm font-bold bg-gradient-to-r ${service.gradient} bg-clip-text text-transparent`}
              >
                {service.number}
              </span>

              {/* Title */}
              <h3 className="text-2xl font-bold text-white mt-4 mb-3 group-hover:text-gradient transition-all duration-300">
                {service.title}
              </h3>

              {/* Description */}
              <p className="text-dark-400 leading-relaxed mb-6">
                {service.description}
              </p>

              {/* Tags */}
              <div className="flex flex-wrap gap-2">
                {service.tags.map((tag) => (
                  <span
                    key={tag}
                    className="px-3 py-1 text-xs font-medium text-dark-300 bg-dark-800/60 rounded-lg border border-dark-700/50"
                  >
                    {tag}
                  </span>
                ))}
              </div>

              {/* Hover Arrow */}
              <div className="absolute top-8 right-8 opacity-0 group-hover:opacity-100 transition-all duration-300 transform translate-x-2 group-hover:translate-x-0">
                <span className="text-primary-400 text-2xl font-light">&rarr;</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;
