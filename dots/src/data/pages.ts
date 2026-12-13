export interface InfoSection {
  heading: string
  paragraphs: string[]
  items?: string[]
}

export interface InfoPage {
  eyebrow: string
  title: string
  intro: string
  sections: InfoSection[]
  action?: { label: string; href: string; note?: string }
}

export const infoPages: Record<string, InfoPage> = {
  about: {
    eyebrow: 'About Dots',
    title: 'A map for the AI universe.',
    intro:
      'Dots is an independent directory for discovering AI products worth knowing about — assistants, agents, search tools and creative applications — and the practical skills for putting them to work.',
    sections: [
      {
        heading: 'The idea',
        paragraphs: [
          'Every product is a point in a growing constellation. Dots helps you find the next one: what it does, where it fits, and how to reach the official site.',
        ],
      },
      {
        heading: 'Skills, not just tools',
        paragraphs: [
          'The Skills section collects practical workflows, prompts and step-by-step guides. Each skill explains the problem it solves, the preparation it needs, the steps to follow, and where to check the source. Collections group skills around a goal rather than a tool.',
        ],
      },
      {
        heading: 'How entries are written',
        paragraphs: [
          'Descriptions are short and factual. We link to official product websites and avoid claims about pricing, availability or capabilities that cannot be checked at the source. Skill entries are marked as editorial examples until each one has been verified and replaced.',
        ],
      },
      {
        heading: 'Open by design',
        paragraphs: [
          'No account, no tracking and nothing to install. Search, browse and follow the links that interest you.',
        ],
      },
    ],
    action: { label: 'Explore all products', href: '/#explore', note: '20 products · 8 categories' },
  },
  submit: {
    eyebrow: 'Submit a product',
    title: 'Add a dot to the map.',
    intro:
      'Know an AI product that belongs here? Send a short note and we will consider it for the directory.',
    sections: [
      {
        heading: 'What to include',
        paragraphs: ['A concise submission makes review much easier.'],
        items: [
          'Product name and official website',
          'One sentence describing what it does',
          'The categories that fit best',
          'Platforms or access surfaces, if relevant',
        ],
      },
      {
        heading: 'What happens next',
        paragraphs: [
          'We review each submission and check the product against its official site before adding it. This is a curated, hand-maintained list, so not every submission can be included.',
        ],
      },
      {
        heading: 'Corrections',
        paragraphs: [
          'If an existing entry is out of date or inaccurate, use the same email and include the product name and the change you suggest.',
        ],
      },
    ],
    action: {
      label: 'Email a submission',
      href: 'mailto:hello@dots.nastu.net?subject=Product%20submission%20for%20Dots',
      note: 'hello@dots.nastu.net',
    },
  },
  contact: {
    eyebrow: 'Contact',
    title: 'Say hello.',
    intro:
      'Questions, feedback or ideas for Dots — a short email is the best way to reach us.',
    sections: [
      {
        heading: 'General enquiries',
        paragraphs: [
          'Write to hello@dots.nastu.net. We read every message, though replies may take a few days.',
        ],
      },
      {
        heading: 'Product requests',
        paragraphs: [
          'For new products or corrections to existing entries, the submission page has a short checklist of what to include.',
        ],
      },
    ],
    action: {
      label: 'Send an email',
      href: 'mailto:hello@dots.nastu.net',
      note: 'hello@dots.nastu.net',
    },
  },
  privacy: {
    eyebrow: 'Privacy',
    title: 'Privacy, in plain language.',
    intro:
      'Dots is a static website. There is no account system, no database and no analytics on this site.',
    sections: [
      {
        heading: 'What we do not collect',
        paragraphs: [
          'We do not ask for personal information, set advertising or tracking cookies, or record what you search for on Dots.',
        ],
      },
      {
        heading: 'Local storage',
        paragraphs: [
          'Your theme preference (system, light or dark) is stored in your browser so the site remembers how you like it. You can clear it at any time through your browser settings.',
        ],
      },
      {
        heading: 'External links',
        paragraphs: [
          'Product links take you to third-party websites. Those sites have their own privacy practices, which are outside the scope of this page.',
        ],
      },
    ],
  },
}
