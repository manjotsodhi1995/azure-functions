import React, { useState } from 'react';

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    company: '',
    budget: '',
    message: '',
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // In production, this would send to an API
    alert('Thank you! We\'ll be in touch within 24 hours.');
    setFormData({ name: '', email: '', company: '', budget: '', message: '' });
  };

  return (
    <section id="contact" className="relative py-32 overflow-hidden">
      {/* Background */}
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-primary-600/10 rounded-full blur-[120px]" />
      <div className="absolute top-0 right-0 w-80 h-80 bg-primary-400/8 rounded-full blur-[100px]" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="grid lg:grid-cols-2 gap-16">
          {/* Left — Info */}
          <div>
            <span className="text-primary-400 font-semibold text-sm tracking-widest uppercase mb-4 block">
              Get In Touch
            </span>
            <h2 className="text-4xl sm:text-5xl font-bold tracking-tight mb-6">
              Let's build
              <br />
              <span className="text-gradient">something great</span>
            </h2>
            <p className="text-dark-400 text-lg leading-relaxed mb-12">
              Whether you have a detailed spec or just a rough idea, we'd love to
              hear about it. Our team responds within 24 hours.
            </p>

            {/* Contact Details */}
            <div className="space-y-6">
              <div className="glass rounded-2xl p-6">
                <div className="text-sm text-dark-400 mb-1 font-medium">Email</div>
                <div className="text-white font-semibold text-lg">
                  hello@nexatech.io
                </div>
              </div>
              <div className="glass rounded-2xl p-6">
                <div className="text-sm text-dark-400 mb-1 font-medium">Phone</div>
                <div className="text-white font-semibold text-lg">
                  +1 (555) 234-5678
                </div>
              </div>
              <div className="glass rounded-2xl p-6">
                <div className="text-sm text-dark-400 mb-1 font-medium">
                  Headquarters
                </div>
                <div className="text-white font-semibold text-lg">
                  San Francisco, CA
                </div>
                <div className="text-dark-400 text-sm mt-1">
                  With offices in London, Singapore & São Paulo
                </div>
              </div>
            </div>
          </div>

          {/* Right — Form */}
          <div className="glass rounded-3xl p-8 sm:p-10">
            <h3 className="text-2xl font-bold text-white mb-8">
              Start a conversation
            </h3>
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid sm:grid-cols-2 gap-6">
                <div>
                  <label
                    htmlFor="name"
                    className="block text-sm font-medium text-dark-300 mb-2"
                  >
                    Full Name
                  </label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 bg-dark-800/60 border border-dark-700/50 rounded-xl text-white placeholder-dark-500 focus:outline-none focus:border-primary-500 focus:ring-1 focus:ring-primary-500 transition-all duration-300"
                    placeholder="John Doe"
                  />
                </div>
                <div>
                  <label
                    htmlFor="email"
                    className="block text-sm font-medium text-dark-300 mb-2"
                  >
                    Email
                  </label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 bg-dark-800/60 border border-dark-700/50 rounded-xl text-white placeholder-dark-500 focus:outline-none focus:border-primary-500 focus:ring-1 focus:ring-primary-500 transition-all duration-300"
                    placeholder="john@company.com"
                  />
                </div>
              </div>

              <div className="grid sm:grid-cols-2 gap-6">
                <div>
                  <label
                    htmlFor="company"
                    className="block text-sm font-medium text-dark-300 mb-2"
                  >
                    Company
                  </label>
                  <input
                    type="text"
                    id="company"
                    name="company"
                    value={formData.company}
                    onChange={handleChange}
                    className="w-full px-4 py-3 bg-dark-800/60 border border-dark-700/50 rounded-xl text-white placeholder-dark-500 focus:outline-none focus:border-primary-500 focus:ring-1 focus:ring-primary-500 transition-all duration-300"
                    placeholder="Acme Inc."
                  />
                </div>
                <div>
                  <label
                    htmlFor="budget"
                    className="block text-sm font-medium text-dark-300 mb-2"
                  >
                    Budget Range
                  </label>
                  <select
                    id="budget"
                    name="budget"
                    value={formData.budget}
                    onChange={handleChange}
                    className="w-full px-4 py-3 bg-dark-800/60 border border-dark-700/50 rounded-xl text-white focus:outline-none focus:border-primary-500 focus:ring-1 focus:ring-primary-500 transition-all duration-300 appearance-none"
                  >
                    <option value="" className="bg-dark-900">Select range</option>
                    <option value="25k-50k" className="bg-dark-900">$25K – $50K</option>
                    <option value="50k-100k" className="bg-dark-900">$50K – $100K</option>
                    <option value="100k-250k" className="bg-dark-900">$100K – $250K</option>
                    <option value="250k+" className="bg-dark-900">$250K+</option>
                  </select>
                </div>
              </div>

              <div>
                <label
                  htmlFor="message"
                  className="block text-sm font-medium text-dark-300 mb-2"
                >
                  Tell us about your project
                </label>
                <textarea
                  id="message"
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  required
                  rows={5}
                  className="w-full px-4 py-3 bg-dark-800/60 border border-dark-700/50 rounded-xl text-white placeholder-dark-500 focus:outline-none focus:border-primary-500 focus:ring-1 focus:ring-primary-500 transition-all duration-300 resize-none"
                  placeholder="Describe your project, goals, and timeline..."
                />
              </div>

              <button
                type="submit"
                className="w-full py-4 bg-gradient-to-r from-primary-600 to-primary-500 text-white font-semibold rounded-xl hover:from-primary-500 hover:to-primary-400 transition-all duration-300 hover:shadow-lg hover:shadow-primary-500/25 text-lg"
              >
                Send Message
              </button>

              <p className="text-center text-sm text-dark-500">
                We respond within 24 hours. No spam, ever.
              </p>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
