/*
  Returns demo data for the frontend to render.
  Replace with real data or integrate with a database as needed.
*/

const getDemoData = (_req, res, next) => {
  try {
    const payload = {
      hero: {
        title: 'Welcome to the Onboarding Experience',
        subtitle: 'A clean, accessible, and responsive starter built with React and Tailwind',
        ctaLabel: 'Get Started',
      },
      features: [
        {
          id: 'ft-1',
          title: 'Fast Setup',
          description: 'Spin up a modern stack with minimal configuration and best practices included.',
        },
        {
          id: 'ft-2',
          title: 'Design Tokens',
          description: 'Tailwind theme tokens for colors and typography, ready to match your Figma.',
        },
        {
          id: 'ft-3',
          title: 'Accessible',
          description: 'Semantic HTML and ARIA attributes to support inclusive experiences.',
        },
      ],
      stats: [
        { label: 'Components', value: 12 },
        { label: 'Unit Tests', value: 0 },
        { label: 'Dependencies', value: 8 },
      ],
    };

    return res.status(200).json(payload);
  } catch (error) {
    next(error);
  }
};

module.exports = { getDemoData };