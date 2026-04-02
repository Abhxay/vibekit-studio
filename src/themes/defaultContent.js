export const DEFAULT_PAGE_CONTENT = {
  sectionOrder: ['hero', 'features', 'gallery', 'contact'],

  hero: {
    title: 'Welcome to My Site',
    subtitle: 'A beautifully crafted page, built with VibeKit Studio.',
    btnText: 'Get Started',
    btnUrl: '#contact',
  },

  features: {
    heading: 'What We Offer',
    items: [
      { id: '1', title: 'Lightning Fast', description: 'Optimised for speed and performance from day one.' },
      { id: '2', title: 'Beautiful Design', description: 'Themes that look professional on every device.' },
      { id: '3', title: 'Easy to Use', description: 'Build and publish your page in minutes, no code required.' },
    ],
  },

  gallery: {
    heading: 'Gallery',
    images: [
      { id: '1', url: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=800&q=80', alt: 'Abstract 1' },
      { id: '2', url: 'https://images.unsplash.com/photo-1620641788421-7a1c342ea42e?w=800&q=80', alt: 'Abstract 2' },
      { id: '3', url: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=800&q=80', alt: 'Abstract 3' },
    ],
  },

  contact: {
    heading: 'Get in Touch',
    subheading: 'Have a question or want to work together? Drop me a message.',
  },
}

export function generateSlug(title) {
  return title
    .toLowerCase()
    .replace(/[^a-z0-9\s-]/g, '')
    .replace(/\s+/g, '-')
    .replace(/-+/g, '-')
    .slice(0, 60)
    .replace(/^-|-$/g, '')
}
