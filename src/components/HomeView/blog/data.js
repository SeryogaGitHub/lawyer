export const blog = {
  title: 'Our Blog',

  description: 'Stay updated with key legal trends and expert insights from our attorneys. Explore articles on criminal defense, civil litigation, and more.',

  button: {
    title: 'View All',
    to: { name: 'home', hash: '#blog-list' }
  },

  labels: {
    readTime: 'Read Time',
    minutes: 'min',
    readMore: 'Read More'
  },

  posts: [
    {
      image: 'index-page/blog/court.webp',
      date: '02 December 2024',
      time: 5,
      title: 'Supreme Court to Hear Voter ID Law Case',
      description: 'Discover the implications of the upcoming Supreme Court review and its potential impact on voting rights.',

      media: {
        type: 'image',
        src: 'index-page/blog/court.webp'
      }
    },
    {
      image: 'index-page/blog/fraud.webp',
      date: '08 December 2024',
      time: 9,
      title: 'Department of Justice Launches Crackdown on Healthcare Fraud and Abuse',
      description: 'Learn about the DOJ’s latest initiatives targeting healthcare fraud and how they aim to protect patients and taxpayers.',

      media: {
        type: 'youtube',
        src: 'https://www.youtube.com/embed/8f-VAGMgC5Q'
      }
    },
    {
      image: 'index-page/blog/daca.webp',
      date: '09 December 2024',
      time: 7,
      title: 'Supreme Court to Decide on the Fate of DACA',
      description: 'Find out how the upcoming decision could affect millions of immigrants and the broader implications for immigration policy.',

      media: {
        type: 'youtube',
        src: 'https://www.youtube.com/embed/460awVeRPp4'
      }
    }
  ]
};