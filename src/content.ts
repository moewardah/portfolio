// Everything the site says about you lives here, so it can be edited in one place.

export const PROFILE = {
  name: 'M. Wardah',
  role: 'Junior Software Engineer',
  // One sentence per line in the hero.
  pitch: [
    'Frontend-focused full-stack JavaScript developer.',
    'I build fast, accessible interfaces and the systems behind them.',
  ],
  email: 'wardah-m@outlook.com',
  // Put the PDF at public/resume.pdf.
  resume: '/resume.pdf',
  github: 'https://github.com/moewardah',
}

export const QAYYIM = {
  name: 'Qayyim',
  arabicName: 'قيّم',
  summary:
    'A Quran memorization and recitation app for students, their teachers, and the mosques and Quran centers that run their study circles.',
  facts: ['Live', '500+ users', 'Web · Android'],
  url: 'https://qayyim-app.com',
  urlLabel: 'qayyim-app.com',
  highlights: [
    {
      title: 'Live recitation circles',
      body: 'Teacher-led voice calls on LiveKit, with moderation and a seat for supervisors to listen in.',
    },
    {
      title: 'Real-time chat',
      body: 'Group and one-to-one threads over WebSockets, reconciled so no message is lost on a dropped connection.',
    },
    {
      title: 'AI that follows your recitation',
      body: 'An on-device speech model tracks where you are in the page and marks mistakes word by word.',
    },
    {
      title: 'Built for slow networks',
      body: 'Offline-first PWA and Android app. Launch on a slow connection cut from 20 s to 12 s.',
    },
    {
      title: 'Students to whole mosques',
      body: 'Roles for students, teachers and supervisors, with groups, assigned plans and progress tracking.',
    },
    {
      title: 'Arabic first',
      body: 'Right-to-left interface in Arabic, English and Turkish, down to the localized emails.',
    },
  ],
  stack: [
    'React',
    'TypeScript',
    'Vite',
    'TanStack Query',
    'Zustand',
    'Capacitor',
    'Django REST',
    'Channels',
    'Celery',
    'PostgreSQL',
    'Redis',
    'LiveKit',
    'Docker',
  ],
}

// Newest first.
export const EXPERIENCE: { when: string; title: string; org?: string; body?: string }[] = [
  {
    when: 'Apr 2026 – Present',
    title: 'Full-stack developer',
    org: 'Qayyim',
    body: 'Building a Quran memorization app across the whole stack, from the React app to the Django API and the servers it runs on. Live with 500+ users.',
  },
  {
    when: '2025 – Mar 2026',
    title: 'Fullstack Developer Path',
    org: 'Scrimba',
    body: 'Full-stack JavaScript bootcamp, learned by building: React, Node.js and Express.',
  },
  {
    when: 'Jul 2025',
    title: 'BSc Software Engineering',
    org: 'Üsküdar University',
  },
]

export const ABOUT = {
  paragraphs: [
    "I'm a junior software engineer who works mostly on the frontend and goes across the stack whenever the product needs it. I care about interfaces that feel quick on a cheap phone and a bad connection, read well in more than one language, and hold up when real people lean on them.",
    'My biggest project so far is Qayyim, which I have built across the whole stack: the React app, the Django API behind it, the real-time chat and calls, and the servers it runs on.',
  ],
  languages: [
    { name: 'Arabic', level: 'native' },
    { name: 'English', level: 'fluent' },
    { name: 'German', level: 'intermediate' },
  ],
  skills: [
    // Each item needs a matching icon in src/sections/skillIcons.ts.
    { group: 'Languages', items: ['JavaScript', 'TypeScript', 'HTML5', 'CSS3'] },
    { group: 'Frontend', items: ['React', 'Next.js', 'Vite', 'PWA', 'Capacitor'] },
    { group: 'Backend & data', items: ['Node.js', 'Express', 'Prisma', 'PostgreSQL', 'SQLite', 'Supabase'] },
    { group: 'Tools', items: ['Git', 'GitHub', 'Docker', 'Nginx', 'Linux', 'Claude Code'] },
  ],
}
