import React from 'react';

const Footer = () => {
  const footerLinks = {
    Services: [
      'Cloud Solutions',
      'Cybersecurity',
      'Custom Software',
      'IT Consulting',
      'Data & Analytics',
      'DevOps & SRE',
    ],
    Company: [
      'About Us',
      'Careers',
      'Blog',
      'Press',
      'Partners',
      'Contact',
    ],
    Resources: [
      'Case Studies',
      'Whitepapers',
      'Documentation',
      'API Reference',
      'Status Page',
      'Support',
    ],
  };

  return (
    <footer className="relative border-t border-dark-800/50">
      <div className="max-w-7xl mx-auto px-6">
        {/* Main Footer */}
        <div className="py-16 grid grid-cols-2 md:grid-cols-4 gap-12">
          {/* Brand Column */}
          <div className="col-span-2 md:col-span-1">
            <div className="flex items-center gap-2 mb-6">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-primary-500 to-primary-700 flex items-center justify-center font-bold text-white text-lg">
                N
              </div>
              <span className="text-xl font-bold text-white tracking-tight">
                Nexa<span className="text-gradient">Tech</span>
              </span>
            </div>
            <p className="text-dark-400 text-sm leading-relaxed mb-6">
              Full-service IT agency building digital futures for ambitious
              companies worldwide.
            </p>
            <div className="flex gap-4">
              {['X', 'Li', 'Gh', 'Dr'].map((social) => (
                <a
                  key={social}
                  href="#!"
                  className="w-10 h-10 rounded-xl bg-dark-800/60 border border-dark-700/50 flex items-center justify-center text-dark-400 text-xs font-bold hover:bg-primary-600 hover:text-white hover:border-primary-500 transition-all duration-300"
                >
                  {social}
                </a>
              ))}
            </div>
          </div>

          {/* Link Columns */}
          {Object.entries(footerLinks).map(([title, links]) => (
            <div key={title}>
              <h4 className="text-white font-semibold mb-6">{title}</h4>
              <ul className="space-y-3">
                {links.map((link) => (
                  <li key={link}>
                    <a
                      href="#!"
                      className="text-sm text-dark-400 hover:text-white transition-colors duration-300"
                    >
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom Bar */}
        <div className="py-8 border-t border-dark-800/50 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-sm text-dark-500">
            &copy; {new Date().getFullYear()} NexaTech. All rights reserved.
          </p>
          <div className="flex gap-6">
            {['Privacy Policy', 'Terms of Service', 'Cookie Policy'].map(
              (link) => (
                <a
                  key={link}
                  href="#!"
                  className="text-sm text-dark-500 hover:text-dark-300 transition-colors duration-300"
                >
                  {link}
                </a>
              )
            )}
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
