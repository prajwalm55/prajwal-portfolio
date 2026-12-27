/**
 * All editable site and résumé content lives here.
 * The opening summary, experience entry and printable résumé all read from
 * these records, so update a fact once and it changes everywhere.
 */

export type MonthYear = { year: number; month: number } // month is 1–12

export type Link = { label: string; href: string; display: string }

export type Role = {
  id: string
  title: string
  company?: string
  location?: string
  start: MonthYear
  end?: MonthYear // omitted = present
  /** Points shown immediately on the site */
  highlights: string[]
  /** Points revealed with "More details" on the site (all print on the résumé) */
  details: string[]
}

export type Project = {
  id: string
  number: string
  year: number
  title: string
  lead: string
  result: { figure: string; label: string }
  implementation: string[]
  /** Only list tools the résumé actually names for this project */
  stack: string[]
  demo: 'lesson-assistant' | 'organiser'
}

export type SkillGroup = { label: string; items: string[] }

export const profile = {
  name: 'Prajwal M',
  role: 'Freelance Full Stack Developer',
  location: 'Bengaluru, Karnataka, India',
  intro:
    'I build web applications for clients, from React interfaces to backend APIs. My work includes AI tools that answer learners’ questions and help instructors create coding tests.',
  email: 'prajwalms4239@gmail.com',
  links: {
    github: {
      label: 'GitHub',
      href: 'https://github.com/prajwalm55',
      display: 'github.com/prajwalm55',
    },
    linkedin: {
      label: 'LinkedIn',
      href: 'https://linkedin.com/in/prajwal-m',
      display: 'linkedin.com/in/prajwal-m',
    },
  } satisfies Record<string, Link>,
}

/** The single source of truth for freelance figures. Keep client and project counts separate. */
export const freelance = {
  title: 'Freelance Full Stack Developer',
  start: { year: 2026, month: 10 } satisfies MonthYear,
  clients: 3,
  completedProjects: 4,
  ongoingProjects: 2,
}

const plural = (n: number, one: string, many: string) => `${n} ${n === 1 ? one : many}`

export const freelanceFigures = [
  { value: freelance.clients, label: freelance.clients === 1 ? 'client' : 'clients' },
  {
    value: freelance.completedProjects,
    label: freelance.completedProjects === 1 ? 'completed project' : 'completed projects',
  },
  {
    value: freelance.ongoingProjects,
    label: freelance.ongoingProjects === 1 ? 'ongoing project' : 'ongoing projects',
  },
]

export const freelanceSummary = `I’ve worked with ${plural(freelance.clients, 'client', 'clients')} since I started freelancing. I’ve completed ${plural(freelance.completedProjects, 'project', 'projects')} and am currently working on ${freelance.ongoingProjects} more.`

export const experience: Role[] = [
  {
    id: 'freelance',
    title: freelance.title,
    start: freelance.start,
    highlights: [freelanceSummary],
    details: [],
  },
  {
    id: 'aroha',
    title: 'Full Stack Developer',
    company: 'Aroha Technology',
    location: 'Bengaluru, Karnataka',
    start: { year: 2025, month: 8 },
    end: { year: 2026, month: 10 },
    highlights: [
      'Developed responsive web applications and improved page-load performance by 30%.',
      'Delivered 15+ REST APIs and optimised database operations. Structured debugging and testing cut bug turnaround time by 40%.',
    ],
    details: [
      'Collaborated in a cross-functional team of 8+ people, helping improve internal workflow efficiency by 25%.',
      'Integrated LangChain and LLM APIs to automate tasks and reduce manual intervention by 35%.',
    ],
  },
  {
    id: 'itvedant',
    title: 'Full Stack Developer Intern',
    company: 'IT Vedant',
    location: 'Bengaluru, Karnataka',
    start: { year: 2025, month: 2 },
    end: { year: 2025, month: 6 },
    highlights: [
      'Built 10+ responsive web modules with HTML, CSS, JavaScript and React.js, plus 5+ backend services with Java and Spring Boot.',
      'Developed and consumed REST APIs with Python, FastAPI and MySQL, improving data retrieval speed by 20% for key features.',
    ],
    details: [
      'Participated in 10+ code reviews and Agile sprint planning, helping deliver three major milestones on time.',
    ],
  },
]

export const projects: Project[] = [
  {
    id: 'lms',
    number: '01',
    year: 2025,
    title: 'Learning Management System with AI Integration',
    lead: 'I built a learning platform where students can track their progress and ask questions as they work through a course.',
    result: { figure: '40%', label: 'increase in learner engagement' },
    implementation: [
      'I used React.js, Node.js and PostgreSQL for the platform.',
      'I integrated LangChain with Pinecone vector search to support personalised learner assistance.',
      'I also implemented secure authentication, course management, real-time progress tracking, role-based dashboards and multi-level user administration.',
    ],
    stack: ['React.js', 'Node.js', 'PostgreSQL', 'LangChain', 'Pinecone'],
    demo: 'lesson-assistant',
  },
  {
    id: 'hackathon',
    number: '02',
    year: 2025,
    title: 'Hackathon & Coding Test Platform',
    lead: 'I built a platform where organisers can run live coding tests and generate questions with an LLM.',
    result: { figure: '80%', label: 'less time spent preparing assessment content' },
    implementation: [
      'The platform supported 5+ programming languages simultaneously.',
      'I built live test controls for administrators.',
      'I integrated automated question generation, window proctoring and AI-assisted monitoring for potential malpractice.',
    ],
    stack: [], // the résumé names no framework, model vendor or database for this project
    demo: 'organiser',
  },
]

export const skills: SkillGroup[] = [
  {
    label: 'Languages and web fundamentals',
    items: ['JavaScript', 'TypeScript', 'Java', 'Python', 'HTML', 'CSS'],
  },
  { label: 'Frontend', items: ['React.js', 'Tailwind CSS', 'Bootstrap'] },
  { label: 'Backend', items: ['Node.js', 'Express.js', 'FastAPI', 'Spring Boot'] },
  { label: 'Data', items: ['MySQL', 'PostgreSQL', 'MongoDB', 'Pinecone vector database'] },
  { label: 'AI', items: ['LangChain', 'OpenAI and Gemini integrations', 'Pinecone vector search'] },
  { label: 'Tools and cloud', items: ['Git', 'GitHub', 'Postman', 'AWS'] },
]

export const education = {
  degree: 'Bachelor of Engineering in Electronics and Communication Engineering',
  start: 2021,
  end: 2025,
  school: 'East Point College of Engineering and Technology, Bengaluru',
  university: 'Visvesvaraya Technological University (VTU)',
}

/** The shared sample question used in the hero and the organiser demo. */
export const sampleQuestion = {
  number: '01',
  label: 'Sample coding question',
  prompt: 'What does this JavaScript expression return?',
  code: '[2, 4, 6].map(n => n / 2)',
  answers: ['[2, 4, 6]', '[1, 2, 3]', '12'],
  correct: '[1, 2, 3]',
  explanation: 'map returns a new array after dividing each item by two.',
}

export const nav = [
  { label: 'Work', href: '#work' },
  { label: 'Experience', href: '#experience' },
  { label: 'Skills', href: '#skills' },
  { label: 'Contact', href: '#contact' },
]

const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec']

export const formatMonth = (d: MonthYear) => `${MONTHS[d.month - 1]} ${d.year}`

export const formatRange = (start: MonthYear, end?: MonthYear) =>
  `${formatMonth(start)} – ${end ? formatMonth(end) : 'Present'}`
