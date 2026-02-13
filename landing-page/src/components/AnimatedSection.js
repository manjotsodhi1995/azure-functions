import React from 'react';
import useScrollAnimation from '../hooks/useScrollAnimation';

const AnimatedSection = ({ children, className = '', animation = 'fade-in-up', delay = 0 }) => {
  const [ref, isVisible] = useScrollAnimation();

  const animationClasses = {
    'fade-in-up': 'translate-y-8 opacity-0',
    'fade-in-down': '-translate-y-8 opacity-0',
    'fade-in': 'opacity-0',
    'slide-in-left': '-translate-x-12 opacity-0',
    'slide-in-right': 'translate-x-12 opacity-0',
  };

  const initialClass = animationClasses[animation] || animationClasses['fade-in-up'];

  return (
    <div
      ref={ref}
      className={`transition-all duration-700 ease-out ${
        isVisible ? 'translate-y-0 translate-x-0 opacity-100' : initialClass
      } ${className}`}
      style={{ transitionDelay: `${delay}ms` }}
    >
      {children}
    </div>
  );
};

export default AnimatedSection;
