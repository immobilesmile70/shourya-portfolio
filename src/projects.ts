export const profile = {
  name: 'Shourya Suthar',
  github: 'https://github.com/immobilesmile70',
  contact: 'https://www.instagram.com/beastdora/',
  handle: '@beastdora',
}

export interface Project {
  slug: string
  title: string
  category: string
  status: string
  tools: string[]
  summary: string
  lead: string
  cover: { src: string; width: number; height: number; alt: string; caption: string }
  detail?: { src: string; width: number; height: number; alt: string; caption: string }
  live?: string
  source?: string
  notes: { title: string; body: string }[]
}

export const projects: Project[] = [
  {
    slug: 'upgrind',
    title: 'UpGrind',
    category: 'Productivity app',
    status: 'Public beta',
    tools: ['JavaScript', 'Vite', 'IndexedDB', 'Firebase'],
    summary: 'A focus timer that turns time spent on tasks into XP.',
    lead: 'Checking off a task tells you when it ended. I wanted to see the work that went into it, even on days when nothing came off the list.',
    cover: {
      src: '/prints/landing.webp',
      width: 1200,
      height: 780,
      alt: 'The public UpGrind homepage introducing its focus timer and task generator',
      caption: 'UpGrind’s public landing page.',
    },
    detail: {
      src: '/prints/session.webp',
      width: 769,
      height: 516,
      alt: 'Example session summary showing elapsed time and five XP earned',
      caption: 'A completed session, with its duration and XP reward.',
    },
    live: 'https://upgrind.vercel.app/',
    notes: [
      {
        title: 'Measuring a session',
        body: 'A task can hold notes and smaller steps. Start its timer and the browser tab shows the time, even while you work elsewhere. The timer measures elapsed time from a timestamp, so a delayed screen update doesn’t have to cost you a second of progress.',
      },
      {
        title: 'When the connection drops',
        body: 'I let the interface show a task edit immediately. IndexedDB keeps a local copy, and a queue holds changes for the server. When the connection returns, pending edits can be retried. Repeated timer updates can share a single queued operation.',
      },
      {
        title: 'Keeping the timer in sight',
        body: 'A compact picture-in-picture view keeps the session visible over other windows. Music playback and an AI chat panel sit alongside the task list, so the timer stays within reach while you look up a question or pick a track.',
      },
    ],
  },
  {
    slug: 'windows-12-web',
    title: 'Windows 12 Web',
    category: 'Windows web clone',
    status: 'Browser prototype',
    tools: ['HTML', 'CSS', 'JavaScript', 'Canvas'],
    summary: 'A browser desktop with draggable windows and apps.',
    lead: 'A desktop starts to feel familiar when a window goes back exactly where you left it. I built a Windows-inspired desktop to work through those small expectations in a browser.',
    cover: {
      src: '/prints/windows.webp',
      width: 1440,
      height: 900,
      alt: 'Clock and Calculator open on the simulated Windows desktop',
      caption: 'Clock and Calculator in a staged session of the public web demo.',
    },
    live: 'https://windows-12-web.vercel.app/',
    source: 'https://github.com/immobilesmile70/Windows-12-web',
    notes: [
      {
        title: 'Remembering the window',
        body: 'When a window takes focus, it moves to the front. Before it fills the desktop, I save its position, width and height. Restore reads those four values back, leaving the other windows where they were.',
      },
      {
        title: 'Finding an empty spot',
        body: 'A dragged icon snaps to the nearest grid cell. The desktop keeps track of occupied cells and looks for an open one if the drop target is taken. It also checks the edges so icons stay within the desktop.',
      },
      {
        title: 'Working inside the frame',
        body: 'The apps share the window controls, but each has its own interaction model. Clock draws moving hands on a canvas. Paint follows the pointer with a brush, while Notepad can open and save text files.',
      },
    ],
  },
]

// Copy a starter into projects above. Only that array generates pages.
// Complete all fields and supply your own images before publishing.
const blank: Project = {
  slug: '',
  title: '',
  category: '',
  status: '',
  tools: [],
  summary: '',
  lead: '',
  cover: { src: '', width: 0, height: 0, alt: '', caption: '' },
  notes: [
    { title: '', body: '' },
    { title: '', body: '' },
  ],
}
export const starters = {
  app: { ...blank, category: 'Web application', live: '' },
  library: { ...blank, category: 'Open source library', source: '' },
  experiment: {
    ...blank,
    category: 'Interaction study',
    detail: { src: '', width: 0, height: 0, alt: '', caption: '' },
  },
} satisfies Record<string, Project>
