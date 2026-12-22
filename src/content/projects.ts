import type { ProjectEntry } from './types';

export const projects: readonly ProjectEntry[] = [
  {
    slug: 'change-impact-predictor',
    title: 'Change Impact Predictor',
    oneLineOutcome:
      'Predicts which repository files a code change will affect, ranked by static dependency and co-change evidence with a Low, Medium, or High risk rating.',
    summary:
      'Change Impact Predictor estimates which files are likely to be affected by a code change before review or merge. It combines static dependency analysis with historical co-change signals to rank impacted files and assign a Low, Medium, or High risk rating. The system uses a React frontend, NestJS API, background workers, PostgreSQL, Redis, Docker, and an XGBoost Python pipeline.',
    stack: ['React', 'NestJS', 'PostgreSQL', 'Redis', 'Docker', 'Python', 'XGBoost'],
    role: 'TODO: [state your exact role, e.g. Solo developer or Backend/ML engineer]',
    timeline: 'TODO: [add start and end month/year]',
    links: {
      live: 'TODO: [add live demo URL or leave empty if not deployed]',
      code: 'TODO: [add public GitHub repository URL]',
    },
    screenshots: [
      {
        src: '/projects/change-impact-overview.jpg',
        alt: 'Change Impact Predictor repository overview showing indexed files, commits, language tiers, and coupled file pairs',
        width: 1264,
        height: 632,
        caption: 'Repository overview with language analysis tiers and most coupled file pairs',
      },
      {
        src: '/projects/change-impact-analyze.jpg',
        alt: 'Change Impact Predictor new analysis view with commit, base-head range, and diff input modes',
        width: 1264,
        height: 632,
        caption: 'New Change Impact Analysis commit and diff selector',
      },
      {
        src: '/projects/change-impact-repos.jpg',
        alt: 'Change Impact Predictor repositories dashboard for registering and indexing Git repositories',
        width: 1264,
        height: 632,
        caption: 'Repositories dashboard for registering and indexing Git repositories',
      },
    ],
    caseStudy: {
      problem:
        'TODO: [2 to 3 sentences explaining why code reviewers miss downstream file impacts and what problem triggered this project]',
      myRole:
        'TODO: [describe which parts of the React UI, NestJS API, worker queue, and Python XGBoost pipeline you built]',
      stackAndWhy:
        'I used React for the inspection interface, NestJS for typed API endpoints, and background workers backed by Redis and PostgreSQL to run repository analysis off the request path. Docker packages the services together. The Python ML pipeline uses XGBoost with time-ordered evaluation so future commits never leak into training splits.',
      keyDecisions: [
        {
          decision: 'Used time-ordered evaluation in the Python XGBoost pipeline.',
          tradeoff:
            'TODO: [state what this cost in training data size or complexity compared to random splits]',
        },
        {
          decision:
            'Combined static dependency edges with historical co-change evidence for file ranking.',
          tradeoff:
            'TODO: [state the trade-off, e.g. cold-start behaviour on new repositories or extra indexing time]',
        },
        {
          decision: 'Offloaded repository indexing and scoring to background workers with Redis.',
          tradeoff:
            'TODO: [state the trade-off, e.g. async UI state handling and extra worker infrastructure]',
        },
      ],
      result:
        'TODO: [add real evaluation metrics from your time-ordered test set, or what you learned building it]',
      whatIdImprove:
        'TODO: [name 1 to 2 concrete improvements you would make next, e.g. GitHub PR bot integration or language parser support]',
    },
  },
  {
    slug: 'akwaaba-cargo',
    title: 'Akwaaba Cargo',
    oneLineOutcome:
      'Mobile-first pre-order and group-buy platform with shareable batch listings, Paystack deposits, SMS updates, and an order dashboard.',
    summary:
      'Akwaaba Cargo is a mobile-first pre-order and group-buy web application built with Next.js, TypeScript, and Supabase. Buyers browse shareable batch listings, pay deposits through Paystack mobile payments, and receive SMS status updates as shipments progress. Operators track batches, deposits, and fulfilment from an order management dashboard built to replace manual chat-based order tracking.',
    stack: ['Next.js', 'TypeScript', 'Supabase', 'Paystack'],
    role: 'TODO: [state your exact role, e.g. Full-stack developer]',
    timeline: 'TODO: [add start and end month/year]',
    links: {
      live: 'https://akwaaba-cargo.vercel.app/',
      code: 'TODO: [add public GitHub repository URL]',
    },
    screenshots: [
      {
        src: '/projects/akwaaba-cargo.jpg',
        alt: 'Akwaaba Cargo mobile-first landing page and three-step pre-order flow',
        width: 1600,
        height: 1000,
        caption: 'Mobile landing page and three-step batch pre-order workflow',
      },
    ],
    caseStudy: {
      problem:
        'TODO: [2 to 3 sentences on how group-buy cargo orders were tracked before and where deposits or status updates broke down]',
      myRole:
        'TODO: [describe what you built across the batch listings, Paystack deposit flow, SMS notifications, and order dashboard]',
      stackAndWhy:
        'I chose Next.js and TypeScript for a mobile-first storefront and dashboard in one codebase. Supabase provides PostgreSQL storage, authentication, and row-level security for buyer and operator data. Paystack handles mobile payment deposits, paired with SMS status updates for buyers.',
      keyDecisions: [
        {
          decision: 'TODO: [decision 1, e.g. how Paystack webhooks verify deposits idempotently]',
          tradeoff: 'TODO: [trade-off for decision 1]',
        },
        {
          decision: 'TODO: [decision 2, e.g. how batch listings and order states are modelled in Supabase]',
          tradeoff: 'TODO: [trade-off for decision 2]',
        },
        {
          decision: 'TODO: [decision 3, e.g. SMS trigger strategy to control messaging cost]',
          tradeoff: 'TODO: [trade-off for decision 3]',
        },
      ],
      result:
        'TODO: [add real outcome, test results, or what you learned. Do not invent numbers.]',
      whatIdImprove:
        'TODO: [name 1 to 2 concrete improvements you would ship next]',
    },
  },
  {
    slug: 'mooc-learning-platform',
    title: 'MOOC Learning Platform',
    oneLineOutcome:
      'Self-paced learning platform with learner and admin roles, progress tracking, auto-graded quizzes, verifiable PDF certificates, and course analytics.',
    summary:
      'MOOC Learning Platform is a self-paced course system built with Next.js, TypeScript, Supabase, and Tailwind CSS. It supports separate learner and admin roles, lesson progress tracking, auto-graded quizzes, verifiable PDF certificates, course analytics, and automated email notifications. Learners complete courses at their own pace while admins publish content and monitor completion from one dashboard.',
    stack: ['Next.js', 'TypeScript', 'Supabase', 'Tailwind CSS'],
    role: 'TODO: [state your exact role, e.g. Full-stack developer]',
    timeline: 'TODO: [add start and end month/year]',
    links: {
      live: 'https://learning-management-system-n6zc.vercel.app/',
      code: 'https://github.com/Nana-Kofi-Agyin/Learning-Management-System',
    },
    screenshots: [
      {
        src: '/projects/mooc-home.jpg',
        alt: 'MOOC Learning Platform landing page with Browse Courses and Create Free Account actions',
        width: 1896,
        height: 912,
        caption: 'MOOC Platform home page in dark mode',
      },
      {
        src: '/projects/mooc-login.jpg',
        alt: 'MOOC Learning Platform login screen supporting Google OAuth and email authentication',
        width: 1896,
        height: 912,
        caption: 'Learner and admin sign-in view with Google and email auth',
      },
      {
        src: '/projects/mooc-signup.jpg',
        alt: 'MOOC Learning Platform account registration form',
        width: 1896,
        height: 912,
        caption: 'Account creation screen',
      },
    ],
    caseStudy: {
      problem:
        'TODO: [2 to 3 sentences explaining the gap or goal that led you to build a self-paced MOOC platform]',
      myRole:
        'TODO: [describe what you designed and implemented across auth/roles, quizzes, PDF certificates, analytics, and emails]',
      stackAndWhy:
        'I built the app with Next.js, TypeScript, and Tailwind CSS for typed server and client components, backed by Supabase for PostgreSQL, authentication, and row-level security separating learner and admin access.',
      keyDecisions: [
        {
          decision: 'Enforced learner and admin permissions with Supabase Auth and Row Level Security.',
          tradeoff:
            'TODO: [trade-off, e.g. writing and testing SQL policies alongside application queries]',
        },
        {
          decision: 'Generated verifiable PDF certificates after quiz and progress completion.',
          tradeoff:
            'TODO: [trade-off, e.g. server generation latency or certificate ID storage]',
        },
        {
          decision: 'TODO: [decision 3, e.g. how auto-graded quizzes or automated emails are triggered]',
          tradeoff: 'TODO: [trade-off for decision 3]',
        },
      ],
      result:
        'TODO: [add real outcome or what you learned. Do not invent user counts.]',
      whatIdImprove:
        'TODO: [name 1 to 2 concrete improvements, e.g. automated end-to-end tests for quiz grading and certificate verification]',
    },
  },
  {
    slug: 'sanich-farms',
    title: 'SANICH Farms E-Commerce and Service Platform',
    oneLineOutcome:
      'Team-built React e-commerce and service interface integrated with a Node.js and PostgreSQL backend.',
    summary:
      'SANICH Farms is a team-built e-commerce and service platform developed between May and August 2025. I built the React frontend interface and integrated it with a Node.js and PostgreSQL backend. Alongside frontend implementation, I coordinated sprint planning, requirement analysis, backlog management, and project documentation so the team shipped features in clear increments.',
    stack: ['React', 'Node.js', 'PostgreSQL'],
    role: 'Frontend Developer and Sprint Coordinator',
    timeline: 'May 2025 to Aug 2025',
    links: {
      live: 'https://sanich-farms.vercel.app/',
      code: 'TODO: [add public GitHub URL once the repository is public]',
    },
    screenshots: [
      {
        src: '/projects/sanich-home.jpg',
        alt: 'Home page of the SANICH Farms E-Commerce and Service Platform',
        width: 1600,
        height: 803,
        caption: 'Storefront home page',
      },
    ],
    caseStudy: {
      problem:
        'TODO: [2 to 3 sentences explaining who SANICH Farms serves and what manual or missing workflow the platform addressed]',
      myRole:
        'I built the React user interface, wired it to the Node.js and PostgreSQL backend endpoints, and handled sprint planning, requirements, backlog tracking, and team documentation.',
      stackAndWhy:
        'The team used React for the storefront and service flows, paired with a Node.js API and PostgreSQL database for structured product, order, and service records.',
      keyDecisions: [
        {
          decision: 'TODO: [decision 1, e.g. how frontend state and API requests were structured]',
          tradeoff: 'TODO: [trade-off for decision 1]',
        },
        {
          decision: 'TODO: [decision 2, e.g. how checkout or service booking validation was handled]',
          tradeoff: 'TODO: [trade-off for decision 2]',
        },
        {
          decision: 'TODO: [decision 3, e.g. sprint scoping or API contract documentation between frontend and backend]',
          tradeoff: 'TODO: [trade-off for decision 3]',
        },
      ],
      result:
        'TODO: [add real outcome or what you learned working across frontend integration and sprint coordination]',
      whatIdImprove:
        'TODO: [name 1 to 2 concrete technical improvements you would make today]',
    },
  },
];

/** Only projects with at least one real screenshot are shown in Selected work. */
export const isPublishedProject = (project: ProjectEntry): boolean =>
  project.screenshots.length > 0;

export const publishedProjects = projects.filter(isPublishedProject);

export const getProjectBySlug = (slug: string): ProjectEntry | undefined =>
  projects.find((project) => project.slug === slug);
