// All site content lives here. Project details are taken from the public repositories
// at https://github.com/hersvin (READMEs, roadmaps and package.json files).

export const profile = {
  name: 'Hersvin Fred Labastida',
  // TODO: confirm the headline. Current job title is "Web and Mobile Developer".
  role: 'Full-stack developer, frontend focused',
  avatar: '/profile.jpg',
  email: 'hersvinlabastida@gmail.com',
  phone: '+63 993 0880 598',
  location: 'Caloocan City, Metro Manila, Philippines',
  availability: 'Open to new opportunities',
  // TODO: put your CV in /public (for example /public/Hersvin-Labastida-CV.pdf) and set the path here.
  resumeUrl: '',
  github: 'https://github.com/hersvin',
  linkedIn: 'https://www.linkedin.com/in/hersvinfred',
}

export const hero = {
  headline: 'I build the systems that get companies off spreadsheets.',
  intro:
    'HR, payroll, inventory and member management, built end to end: the web app your staff use every day, the API and database behind it, and the mobile app in their pocket. 3+ years shipping this for three companies.',
}

/** The hero ledger: what a company gets from one hire. */
export const ledger = {
  title: 'What one hire covers',
  lines: [
    { item: 'Web app your team works in', detail: 'React, Next.js, TypeScript, Tailwind CSS' },
    { item: 'API and database behind it', detail: 'NestJS, Express, PostgreSQL, MSSQL, MySQL' },
    { item: 'Mobile app for staff and members', detail: 'React Native, Expo' },
    { item: 'Docs and tests the next dev can trust', detail: 'OpenAPI, Vitest, Zod, Prisma migrations' },
  ],
  total: { item: 'Developers to hire', value: '1' },
}

/** How the work turns into money for an employer. Each claim points at evidence below. */
export const value = [
  {
    title: 'Manual work becomes software',
    body: 'I have built HR, payroll and timekeeping, inventory, performance reviews and church operations systems. Each one replaces spreadsheets, paper forms or chat threads with one source of truth, so fewer hours go to re-typing and chasing approvals.',
    proof: 'HRIS, Inventory, Performance Management',
  },
  {
    title: 'One person ships the whole feature',
    body: 'I can take a feature from database table to API endpoint to web screen to mobile screen. That means fewer handoffs, fewer waiting days, and a smaller team for the same roadmap.',
    proof: 'Church Management System, AI-yuda',
  },
  {
    title: 'Code your team can keep',
    body: 'Typed end to end with TypeScript and Zod, documented with generated OpenAPI references, covered by Vitest, and organized as monorepos with shared packages. New developers onboard faster and changes break less.',
    proof: 'Church Management System, HRIS',
  },
]

export type CaseStudy = {
  slug: string
  name: string
  kind: string
  problem: string
  built: string
  modules: string[]
  stack: string[]
  repo?: string
  live?: string
  image?: string
}

export const caseStudies: CaseStudy[] = [
  {
    slug: 'church-management-system',
    image: '/projects/church-management-system.png',
    name: 'Church Management System',
    kind: 'Web, API and mobile monorepo',
    problem:
      'A church with several branches tracks members, events, room bookings, classes and kids check-in across separate lists, with no clear view of attendance or growth.',
    built:
      'A pnpm monorepo with a public site and admin app in Next.js 16, a NestJS REST API on PostgreSQL through Prisma, shared Zod schemas and role permissions, an Expo mobile app, and API docs generated on every boot.',
    modules: ['Members and households', 'Events and RSVP', 'Room booking', 'Kids check-in', 'School and classes', 'Reports with CSV and PDF export', 'Role-based access and audit log'],
    stack: ['Next.js 16', 'NestJS', 'PostgreSQL', 'Prisma', 'Zod', 'TanStack Query', 'Expo', 'Vitest'],
    repo: 'https://github.com/hersvin/church-management-system',
  },
  {
    slug: 'hris',
    image: '/projects/hris.png',
    name: 'Human Resources Information System',
    kind: 'Company operations suite',
    problem:
      'Employee records, leave, attendance and payroll inputs spread across spreadsheets lead to duplicate data, manual approvals and weak document control.',
    built:
      'The HR product of a company systems monorepo: a NestJS backend on PostgreSQL with TypeORM, file storage on MinIO, one-time-password sign-in, health checks and a Scalar API reference, planned alongside accounting, inventory and point-of-sale products.',
    modules: ['Employee lifecycle', 'Recruitment and onboarding', 'Leave and attendance', 'Payroll inputs', 'Performance', 'Documents and assets'],
    stack: ['NestJS', 'PostgreSQL', 'TypeORM', 'MinIO', 'OTP auth', 'Docker', 'Vitest'],
    repo: 'https://github.com/hersvin/vin-solutions-corp',
  },
  {
    slug: 'inventory',
    image: '/projects/inventory.png',
    name: 'Inventory Management',
    kind: 'Operations dashboard',
    problem:
      'Without live stock levels, teams over-order, run out of best sellers, and cannot see which suppliers or products drive the business.',
    built:
      'A Next.js dashboard for products, categories, stock levels and suppliers, with analytics charts, team management and per-user permissions.',
    modules: ['Products and categories', 'Stock levels', 'Suppliers', 'Analytics', 'Team and permissions'],
    stack: ['Next.js', 'TypeScript', 'Zustand', 'Recharts', 'React Hook Form', 'Radix UI'],
    repo: 'https://github.com/hersvin/inventory-fe',
  },
  {
    slug: 'pms',
    name: 'Performance Management API',
    kind: 'Backend service',
    problem:
      'Performance reviews done on paper make it hard to set goals, track KPIs and compare results across a team.',
    built:
      'A NestJS API on Microsoft SQL Server with JWT sign-in, employee records, KPI goals and behavioral assessments, Swagger docs, health checks and email notifications.',
    modules: ['Employees', 'KPI goals', 'Behavioral assessments', 'JWT auth'],
    stack: ['NestJS', 'MSSQL', 'JWT', 'Swagger', 'Nodemailer', 'Vitest'],
    repo: 'https://github.com/hersvin/pms',
  },
  {
    slug: 'aiyuda',
    name: 'AI-yuda',
    kind: 'Mobile app and API',
    problem:
      'Handing out government aid (ayuda) by paper list is slow and easy to abuse: the same person can claim twice.',
    built:
      'An Expo mobile app that verifies residents with the camera, QR codes and face detection, with maps and document capture, backed by an Express and MySQL API that tracks pending, verified and allowed members.',
    modules: ['QR and face verification', 'Member verification flow', 'Maps', 'Document capture'],
    stack: ['React Native', 'Expo', 'Express', 'MySQL', 'Sequelize', 'JWT'],
    repo: 'https://github.com/hersvin/AIYUDA',
  },
  {
    slug: 'grace-testament-church',
    image: '/projects/grace-testament-church.png',
    name: 'Grace Testament Church website',
    kind: 'Live website',
    problem: 'A church needs a public site visitors can find, plus a place for staff to manage it.',
    built: 'A Next.js site with a public landing area and an admin area, animated with Framer Motion and WebGL.',
    modules: ['Public landing pages', 'Admin area'],
    stack: ['Next.js', 'TypeScript', 'Tailwind CSS', 'Framer Motion'],
    repo: 'https://github.com/hersvin/grace-testament-church',
    live: 'https://grace-testament-church.vercel.app',
  },
]

/** Smaller and earlier projects, listed compactly. */
export const otherWork: { name: string; note: string; stack: string; repo?: string }[] = [
  // TODO: confirm these three were built at Intellismart (no public code).
  { name: 'HRDotNet', note: 'HR web app: payroll, timekeeping, filing (at work, private code)', stack: 'React, TypeScript, .NET, MSSQL' },
  { name: 'HRPocket', note: 'HR mobile companion app (at work, private code)', stack: 'React, TypeScript, .NET' },
  { name: 'Day One', note: 'Job board for browsing and applying (at work, private code)', stack: 'React, Zustand, .NET, MSSQL' },
  { name: 'BookAJob', note: 'Marketplace for booking professionals', stack: 'Vue, Laravel, MySQL', repo: 'https://github.com/hersvin/BookAJob' },
  { name: 'ERP for SBF', note: 'Enterprise resource planning system', stack: 'JavaScript, SCSS', repo: 'https://github.com/hersvin/ERP_SBF' },
  { name: 'HRIS in React', note: 'HR information system', stack: 'React, MySQL', repo: 'https://github.com/hersvin/HRIS-REACT' },
  { name: 'HRIS in Angular', note: 'The same HRIS rebuilt in Angular', stack: 'Angular, Ant Design, MongoDB', repo: 'https://github.com/hersvin/HRIS-ANGULAR' },
  { name: 'HRIS in PHP', note: 'The original HRIS', stack: 'PHP, MySQL', repo: 'https://github.com/hersvin/HRIS-PHP' },
  { name: 'Classroom Management System', note: 'Classes and students', stack: 'PHP, MySQL', repo: 'https://github.com/hersvin/classroom-management-system' },
  { name: 'Funeral System', note: 'Funeral service operations', stack: 'PHP, MySQL', repo: 'https://github.com/hersvin/funeral-system' },
  { name: 'Inventory API', note: 'Backend for the inventory dashboard, just started', stack: 'Not pushed yet', repo: 'https://github.com/hersvin/inventory-be' },
  { name: 'BizTrack', note: 'Business tracking app, just started', stack: 'Not pushed yet', repo: 'https://github.com/hersvin/biz-track' },
  { name: 'This portfolio', note: 'The site you are on', stack: 'Next.js, TypeScript, Tailwind CSS', repo: 'https://github.com/hersvin/hersvinfredlabastida' },
]

export const experience = [
  {
    role: 'Web and Mobile Developer',
    company: 'Intellismart Technology Inc.',
    logo: '/iti.jpg',
    period: 'Jul 2024 to present',
    points: [
      'Develop responsive web and mobile applications with modern frameworks.',
      'Build reusable components and integrate REST APIs.',
      'Improve performance and user experience across platforms.',
      'Take part in feature planning and code reviews.',
    ],
  },
  {
    role: 'Junior Developer',
    company: 'Endless Logic Innovations Corp.',
    logo: '/eli.jpg',
    period: 'Jan 2024 to Jul 2024',
    points: [
      'Built web applications with modern frontend and backend technologies.',
      'Delivered UI improvements, API integrations and production bug fixes.',
      'Worked in an Agile team with Git-based workflows.',
    ],
  },
  {
    role: 'PHP Developer',
    company: 'Slashtech Solutions Corp.',
    logo: '/slashtech.jpg',
    period: 'Jul 2023 to Jan 2024',
    points: [
      'Developed and maintained PHP backend modules for internal business systems.',
      'Implemented CRUD features, optimized database queries and supported API integrations.',
      'Worked with senior developers on bug fixes, stability and deployments.',
    ],
  },
]

export const education = [
  { title: 'BS Computer Science', school: 'University of Caloocan City', period: '2020 to 2024' },
  { title: 'Senior High School, ICT strand', school: 'AMA Computer Learning Center', period: '2018 to 2020' },
]

export const skills = [
  { group: 'Frontend', items: 'React, Next.js, TypeScript, Tailwind CSS, TanStack Query, Zustand, Framer Motion' },
  { group: 'Backend', items: 'NestJS, Node.js, Express, PHP, Laravel, .NET, REST, OpenAPI' },
  { group: 'Data', items: 'PostgreSQL, MSSQL, MySQL, MongoDB, Prisma, TypeORM, Sequelize' },
  { group: 'Mobile', items: 'React Native, Expo' },
  { group: 'Practice', items: 'Vitest, Zod, monorepos with pnpm, Docker, Git, Agile' },
]

// TODO: these quotes are in Tagalog. Add English versions (with the authors' OK) for international recruiters.
// TODO: add quotes for Rod De Guzman and Jeffrey Biona; until then their cards say they are available on request.
export const references: { name: string; position: string; company: string; text?: string }[] = [
  {
    name: 'Franco De Chavez',
    position: 'Web Developer',
    company: 'Intellismart Technology Inc.',
    text: 'Maayos at organisado ang naging paggawa ng system para sa aming business workflow. Maganda ang communication at mabilis siyang mag-adjust sa changes na kailangan namin.',
  },
  {
    name: 'Michael Macabasag',
    position: 'UI/UX Designer',
    company: 'Intellismart Technology Inc.',
    text: 'Mahusay sa parehong frontend at backend development. Naipasa ang project bago ang deadline at malinis ang code kaya madaling i-maintain at i-improve.',
  },
  {
    name: 'Joseph Abbelanosa',
    position: 'QA Tester',
    company: 'Intellismart Technology Inc.',
    text: 'Maaasahan at may malalim na technical skills. Malaki ang naitulong niya sa pag-improve ng performance ng system at nakapagbigay ng praktikal na solusyon sa mga existing issues.',
  },
  {
    name: 'Rod De Guzman',
    position: 'OW&D Officer',
    company: 'The Table Group Inc.',
  },
  {
    name: 'Jeffrey Biona',
    position: 'Chief Finance Officer',
    company: 'Steelbar Installation Services',
  },
]
