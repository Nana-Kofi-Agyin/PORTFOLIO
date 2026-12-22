import type { SiteContent } from './types';

const HERO_SUBLINE_OPTIONS = [
  "I build full-stack web applications and APIs with TypeScript, React, Node.js and PostgreSQL. I'm now learning to build AI features with AI APIs and to create models. I hold the AWS Certified Cloud Practitioner certification.",
  'I build web applications, backend APIs, and data-backed tools with TypeScript, React, Node.js, and PostgreSQL, and I am an AWS Certified Cloud Practitioner.',
] as const;

const ABOUT_OPTIONS = [
  'I am Nana Kofi Agyin, a full-stack developer in Accra, Ghana, studying Computer Science at the University of Ghana, Legon. I work mainly with TypeScript, React, Next.js, Node.js, Python, and PostgreSQL. My projects include a code change impact predictor, a mobile-first group-buy cargo platform, a self-paced learning platform, and an e-commerce store. From October to November 2025, I interned in IT at the Food and Drugs Authority, mapping networks, supporting staff, and digitising paper workflows. I hold the AWS Certified Cloud Practitioner certification, valid from October 2026 to October 2029.',
  'I study Computer Science at the University of Ghana, Legon, and build full-stack web applications from Accra, Ghana. My core stack is TypeScript, React, Next.js, Node.js, Python, and PostgreSQL. I have built web stores, learning platforms, group-buy tools, and a machine learning service that scores code change risk. During my IT internship at the Food and Drugs Authority in late 2025, I mapped network connections, resolved staff hardware and software issues, and digitised paper workflows. I am also an AWS Certified Cloud Practitioner, certified in October 2026.',
] as const;

export const siteContent: SiteContent = {
  siteUrl: 'https://nana-kofi-agyin.vercel.app',
  cvPath: '/Nana_Kofi_Agyin_CV.pdf',

  hero: {
    name: 'Nana Kofi Agyin',
    roleLine: 'Full-stack developer. Computer Science, University of Ghana.',
    subline: HERO_SUBLINE_OPTIONS[0],
    sublineOptions: HERO_SUBLINE_OPTIONS,
    location: 'Accra, Ghana',
    availabilityLine:
      'Open to remote and on-site junior roles and freelance work in frontend, full-stack and AI engineering',
  },

  about: {
    kicker: 'Background',
    heading: 'About',
    text: ABOUT_OPTIONS[0],
    options: ABOUT_OPTIONS,
  },

  experience: [
    {
      role: 'IT Intern',
      organization: 'Food and Drugs Authority',
      location: 'Accra, Ghana',
      dates: 'Oct 2025 to Nov 2025',
      points: [
        'Mapped physical and logical network connections across directorates.',
        'Troubleshot hardware and software issues for staff.',
        'Digitised paper-based workflows in a regulatory environment.',
      ],
    },
    {
      role: 'Frontend Developer and Sprint Coordinator (Team Project)',
      organization: 'SANICH Farms E-Commerce and Service Platform',
      location: 'Accra, Ghana',
      dates: 'May 2025 to Aug 2025',
      points: [
        'Built the React interface and integrated it with a Node.js and PostgreSQL backend.',
        'Coordinated sprint planning, requirements, backlog management, and documentation.',
      ],
    },
  ],

  education: [
    {
      degree: 'BSc Computer Science',
      institution: 'University of Ghana, Legon',
      location: 'Accra, Ghana',
      dates: 'Jan 2024 to present',
    },
  ],

  stack: [
    {
      group: 'Languages',
      items: ['TypeScript', 'JavaScript', 'Python', 'HTML', 'CSS'],
    },
    {
      group: 'Frontend',
      items: ['React', 'Next.js', 'Tailwind CSS', 'Vite'],
    },
    {
      group: 'Backend and data',
      items: [
        'Node.js',
        'NestJS',
        'Express',
        'PostgreSQL',
        'MongoDB',
        'Supabase (Auth, Row Level Security)',
        'REST APIs',
        'Redis',
      ],
    },
    {
      group: 'Machine learning',
      items: ['XGBoost', 'scikit-learn'],
    },
    {
      group: 'Cloud and tools',
      items: ['AWS', 'Git', 'GitHub', 'Docker', 'Vercel'],
    },
  ],

  certifications: [
    {
      name: 'AWS Certified Cloud Practitioner',
      issuer: 'Amazon Web Services (AWS)',
      issued: 'Oct 2026',
      validUntil: 'Oct 2029',
      credentialUrl:
        'https://www.credly.com/badges/8dee1b79-6342-49de-866e-e22ded8f6074/linked_in_profile',
    },
  ],

  contact: {
    kicker: 'Contact',
    heading: 'Get in touch',
    lead: 'Email me directly or send a short message if you want to discuss a role or project.',
    email: 'TODO: [add professional email address]',
    github: 'https://github.com/Nana-Kofi-Agyin',
    linkedin: 'https://www.linkedin.com/in/nana-kofi-agyin',
    location: 'Accra, Ghana (GMT)',
    replyTime: 'TODO: [add expected reply time, e.g. within 24 hours on weekdays]',
  },

  footer: {
    copyrightName: 'Nana Kofi Agyin',
  },

  buttons: {
    viewWork: 'View work',
    downloadCv: 'Download CV',
    emailMe: 'Email me',
    caseStudy: 'Case study',
    live: 'Live',
    code: 'Code',
    copyEmail: 'Copy email',
    copiedEmail: 'Copied',
    printCv: 'Print / Save as PDF',
    backHome: 'Back to home',
    backToWork: 'Back to Selected Work',
  },

  form: {
    nameLabel: 'Name',
    emailLabel: 'Email',
    messageLabel: 'Message',
    submitLabel: 'Send message',
    submittingLabel: 'Sending...',
    resetLabel: 'Send another message',
    successTitle: 'Message sent.',
    successBody: 'Thanks for writing. I will reply as soon as I can.',
    errors: {
      nameRequired: 'Enter your name.',
      emailRequired: 'Enter your email address.',
      emailInvalid: 'Enter an email address like name@example.com.',
      messageRequired: 'Write a message.',
      messageTooShort: 'Write at least 10 characters so I know what you need.',
      server: 'Could not send your message. Please email me directly.',
      network: 'Could not reach the server. Check your connection or email me directly.',
    },
  },

  notFound: {
    kicker: '404',
    heading: 'Page not found',
    body: 'The link may be broken or the page may have moved.',
    primaryCta: 'Back to home',
    secondaryCta: 'Selected Work',
  },
};
