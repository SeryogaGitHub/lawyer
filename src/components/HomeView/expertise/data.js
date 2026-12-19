import { intro } from '@data/shared.js';

export const expertise = {
  title: 'Our Expertise',

  description: intro,

  button: {
    title: 'View All',
    to: { name: 'home', hash: '#expertise-cards' }
  },

  labels: {
    learnMore: 'Learn More'
  },

  items: [
    {
      icon: 'business.svg',
      title: 'Business Law',
      description: 'Providing tailored legal solutions for businesses of all sizes. Navigate contracts, compliance, and disputes with confidence.'
    },
    {
      icon: 'healthcare.svg',
      title: 'Healthcare Law',
      description: 'Specialized support for healthcare professionals and facilities. Ensure compliance and resolve medical-legal challenges effectively.'
    },
    {
      icon: 'corporate.svg',
      title: 'Corporate Law',
      description: 'Comprehensive legal services for corporate operations and growth. Stay compliant and protect your organization’s interests.'
    },
    {
      icon: 'family.svg',
      title: 'Family Law',
      description: 'Empathetic guidance for family legal matters like custody and divorce. Achieve resolutions that prioritize harmony and fairness.'
    },
    {
      icon: 'business.svg',
      title: 'Real Estate Law',
      description: 'Reliable legal assistance for property transactions and disputes. Protect your investments with expert advice.'
    },
    {
      icon: 'corporate.svg',
      title: 'Criminal Defense',
      description: 'Representation to defend your rights and freedom. Get support at every step of the legal process.'
    }
  ]
};