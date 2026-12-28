import auditinsight from '../assets/projects/auditinsight.webp'
import eMboni from '../assets/projects/e-mboni.webp'
import dseMe from '../assets/projects/dse-me.webp'
import eduBridge from '../assets/projects/edu-bridge.webp'
import saferideLogin from '../assets/projects/saferide-login.webp'
import saferideRegister from '../assets/projects/saferide-register.webp'
import shecancode from '../assets/projects/shecancode.webp'
import farmhub from '../assets/projects/farmhub.webp'
import docClassifier from '../assets/projects/doc-classifier.webp'
import aluSparkRole from '../assets/projects/alu-spark-role.webp'
import aluSparkAdmin from '../assets/projects/alu-spark-admin.webp'
import type { Turns } from '../components/patterns'

const gh = (repo: string) => `https://github.com/${repo}`

export interface ProjectLink {
  label: string
  href: string
}

export type Tone = 'blue' | 'earth' | 'ink' | 'clay'

export interface Project {
  slug: string
  name: string
  /** One line for the home page. \u2060 after a hyphen stops the word from splitting across lines. */
  tagline: string
  role: string
  tone: Tone
  /** The project's own pattern. No two are the same. */
  turns: Turns
  images: string[]
  phone?: boolean
  /** Has its own page, but is listed under "More projects". */
  minor?: boolean
  about: string[]
  /** What I built, taken from my own commits and pull requests. */
  built: string[]
  stack: string[]
  links: ProjectLink[]
}

/** Order matters: it is the order on the home page and of "next project". */
export const projects: Project[] = [
  {
    slug: 'auditinsight',
    name: 'AuditInsight',
    tagline: 'Bookkeeping, evidence and e-\u2060signatures for small businesses and NGOs in Rwanda',
    role: 'Main contributor to the web app, and developer on the API',
    tone: 'blue',
    turns: [2, 3, 1, 0],
    images: [auditinsight],
    about: [
      'Paper receipts and contracts get lost, and an audit needs proof for every transaction. AuditInsight keeps each document next to the transaction it supports, so the records are in order before the auditor asks.',
      'Businesses, NGOs and auditors each get their own workspace, and see only what their role allows.',
    ],
    built: [
      'Signing for PDF, Word and Excel files: place a signature on the page, confirm it with a code sent by email, and keep a signed copy with its history.',
      'Guest signing, so someone outside the organisation can sign from a link without an account.',
      'Mobile money checkout and subscriptions, including payments that resume after a page reload.',
      'Private evidence files, served through the API instead of open storage links.',
      'The platform admin area for users, organisations and payments.',
    ],
    stack: ['Next.js', 'React', 'TypeScript', 'Java', 'Spring Boot', 'PostgreSQL'],
    links: [
      { label: 'Visit AuditInsight', href: 'https://www.auditinsight.tech' },
      { label: 'Web code', href: gh('AuditInsight/AuditInsight-Frontend') },
      { label: 'API code', href: gh('AuditInsight/AuditInsight-Backend-SPRINGBOOT') },
    ],
  },
  {
    slug: 'visionguard',
    name: 'VisionGuard',
    tagline: 'The company behind E-\u2060Mboni, a wearable assistant for people who are blind',
    role: 'Chief Technology Officer',
    tone: 'ink',
    turns: [1, 0, 2, 3],
    images: [eMboni],
    about: [
      'E-Mboni is a small camera you wear. It spots obstacles and hazards, then says out loud what is ahead.',
      'In June 2026, VisionGuard received Rwf 7.5 million in seed funding for E-Mboni at the DSE Talent Connect awards in Kigali.',
    ],
    built: [
      'Most of the company website: services, projects, blog, about and contact pages.',
      'A contact form that sends each message straight to the company inbox.',
      'Light and dark mode, and the search and sharing details for each page.',
      'The E-Mboni product page and the story of the award.',
    ],
    stack: ['Next.js', 'React', 'TypeScript', 'Tailwind CSS'],
    links: [
      { label: 'Visit VisionGuard', href: 'https://visionguard.digital' },
      { label: 'Read the story on KURA', href: 'https://kura.rw/how-esther-turned-a-disability-challenge-into-an-ai-solution/' },
      { label: 'Code', href: gh('Esther447/VisionGuard') },
    ],
  },
  {
    slug: 'dse-me',
    name: 'DSE & ME',
    tagline: 'Tracks learners and cohorts in digital skills training',
    role: 'SheCanCODE capstone, most commits on the web app',
    tone: 'earth',
    turns: [0, 1, 2, 3],
    images: [dseMe],
    about: [
      'Training programmes have to show who attended, who finished and what they learned. This platform gives facilitators, programme managers and donors one place to follow every cohort.',
      'It was built by a SheCanCODE capstone team, with a Next.js web app and a Java API in separate repositories.',
    ],
    built: [
      'Sign-up, login and email verification screens.',
      'Assignments and grading, with a page that tracks grades for each learner.',
      'The monitoring dashboard, with tabs for facilitators, courses and participants.',
      'The connection between the web app and the API for cohorts, courses and access requests.',
      'The donor feature and part of the data model on the API.',
    ],
    stack: ['Next.js', 'TypeScript', 'Tailwind CSS', 'React Query', 'Java'],
    links: [
      { label: 'Visit DSE & ME', href: 'https://dse-me-platform.vercel.app' },
      { label: 'Web code', href: gh('SheCanCODE-Capstone-Projects/DSE-ME_capstone_fn') },
      { label: 'API code', href: gh('SheCanCODE-Capstone-Projects/DSE-M-E_capstone_bn') },
    ],
  },
  {
    slug: 'saferide',
    name: 'SafeRide',
    tagline: 'Lets parents follow the school bus live',
    role: 'Mobile developer in a team of four',
    tone: 'clay',
    turns: [1, 3, 2, 0],
    images: [saferideLogin, saferideRegister],
    phone: true,
    about: [
      'Parents in Kigali often have no way to know where the school bus is. SafeRide shows them the bus on its route, and tells them when their child gets on and off.',
      'Drivers run the trip from their phone. Schools manage buses, routes, stops and drivers.',
    ],
    built: [
      'Parent sign-up, where families register each child and ask for a pickup stop.',
      'The driver trip: start, live GPS, attendance and end.',
      'Attendance that still works without a connection and syncs when the phone is back online.',
      'School admin screens, and the Firestore security rules that keep each school’s data separate.',
    ],
    stack: ['Flutter', 'Dart', 'Firebase', 'Hive'],
    links: [
      { label: 'Watch the demo', href: 'https://www.youtube.com/watch?v=19jen9PldAw' },
      { label: 'Code', href: gh('ingdia/safe_ride_app') },
    ],
  },
  {
    slug: 'edu-bridge',
    name: 'EDU-Bridge',
    tagline: 'English, digital skills and mentors for public day school students',
    role: 'Built alone, web app and API',
    tone: 'blue',
    turns: [1, 0, 3, 2],
    images: [eduBridge],
    about: [
      'Students in public day schools often leave without practice in English, computers or job applications. EDU-Bridge gives them lessons in all three, and a mentor to talk to.',
      'It is designed for Senior 4 students, starting with GS Ruyenzi, and works from a school computer lab.',
    ],
    built: [
      'Lessons in listening, speaking, reading, writing and computer basics, with progress tracking.',
      'A CV builder, a cover letter builder and a list of opportunities.',
      'Mentor sessions, feedback on exercises and messaging.',
      'An admin area for schools, mentors, lessons and reports.',
    ],
    stack: ['Next.js', 'TypeScript', 'Tailwind CSS', 'Prisma', 'PostgreSQL'],
    links: [
      { label: 'Visit EDU-Bridge', href: 'https://edu-bridge-frontend.vercel.app' },
      { label: 'Web code', href: gh('ingdia/Edu-bridge_frontend') },
      { label: 'API code', href: gh('ingdia/edu-bridge-backend') },
    ],
  },
  {
    slug: 'shecancode-web',
    name: 'SheCanCODE website',
    tagline: 'A website for a coding bootcamp for women in Rwanda',
    role: 'Built alone, design and frontend',
    tone: 'blue',
    turns: [0, 2, 2, 0],
    images: [shecancode],
    about: [
      'SheCanCODE teaches women to code. I built this website during my internship at Igire Rwanda Organization, which runs the program. It shows what they can learn there, and leads them from choosing a course to applying.',
    ],
    built: [
      'The home page, with the programs, stories from learners, news and partners.',
      'The course list, and a page for each course with its lessons, requirements and outcomes.',
      'The screens of a five-step application form, with a bar that shows progress.',
      'A blog with categories, and a careers page with filters for job type and level.',
      'The about and contact pages, and a layout that fits phones, tablets and laptops.',
    ],
    stack: ['Next.js', 'React', 'TypeScript', 'Tailwind CSS'],
    links: [{ label: 'Visit the website', href: 'https://she-can-code-web.vercel.app' }],
  },
  {
    slug: 'document-classifier',
    name: 'Document Classifier',
    tagline: 'Sorts the scanned papers in a credit application',
    role: 'Built alone, from data to deployment',
    tone: 'clay',
    turns: [0, 2, 3, 1],
    images: [docClassifier],
    about: [
      'Before a credit decision, a lender has to sort everything an applicant hands in. This tool reads a scanned page and says which of nine types it is, such as an invoice, a budget or a letter.',
    ],
    built: [
      'An image model based on MobileNetV2, trained in two stages.',
      'An API for predictions, and a dashboard to upload pages and see results.',
      'Retraining on new uploads. A new model goes live only if it scores within one point of the current one, or better.',
      'Load tests on one, two and three containers, with up to 50 users at once.',
    ],
    stack: ['Python', 'TensorFlow', 'FastAPI', 'React', 'Docker', 'Nginx'],
    links: [
      { label: 'Try it', href: 'https://doc-classifier-8v6d.onrender.com' },
      { label: 'Code', href: gh('ingdia/image-classification-ml-pipeline') },
    ],
  },
  {
    slug: 'alu-spark',
    name: 'ALU Spark',
    tagline: 'Internships at student-led startups',
    role: 'Built alone',
    tone: 'earth',
    turns: [1, 3, 3, 1],
    images: [aluSparkRole, aluSparkAdmin],
    phone: true,
    about: [
      'Students at African Leadership University start companies, and other students look for experience. ALU Spark brings them together in one app.',
    ],
    built: [
      'Search, bookmarks and applications with live status for students.',
      'Startup profiles and opportunity listings for founders.',
      'Messaging between students and founders.',
      'Admin review of new startups, so students only see verified ones.',
    ],
    stack: ['Flutter', 'Riverpod', 'Firebase', 'Cloudinary'],
    links: [
      { label: 'Watch the demo', href: 'https://www.youtube.com/watch?v=I3LmmUz1K48' },
      { label: 'Code', href: gh('ingdia/alu_spark') },
    ],
  },
  {
    slug: 'farmhub',
    name: 'FarmHub',
    tagline: 'A marketplace, equipment rental and pest diagnosis for farmers',
    role: 'Frontend developer in a team of six',
    tone: 'ink',
    turns: [0, 1, 3, 2],
    images: [farmhub],
    minor: true,
    about: [
      'FarmHub lets farmers sell to each other, rent equipment and check a sick plant from a photo. The team built it with a React frontend and a Spring Boot API.',
    ],
    built: [
      'The marketplace, product pages and the shopping cart.',
      'The equipment page, with filters, booking and payment options.',
      'The farmer’s dashboard, with selling, orders, equipment and profile.',
      'The navigation, footer and about page.',
    ],
    stack: ['React', 'Tailwind CSS', 'Java', 'Spring Boot', 'MySQL'],
    links: [
      { label: 'Visit FarmHub', href: 'https://farm-hub-brown.vercel.app' },
      { label: 'Code', href: gh('k10-j/farm_hub') },
    ],
  },
]

/** Commits on the default branch and pull requests, counted on GitHub on `contributionsAsOf`. */
export const contributionsAsOf = '28 December 2026'

export const contributions = [
  { name: 'AuditInsight, web app', slug: 'auditinsight', mine: 361, total: 531, pulls: 72 },
  { name: 'AuditInsight, API', slug: 'auditinsight', mine: 133, total: 390, pulls: 36 },
  { name: 'VisionGuard, website', slug: 'visionguard', mine: 40, total: 50, pulls: 5 },
  { name: 'DSE & ME for SheCanCODE, web app', slug: 'dse-me', mine: 72, total: 172, pulls: 22 },
  { name: 'SafeRide', slug: 'saferide', mine: 72, total: 249, pulls: 16 },
  { name: 'FarmHub', slug: 'farmhub', mine: 29, total: 102, pulls: 13 },
]

export const moreProjects: { name: string; summary: string; stack: string; href: string }[] = [
  { name: '3DP', summary: 'Data maturity assessment for businesses', stack: 'Next.js, Express', href: 'https://3-dp-rw-one.vercel.app' },
  { name: 'Yego SheCan', summary: 'Courses and mentors for women in business', stack: 'Next.js', href: 'https://underserved-women-i7yu.vercel.app' },
  { name: 'NexGen Dairy Farmers', summary: 'Network and forum for young farmers', stack: 'Next.js', href: 'https://agri-farm-ik2c.vercel.app' },
  { name: 'Echo Post', summary: 'Publishing platform with a rich editor', stack: 'Next.js, Prisma', href: 'https://phase-two-capstone-project-lcwk.vercel.app' },
  { name: 'Swift Ride', summary: 'Bus ticket search and booking', stack: 'React', href: 'https://moveza-p46s.vercel.app' },
  { name: 'FreelancerOS', summary: 'Clients, projects and payments in one place', stack: 'React, TypeScript', href: 'https://freelance-os-mocha.vercel.app' },
  { name: 'Movie Times', summary: 'Search and save films and shows', stack: 'React', href: 'https://movie-explorer-gilt-five.vercel.app' },
  { name: 'Book Nest', summary: 'Find books through Open Library', stack: 'JavaScript', href: 'https://phase-one-capstone-project-black.vercel.app' },
  { name: 'QuickHire', summary: 'Job board on plain Node.js', stack: 'Node.js, SQLite', href: 'https://dianeingabire-alu-quick-hire.onrender.com' },
  { name: 'Developer Dashboard', summary: 'GitHub profile and weather', stack: 'React', href: 'https://developer-dashboard-wheat.vercel.app' },
  { name: 'FireTodo', summary: 'Private task lists with sign-in', stack: 'Next.js, Firebase', href: 'https://fire-todo-mu.vercel.app' },
  { name: 'Cele Electronics', summary: 'Storefront for an electronics shop', stack: 'React', href: 'https://e-commerce-qha1.vercel.app' },
  { name: 'ER wait times', summary: 'Predicts hospital waiting time', stack: 'Python, Flutter', href: gh('ingdia/linear_regression_model') },
  { name: 'Credit default risk', summary: 'Classic models against neural networks', stack: 'Python', href: gh('ingdia/summative-intro-ml') },
  { name: 'MoMo SMS dashboard', summary: 'Makes sense of mobile money messages', stack: 'Python', href: gh('rcyubahiro/momo-sms-dashboard') },
  { name: 'Citizen Complaint App', summary: 'Report a problem to the right office', stack: 'React Native', href: gh('ingdia/Citizen_Complaint_App') },
]
