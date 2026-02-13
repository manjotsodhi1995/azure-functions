import React from 'react';

const team = [
  {
    name: 'Alex Rivera',
    role: 'CEO & Co-Founder',
    bio: 'Ex-Google, 15+ years in distributed systems. Passionate about making enterprise tech accessible.',
    initials: 'AR',
    gradient: 'from-primary-500 to-violet-500',
  },
  {
    name: 'Priya Sharma',
    role: 'CTO & Co-Founder',
    bio: 'Ex-AWS, cloud architecture expert. Led infrastructure for products serving 100M+ users.',
    initials: 'PS',
    gradient: 'from-cyan-500 to-blue-500',
  },
  {
    name: 'James Okonkwo',
    role: 'VP of Engineering',
    bio: 'Full-stack veteran with a knack for building high-performing engineering teams from scratch.',
    initials: 'JO',
    gradient: 'from-emerald-500 to-teal-500',
  },
  {
    name: 'Elena Volkov',
    role: 'Head of Security',
    bio: 'Former NSA cybersecurity analyst. Certified CISSP, OSCP. Keeps our clients\' data fortress-grade.',
    initials: 'EV',
    gradient: 'from-red-500 to-orange-500',
  },
];

const Team = () => {
  return (
    <section id="team" className="relative py-32 overflow-hidden">
      {/* Background */}
      <div className="absolute top-0 left-1/3 w-80 h-80 bg-primary-600/10 rounded-full blur-[120px]" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-20">
          <span className="text-primary-400 font-semibold text-sm tracking-widest uppercase mb-4 block">
            Our Team
          </span>
          <h2 className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight mb-6">
            The minds behind
            <br />
            <span className="text-gradient">the magic</span>
          </h2>
          <p className="text-lg text-dark-400 leading-relaxed">
            A world-class team of engineers, architects, and strategists united by
            a passion for building exceptional technology.
          </p>
        </div>

        {/* Team Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {team.map((member) => (
            <div
              key={member.name}
              className="group glass rounded-3xl p-8 text-center hover:-translate-y-2 transition-all duration-500 hover:shadow-2xl hover:shadow-primary-900/10"
            >
              {/* Avatar */}
              <div
                className={`w-24 h-24 mx-auto rounded-2xl bg-gradient-to-br ${member.gradient} flex items-center justify-center text-white text-2xl font-bold mb-6 transition-transform duration-500 group-hover:scale-110 group-hover:rotate-3`}
              >
                {member.initials}
              </div>

              {/* Name */}
              <h3 className="text-xl font-bold text-white mb-1">
                {member.name}
              </h3>

              {/* Role */}
              <p className="text-primary-400 text-sm font-semibold mb-4">
                {member.role}
              </p>

              {/* Bio */}
              <p className="text-dark-400 text-sm leading-relaxed">
                {member.bio}
              </p>
            </div>
          ))}
        </div>

        {/* Hiring CTA */}
        <div className="mt-16 text-center">
          <div className="inline-flex items-center gap-3 glass rounded-2xl px-8 py-4">
            <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
            <span className="text-dark-300 font-medium">
              We're hiring!{' '}
              <a
                href="#contact"
                className="text-primary-400 hover:text-primary-300 transition-colors font-semibold"
              >
                Join our team &rarr;
              </a>
            </span>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Team;
