import sanichHome from '../assets/sanich-home.jpg';

/*
  A project is published only when it has at least one real screenshot
  AND a live link. Anything else is hidden and listed under `todo`
  (shown in development only on the All projects page).

  Rules for this file: never invent metrics, clients or quotes.
  Use placeholder markers for anything you have not supplied.
*/

const raw = [
  {
    slug: 'sanich-farms',
    title: 'Sanich Farms online store',
    summary: 'Full-stack e-commerce storefront with online payments and an admin dashboard.',
    role: 'Frontend Developer and Sprint Coordinator',
    timeline: 'May to Aug 2025',
    stack: ['React', 'Redux', 'Node.js', 'Express', 'MongoDB'],
    stackWhy:
      '[PLACEHOLDER: 2 to 3 sentences explaining why you chose React, Redux, Node.js, Express, and MongoDB for this store]',
    problem: '[PLACEHOLDER: 2 to 3 sentences. Who is the store for and what was not working before?]',
    built:
      'Architected the React storefront UI, integrated it with the backend API, and coordinated sprint planning, requirement analysis, backlog management, and documentation.',
    decisions: [
      {
        decision: '[PLACEHOLDER: key technical decision, for example why Redux or how payments are handled]',
        tradeoff: '[PLACEHOLDER: what you gave up or what it cost]',
      },
      {
        decision: '[PLACEHOLDER: second decision]',
        tradeoff: '[PLACEHOLDER: its trade-off]',
      },
    ],
    debuggingStory:
      '[PLACEHOLDER: one real bug you hit in this project, how you diagnosed it, and how you fixed it]',
    notBuilt:
      '[PLACEHOLDER: one feature or abstraction you intentionally left out of scope, and why]',
    outcome: '[PLACEHOLDER: a real metric, or what you learned. Do not guess a number.]',
    screenshots: [
      {
        src: sanichHome,
        width: 1600,
        height: 803,
        alt: 'Home page of the Sanich Farms online store',
        caption: 'Store home page',
      },
      // TODO: add 1 to 3 more real screenshots (product page, checkout, admin dashboard).
    ],
    diagram: 'mern',
    live: 'https://sanich-farms.vercel.app/',
    // Repo currently returns 404 (private or renamed). Restore URL once public:
    // github: 'https://github.com/Sprint-Force/Sanich-Farms',
    github: '',
  },

  // Hidden until each has a real screenshot and a live link.
  {
    slug: 'agri-diagnostics-mobile',
    title: 'Agri-Diagnostics Mobile',
    stack: ['TypeScript', 'React Native', 'Expo'],
    screenshots: [],
    live: 'https://agri-dignostics-mobile.vercel.app',
    github: 'https://github.com/Nana-Kofi-Agyin/Agri-Dignostics-Mobile',
  },
  {
    slug: 'minecraft-diagnosis',
    title: 'MineCraft Diagnosis',
    stack: ['JavaScript'],
    screenshots: [],
    live: 'https://mine-craft-diagnosis.vercel.app',
    github: 'https://github.com/Nana-Kofi-Agyin/MineCraft-Diagnosis',
  },
  {
    slug: 'portfolio-website',
    title: 'Portfolio Website',
    stack: ['React', 'Tailwind CSS', 'Vite'],
    screenshots: [],
    live: 'https://nana-kofi-agyin.vercel.app/',
    github: 'https://github.com/Nana-Kofi-Agyin/PORTFOLIO',
  },
  {
    slug: 'dex-portfolio',
    title: 'DEX Portfolio',
    stack: ['HTML', 'CSS', 'JavaScript'],
    screenshots: [],
    live: 'https://dex-porfolio.vercel.app/',
    github: 'https://github.com/Nana-Kofi-Agyin/DEX-Portfolio',
  },
  {
    slug: 'learning-management-system',
    title: 'MOOC Learning Platform',
    stack: ['Next.js', 'TypeScript', 'Supabase', 'Tailwind CSS'],
    screenshots: [],
    live: 'https://learning-management-system-n6zc.vercel.app/',
    github: 'https://github.com/Nana-Kofi-Agyin/Learning-Management-System',
  },
  {
    slug: 'donation-mobile-app',
    title: 'Donation Mobile App',
    stack: ['TypeScript'],
    screenshots: [],
    live: '',
    github: 'https://github.com/Nana-Kofi-Agyin/Donation-Mobile-App',
  },
  {
    slug: 'automotive-os',
    title: 'Automotive OS',
    stack: ['C'],
    screenshots: [],
    live: '',
    github: 'https://github.com/Nana-Kofi-Agyin/Automotive-OS',
  },
  {
    slug: 'e-commerce',
    title: 'E-Commerce',
    stack: ['JavaScript'],
    screenshots: [],
    live: '',
    github: 'https://github.com/Nana-Kofi-Agyin/E-COMMERCE',
  },
  {
    slug: 'portfolio-builder',
    title: 'Portfolio Builder',
    stack: ['JavaScript'],
    screenshots: [],
    live: '',
    github: 'https://github.com/Nana-Kofi-Agyin/Portfolio-Builder',
  },
  {
    slug: 'python-projects',
    title: 'Python Projects',
    stack: ['Python'],
    screenshots: [],
    live: '',
    github: 'https://github.com/Nana-Kofi-Agyin/Python',
  },
];

const todoFor = (p) => {
  const todo = [];
  if (!p.screenshots.length) todo.push('TODO: add at least one real screenshot');
  if (!p.live) todo.push('TODO: add a real live link');
  if (!p.github) todo.push('TODO: add a real GitHub link');
  return todo;
};

export const projects = raw.map((p) => ({ ...p, todo: todoFor(p) }));

const isPublished = (p) => p.screenshots.length > 0 && Boolean(p.live);

export const publishedProjects = projects.filter(isPublished);
export const hiddenProjects = projects.filter((p) => !isPublished(p));

// Home page shows at most four, in the order listed above.
export const featuredProjects = publishedProjects.slice(0, 4);

export const getProject = (slug) => publishedProjects.find((p) => p.slug === slug);

export const shippedStack = [
  { group: 'Frontend', items: ['React', 'Redux', 'Tailwind CSS'] },
  { group: 'Backend', items: ['Node.js', 'Express', 'MongoDB'] },
  { group: 'Tools', items: ['Git', 'Vercel'] },
];
