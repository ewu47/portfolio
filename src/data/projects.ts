export type ProjectTier = 'hackathon' | 'shipped' | 'building'

export interface Project {
  slug: string
  title: string
  description: string
  tags: string[]
  tier: ProjectTier
  award?: string
  status?: string
  link?: string
  deepDive: {
    overview: string
    highlights: string[]
    impact: string
    links: { label: string; href: string }[]
  }
}

export const projectTiers: Record<ProjectTier, { label: string; order: number }> = {
  hackathon: { label: 'Hackathon Wins', order: 0 },
  shipped: { label: 'Shipped', order: 1 },
  building: { label: 'In Progress', order: 2 },
}

export const projects: Project[] = [
  {
    slug: 'swarm-wallet',
    title: 'Swarm Wallet',
    description: 'AI purchase intelligence — parallel browser agents scrape retailers and synthesize ranked recommendations.',
    tags: ['Node.js', 'WebSocket', 'Browserbase', 'Stagehand', 'Next.js', 'Snowflake'],
    tier: 'hackathon',
    award: 'Uncommon Hacks · Top 3 Inference',
    link: 'https://github.com/feixiangpeng/Swarm_Wallet',
    deepDive: {
      overview:
        'Swarm Wallet deploys a coordinated swarm of browser agents that scrape relevant retailers in parallel, then an LLM coordinator synthesizes findings into a ranked purchase recommendation with live replay.',
      highlights: [
        'Owned backend orchestration — planner, spawner, per-site agents, coordinator, and WebSocket server',
        'Semaphore-gated LLM concurrency prevents rate-limit cascades across parallel agent runs',
        'Typed event contract (`agent_update` / `verdict`) decouples Node.js backend from Next.js frontend',
        'Snowflake warehouse stores 90-day price history, outlier detection, and semantic memory dashboard',
      ],
      impact: 'Top 3 in the Inference Track at Uncommon Hacks — validated parallel agent orchestration under real-time UI constraints.',
      links: [
        { label: 'GitHub', href: 'https://github.com/feixiangpeng/Swarm_Wallet' },
        { label: 'YouTube Demo', href: 'https://youtu.be/tHYUi-IQEZ0' },
      ],
    },
  },
  {
    slug: 'silo',
    title: 'Silo',
    description: 'Agricultural commodity intelligence — quantitative fair-price engine with a Next.js dashboard.',
    tags: ['FastAPI', 'Next.js', 'Python', 'Gemini', 'API Integrations'],
    tier: 'hackathon',
    award: 'ALI Hackathon · 3rd Place',
    link: 'https://github.com/ewu47/Silo',
    deepDive: {
      overview:
        'Silo combines a FastAPI quantitative engine with a Next.js frontend to surface commodity pricing insights — fair price, transport, storage, and MPI metrics from 6+ API integrations.',
      highlights: [
        'FastAPI engine: fair price, transport, storage carry, scenario EV, and Market Pressure Index — all deterministic',
        'Integrated 6+ APIs (yfinance, USDA, FRED, NOAA, geocoding, ag news) with caching and graceful fallbacks',
        'Gemini used only for interpretation; quantitative decisions stay in the Python layer',
        'Next.js frontend with Zod-validated forms, Recharts dashboard, and KaTeX methodology tab',
      ],
      impact: '3rd place at the ALI Hackathon — separated quantitative modeling from LLM interpretation for trustworthy outputs.',
      links: [
        { label: 'GitHub', href: 'https://github.com/ewu47/Silo' },
        { label: 'YouTube Demo', href: 'https://youtu.be/U67-uGRipGI' },
      ],
    },
  },
  {
    slug: 'fire-cv',
    title: 'Fire CV',
    description: '3D fire safety navigation system — 2nd place out of 100+ teams at NexHacks.',
    tags: ['Three.js', 'React Three Fiber', 'TypeScript', 'Azure OpenAI'],
    tier: 'hackathon',
    award: 'NexHacks · 2nd Place',
    link: 'https://devpost.com/software/fire-cv?ref_content=my-projects-tab&ref_feature=my_projects',
    deepDive: {
      overview:
        'Built an emergency navigation prototype that visualizes fire spread in 3D and quickest and safest evacuation paths in real time.',
      highlights: [
        'Combined simulation + UI to make hazard zones intuitive under time pressure',
        'Integrated Azure OpenAI to explain route choices in plain language',
        'Designed for demo usability with rapid scene loading and clear path overlays',
        'Meta Glasses integration coming soon.',
      ],
      impact: 'Won 2nd place among 100+ teams and validated the concept with hackathon judges focused on practical impact.',
      links: [
        {
          label: 'Devpost',
          href: 'https://devpost.com/software/fire-cv?ref_content=my-projects-tab&ref_feature=my_projects',
        },
        { label: 'YouTube Demo', href: 'https://youtu.be/mxKgB_Cuoo0' },
      ],
    },
  },
  {
    slug: 'divvy-analysis',
    title: 'Divvy Data Analysis',
    description: 'Where did all the Divvy Bikes go? Visualization of 5M+ Chicago bike trip records surrounding UChicago',
    tags: ['PostgreSQL', 'React', 'TypeScript', 'Tableau'],
    tier: 'shipped',
    link: 'https://ewu47.github.io/Wu-Viz/',
    deepDive: {
      overview:
        'This was my analysis on Divvy Bikes around UChicago as an avid user for the academic year 2024-2025. 2025-2026 coming soon.',
      highlights: [
        'Built ETL workflows to clean, transform, and aggregate 5M+ rows',
        'Structured metrics for seasonal usage, station popularity, and route behavior',
        'Shipped a public-facing visualization experience for fast pattern discovery',
      ],
      impact: 'Turned raw trip data into practical transportation insights. Ultimately, place stations next to dorms please.',
      links: [{ label: 'Live Visualization', href: 'https://ewu47.github.io/Wu-Viz/' }],
    },
  },
  {
    slug: 'uchicago-sports-analytics',
    title: 'UChicago Sports Analytics Site',
    description: 'Official organization website, solely developed and deployed on Vercel.',
    tags: ['TypeScript', 'React', 'Vercel'],
    tier: 'shipped',
    link: 'https://www.uchicagosportsanalytics.com',
    deepDive: {
      overview:
        'Designed and shipped the official web presence for the organizationm, this was quite fun to create since I had freedom on anything basically.',
      highlights: [
        'Owned design-to-production execution as the sole developer',
        'Set up maintainable TypeScript React structure for future contributors',
        'Deployed and monitored on Vercel for reliable updates',
      ],
      impact:
        'Provided a polished central hub for recruiting, events, and club visibility with an easy-to-maintain codebase.',
      links: [{ label: 'Live Site', href: 'https://www.uchicagosportsanalytics.com' }],
    },
  },
  {
    slug: 'maketwentyfour',
    title: 'MakeTwentyFour',
    description: 'Multiplayer game of "Make 24"',
    tags: ['React', 'TypeScript', 'Supabase'],
    tier: 'building',
    status: 'Coming Soon',
    deepDive: {
      overview:
        'A realtime multiplayer math game where players race to form 24 using arithmetic from shared card sets.',
      highlights: [
        'This was a game thats pretty popular and I also played with my family growing up.',
        'Realtime match state synchronization',
        'Lightweight game loop focused on speed, fairness, and replayability',
        'Clear UX for quick onboarding and competitive rounds',
      ],
      impact:
        'Targets a fun, social way to practice arithmetic, hope to make it have a rating system with more features in the future.',
      links: [],
    },
  },
  {
    slug: 'pulse',
    title: 'Pulse',
    description: 'Interactive App and website blocker with social study sessions to focus on work.',
    tags: ['React', 'TypeScript'],
    tier: 'building',
    status: 'Coming Soon',
    deepDive: {
      overview: 'Currently just local blocker, need to add social features in the future.',
      highlights: [
        'Focus-mode controls for app and site blocking',
        'Shared sessions for peer accountability and momentum',
        'Planned progress tracking to reinforce healthy habits',
        'Might implement an AI Agent/assistant to help focus on work, or even a CV to see common trends among productivity.',
      ],
      impact: 'I sometimes cannot focus on work, this is the solution to that. I also think its cool to see your study stats.',
      links: [],
    },
  },
  {
    slug: 'sports-ml',
    title: 'Sports ML',
    description: 'Sports ML project in progress.',
    tags: ['Python', 'Machine Learning', 'Sports Analytics'],
    tier: 'building',
    status: 'Coming Soon',
    deepDive: {
      overview: 'Exploring sports analytics and machine learning most likely with Premier League data.',
      highlights: ['Thinking something FPL related becasue my fantasy absolutely sucks.'],
      impact: 'Something that is cool and challenging to work on. Not too sure yet',
      links: [],
    },
  },
]

const tierOrder: ProjectTier[] = ['hackathon', 'shipped', 'building']

export function getProjectsByTier(): { tier: ProjectTier; label: string; projects: Project[] }[] {
  return tierOrder
    .map((tier) => ({
      tier,
      label: projectTiers[tier].label,
      projects: projects.filter((p) => p.tier === tier),
    }))
    .filter((group) => group.projects.length > 0)
}

export function getProjectBySlug(slug: string): Project | undefined {
  return projects.find((p) => p.slug === slug)
}
