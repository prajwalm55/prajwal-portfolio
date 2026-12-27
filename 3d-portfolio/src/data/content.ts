/**
 * All site content lives here. Edit text, numbers and images in this file;
 * the sections read from it.
 */

export const profile = {
  name: 'Prajwal M',
  firstName: 'prajwal',
  role: 'Freelance Full Stack Developer',
  location: 'Bengaluru, Karnataka, India',
  tagline: 'a freelance full stack developer building web apps, mobile apps and AI features',
  email: 'prajwalms4239@gmail.com',
  /** Swap for a higher-resolution photo when you have one (public/work/…) */
  photo: '/work/prajwal.jpg',
  links: [
    { label: 'GitHub', href: 'https://github.com/prajwalm55', display: 'github.com/prajwalm55' },
    { label: 'LinkedIn', href: 'https://linkedin.com/in/prajwal-m', display: 'linkedin.com/in/prajwal-m' },
  ],
}

/** Single source for the freelance figures. */
export const freelance = {
  since: 'October 2026',
  clients: 3,
  completedProjects: 4,
  ongoingProjects: 2,
}

export const about = `I'm a full stack developer in Bengaluru. I've been freelancing since ${freelance.since}, working with ${freelance.clients} clients on ${freelance.completedProjects} completed projects, with ${freelance.ongoingProjects} more in progress. Before that I spent over a year at Aroha Technology building React interfaces, REST APIs and LangChain features. I like owning the whole flow, from the screen someone taps to the database behind it.`

export const services = [
  {
    name: 'Web applications',
    description:
      'React and TypeScript front ends with clean, responsive interfaces, from admin dashboards to booking flows.',
  },
  {
    name: 'Mobile apps',
    description:
      'Flutter apps for Android and iOS, including voice features, streaks, statistics and Google Play release.',
  },
  {
    name: 'Backend & APIs',
    description:
      'REST APIs with Node.js, Express, NestJS, FastAPI or Spring Boot, backed by PostgreSQL, MySQL or MongoDB.',
  },
  {
    name: 'AI features',
    description:
      'LangChain and LLM integrations, retrieval with Pinecone vector search, and assistants that answer from your content.',
  },
  {
    name: 'Payments & integrations',
    description:
      'Razorpay checkout, email confirmations, PDF and QR generation, and third-party APIs connected end to end.',
  },
]

export type ProjectImage = { src: string; alt: string; fit?: 'cover' | 'contain'; position?: string; bg?: string }

/** A card slot shows a screenshot, or a panel built from the project's own data. */
export type Panel =
  | ({ type: 'image' } & ProjectImage)
  | { type: 'result' }
  | { type: 'stack' }
  | { type: 'points' }
  | { type: 'code' }

export type Project = {
  name: string
  category: string
  period?: string
  summary: string
  points: string[]
  stack: string[]
  /** [left top, left bottom, right] */
  panels: [Panel, Panel, Panel]
  result?: { figure: string; label: string }
}

const warm = '#F7E6D3'

export const projects: Project[] = [
  {
    name: 'Manovaha',
    category: 'Freelance · Mobile app',
    period: '2025 – Present',
    summary: 'A mantra-chanting app in Flutter that counts your chants by listening, so you can chant hands-free.',
    points: [
      'Voice-based counting listens to the spoken mantra and increases the count automatically.',
      'Statistics, streaks and progress tracking for sessions and daily counts.',
      'Membership and paid-plan features for monetisation, with the Google Play release in progress.',
    ],
    stack: ['Flutter', 'Dart', 'Google Play Console'],
    panels: [
      { type: 'image', src: '/work/manovaha-home.jpg', alt: 'Manovaha home screen with next prayer and streak', fit: 'contain', bg: warm },
      { type: 'points' },
      { type: 'image', src: '/work/manovaha-promo.jpg', alt: 'Manovaha store artwork: Chant, Pray, Discover', fit: 'cover' },
    ],
  },
  {
    name: 'WanderWay',
    category: 'Freelance · Web platform',
    summary: 'A travel booking platform I built solo for a client, from tour search to tickets.',
    points: [
      'Tour search, reviews and ratings, bookings and cancellations with live booking status.',
      'Razorpay payments, QR tickets, PDF downloads and booking confirmation emails.',
      'Admin panel for tours, bookings and booking verification.',
    ],
    stack: ['React', 'Node.js', 'Express', 'MongoDB', 'Razorpay'],
    panels: [
      { type: 'image', src: '/work/wanderway-login.jpg', alt: 'WanderWay sign-in screen', fit: 'cover', position: '60% 30%' },
      { type: 'points' },
      { type: 'image', src: '/work/wanderway-home.jpg', alt: 'WanderWay home page: Discover Incredible Places, India', fit: 'cover', position: '50% 45%' },
    ],
  },
  {
    name: 'Edunova',
    category: 'Freelance · School platform',
    summary: 'A school platform where teachers and students share one workspace.',
    points: [
      'Teacher and student dashboards for classes, attendance, assignments, notices, timetables and results.',
      'An AI assistant for text chat, image questions and voice, with models and prompts kept on the backend.',
      'School-scoped sign-in with role checks, request limits and input validation on every AI call.',
    ],
    stack: ['React 19', 'TypeScript', 'NestJS', 'Prisma', 'PostgreSQL'],
    panels: [
      { type: 'stack' },
      { type: 'points' },
      { type: 'image', src: '/work/edunova-brand.jpg', alt: 'Edunova sign-in panel: Every learner has a story worth celebrating', fit: 'cover', position: '50% 40%' },
    ],
  },
  {
    name: 'Learning platform with AI',
    category: 'Project · Web platform',
    period: '2025',
    summary: 'A learning platform where students track progress and ask questions as they work through a course.',
    points: [
      'React.js, Node.js and PostgreSQL, with secure authentication and role-based dashboards.',
      'LangChain with Pinecone vector search for personalised learner assistance.',
      'Course management, real-time progress tracking and multi-level user administration.',
    ],
    stack: ['React.js', 'Node.js', 'PostgreSQL', 'LangChain', 'Pinecone'],
    result: { figure: '40%', label: 'increase in learner engagement' },
    panels: [{ type: 'result' }, { type: 'stack' }, { type: 'points' }],
  },
  {
    name: 'Hackathon & coding test platform',
    category: 'Project · Assessment platform',
    period: '2025',
    summary: 'A platform where organisers run live coding tests and generate questions with an LLM.',
    points: [
      'Supported 5+ programming languages simultaneously.',
      'Live test controls for administrators and automated question generation.',
      'Window proctoring and AI-assisted monitoring for potential malpractice.',
    ],
    stack: [],
    result: { figure: '80%', label: 'less time spent preparing assessment content' },
    panels: [{ type: 'result' }, { type: 'points' }, { type: 'code' }],
  },
]

export const experience = [
  {
    title: 'Freelance Full Stack Developer',
    company: 'Self-employed',
    period: 'Oct 2026 – Present',
    points: [
      `I've worked with ${freelance.clients} clients since I started freelancing. I've completed ${freelance.completedProjects} projects and am currently working on ${freelance.ongoingProjects} more.`,
    ],
  },
  {
    title: 'Full Stack Developer',
    company: 'Aroha Technology · Bengaluru',
    period: 'Aug 2025 – Oct 2026',
    points: [
      'Developed responsive web applications and improved page-load performance by 30%.',
      'Delivered 15+ REST APIs and optimised database operations; structured debugging and testing cut bug turnaround time by 40%.',
      'Worked in a cross-functional team of 8+ people, helping improve internal workflow efficiency by 25%.',
      'Integrated LangChain and LLM APIs to automate tasks and reduce manual intervention by 35%.',
    ],
  },
  {
    title: 'Full Stack Developer Intern',
    company: 'IT Vedant · Bengaluru',
    period: 'Feb 2025 – Jun 2025',
    points: [
      'Built 10+ responsive web modules with React.js and 5+ backend services with Java and Spring Boot.',
      'Built REST APIs with Python, FastAPI and MySQL, improving data retrieval speed by 20% for key features.',
      'Took part in 10+ code reviews and Agile sprint planning, helping deliver three major milestones on time.',
    ],
  },
]

export const education = {
  degree: 'B.E. in Electronics and Communication Engineering',
  school: 'East Point College of Engineering and Technology, Bengaluru · VTU',
  period: '2021 – 2025',
}

export const skills = [
  'JavaScript', 'TypeScript', 'Dart', 'Java', 'Python', 'React.js', 'Flutter', 'Tailwind CSS',
  'Node.js', 'Express.js', 'NestJS', 'FastAPI', 'Spring Boot', 'PostgreSQL', 'MySQL', 'MongoDB',
  'Prisma', 'LangChain', 'OpenAI', 'Gemini', 'Pinecone', 'AWS', 'Git', 'Postman',
]

/** Marquee tiles: single landscape images, or pairs of phone screens. */
export type Tile = { kind: 'image'; src: string; alt: string } | { kind: 'phones'; srcs: [string, string]; alt: string }

export const marqueeRow1: Tile[] = [
  { kind: 'image', src: '/work/manovaha-promo.jpg', alt: 'Manovaha store artwork' },
  { kind: 'phones', srcs: ['/work/manovaha-home.jpg', '/work/manovaha-chant.jpg'], alt: 'Manovaha home and chant screens' },
  { kind: 'image', src: '/work/wanderway-home.jpg', alt: 'WanderWay home page' },
  { kind: 'phones', srcs: ['/work/manovaha-mantra.jpg', '/work/manovaha-discover.jpg'], alt: 'Manovaha mantra and discover screens' },
  { kind: 'image', src: '/work/edunova-brand.jpg', alt: 'Edunova sign-in panel' },
  { kind: 'phones', srcs: ['/work/manovaha-store-1.jpg', '/work/manovaha-store-2.jpg'], alt: 'Manovaha Play Store screenshots' },
]

export const marqueeRow2: Tile[] = [
  { kind: 'image', src: '/work/wanderway-login.jpg', alt: 'WanderWay sign-in screen' },
  { kind: 'phones', srcs: ['/work/manovaha-store-5.jpg', '/work/manovaha-app-mockup.jpg'], alt: 'Manovaha app screens' },
  { kind: 'phones', srcs: ['/work/manovaha-practice-statistics.jpg', '/work/manovaha-continuity-calendar.jpg'], alt: 'Manovaha statistics and calendar screens' },
  { kind: 'image', src: '/work/manovaha-promo.jpg', alt: 'Manovaha store artwork' },
  { kind: 'phones', srcs: ['/work/manovaha-store-3.jpg', '/work/manovaha-store-4.jpg'], alt: 'Manovaha Play Store screenshots' },
  { kind: 'phones', srcs: ['/work/manovaha-chant-counter.jpg', '/work/manovaha-spiritual-settings.jpg'], alt: 'Manovaha chant counter and settings screens' },
]
