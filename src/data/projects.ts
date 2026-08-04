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
    description:
      'AI shopping platform launching parallel browser agents across 6 live retailers — Top 3 Inference Track at Uncommon Hacks.',
    tags: ['TypeScript', 'React', 'Node.js', 'Stagehand', 'Snowflake', 'WebSocket'],
    tier: 'hackathon',
    award: 'Uncommon Hacks · Top 3 Inference',
    link: 'https://github.com/feixiangpeng/Swarm_Wallet',
    deepDive: {
      overview:
        'AI shopping platform that launches parallel browser agents across 6 live retailers, reducing price-ranked search time by 60%. An LLM coordinator synthesizes findings into ranked recommendations with live agent status streamed over WebSocket.',
      highlights: [
        'Orchestrated multi-agent pipeline with Stagehand for structured data extraction; streamed agent status via WebSocket',
        'Integrated Snowflake for persistent search memory: price history and semantic routing from past queries',
        'Integrated Wafer inference API to serve open-source LLMs across agents, cutting inference cost vs. proprietary APIs',
        'Semaphore-gated LLM concurrency prevents rate-limit cascades across parallel agent runs',
      ],
      impact:
        'Top 3 in the Inference Track at Uncommon Hacks — validated parallel agent orchestration under real-time UI constraints.',
      links: [
        { label: 'GitHub', href: 'https://github.com/feixiangpeng/Swarm_Wallet' },
        { label: 'YouTube Demo', href: 'https://youtu.be/tHYUi-IQEZ0' },
      ],
    },
  },
  {
    slug: 'silo',
    title: 'Silo',
    description:
      'Commodity sale-optimization engine for grain farmers — fair-price model, Market Pressure Index, and Next.js dashboard.',
    tags: ['Next.js', 'TypeScript', 'FastAPI', 'Python', 'Gemini'],
    tier: 'hackathon',
    award: 'ALI Builds Hackathon · 3rd Place',
    link: 'https://github.com/ewu47/Silo',
    deepDive: {
      overview:
        'Built a commodity sale-optimization engine computing expected value across sell-now, wait, and store+hedge scenarios from live CBOT futures, USDA, FRED, and NOAA data — with a Next.js dashboard for recommendations and fair-price breakdowns.',
      highlights: [
        'Custom fair-price model (futures + regional basis + seasonality + weather) and a composite Market Pressure Index',
        'Python/FastAPI backend exposing REST endpoints for the optimization engine',
        'Gemini 2.5 translates model outputs into plain-language interpretations and surfaces nearby co-op buyers',
        'Next.js/TypeScript dashboard for sell/wait/store recommendations and fair-price breakdowns',
      ],
      impact:
        '3rd place at the ALI Builds Hackathon — separated quantitative modeling from LLM interpretation for trustworthy farmer-facing outputs.',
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
    slug: 'maketwentyfour',
    title: 'Make 24: 1v1',
    description:
      'The first real-time multiplayer 24 Game — blitz, timed, and 1v1 modes with ELO matchmaking. Live at make24.live.',
    tags: ['React', 'TypeScript', 'Vite', 'Supabase', 'Tailwind CSS'],
    tier: 'shipped',
    link: 'https://make24.live',
    deepDive: {
      overview:
        'Built the first real-time multiplayer 24 Game. Players race to form 24 using arithmetic from shared card sets, with blitz, timed, and 1v1 modes plus ELO ratings and friend challenges.',
      highlights: [
        'Custom TypeScript engine: recursive solver, puzzle generation, undo logic, and multiple game modes',
        'Real-time multiplayer state-sync over Supabase Realtime with concurrent move resolution',
        'ELO-based matchmaking and reconnection recovery to keep game state consistent across dropped/rejoining clients',
      ],
      impact:
        'Launched publicly at make24.live — 50+ users across blitz, timed, and 1v1 modes.',
      links: [{ label: 'Live Site', href: 'https://make24.live' }],
    },
  },
  {
    slug: 'uchicago-trading-competition',
    title: 'UChicago Trading Competition',
    description:
      'Algorithmic market-making bot trading equities, an ETF, European options, and Fed-rate prediction markets — 9th / 48 teams.',
    tags: ['Python'],
    tier: 'shipped',
    award: '9th / 48 teams',
    link: 'https://github.com/ewu47/UTC-Chicago6-Case1',
    deepDive: {
      overview:
        'Built and used an algorithmic market-making bot trading equities, an ETF, European options, and Fed-rate prediction markets against a custom live market exchange, using fair-value models recalibrated from simulated live earnings and CPI prints.',
      highlights: [
        'Fair-value models recalibrated from simulated live earnings and CPI prints',
        'Low-latency signal-detection loop (1.5s cadence) across the options book for put-call parity and box-spread mispricings',
        'Used implied pricing to detect and trade ETF NAV dislocations against the underlying basket',
      ],
      impact: 'Placed 9th out of 48 teams at the UChicago Trading Competition.',
      links: [{ label: 'GitHub', href: 'https://github.com/ewu47/UTC-Chicago6-Case1' }],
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
    description: 'Official organization website with 400+ page visits — solely developed and deployed on Vercel.',
    tags: ['TypeScript', 'React', 'Vercel'],
    tier: 'shipped',
    link: 'https://www.uchicagosportsanalytics.com',
    deepDive: {
      overview:
        'Designed and shipped the official web presence for the organization. Fun to build with full creative freedom.',
      highlights: [
        'Owned design-to-production execution as the sole developer',
        'Set up maintainable TypeScript React structure for future contributors',
        'Deployed and monitored on Vercel for reliable updates',
      ],
      impact:
        'Provided a polished central hub for recruiting, events, and club visibility — 400+ page visits.',
      links: [{ label: 'Live Site', href: 'https://www.uchicagosportsanalytics.com' }],
    },
  },
  {
    slug: 'pulse',
    title: 'Pulse',
    description:
      'Cross-platform focus menu bar app with system-level app/website blocking — Tauri (Rust + React).',
    tags: ['Rust', 'React', 'TypeScript', 'Tauri', 'Docker'],
    tier: 'building',
    status: 'In Progress',
    deepDive: {
      overview:
        'Cross-platform menu bar app built with Tauri (Rust + React/TypeScript) for focus session management, with system-level blocking and native notification suppression.',
      highlights: [
        'Rust state machine for focus cycle automation, timer persistence, and window state synchronization',
        'System-level app/website blocking and macOS notification suppression via native OS APIs',
        'GitHub Actions CI with Docker Buildx and layer caching to cross-compile Tauri/Rust to Linux',
      ],
      impact: 'Built to fix my own focus problem — and make study stats something you actually want to look at.',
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
