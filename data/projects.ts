export interface Project {
  title: string;
  description: string;
  tags: string[];
  image?: string; // TODO: add screenshot paths to /public/images/
  link?: string;
}

const projects: Project[] = [
  {
    title: 'Automation Dashboard',
    description:
      'An Alteryx-powered reporting pipeline that aggregates data from multiple sources into an interactive Power BI dashboard, reducing manual reporting time by 80%.',
    tags: ['Alteryx', 'Power BI', 'SQL', 'Process Automation'],
    // TODO: add link to live dashboard or case-study page
  },
  {
    title: 'Web App — Claude API',
    description:
      'A lightweight web application built on top of the Anthropic Claude API. Demonstrates prompt engineering, streaming responses, and a clean chat interface.',
    tags: ['Next.js', 'TypeScript', 'Claude API', 'Tailwind CSS'],
    // TODO: add link to GitHub repo or live demo
  },
  {
    title: 'DaVinci Resolve Fusion Effect',
    description:
      'A custom Fusion macro for DaVinci Resolve that automates a multi-step colour-grading workflow, packaged as a reusable effect for video editors.',
    tags: ['DaVinci Resolve', 'Fusion', 'Lua', 'Video Production'],
    // TODO: add link to download or tutorial
  },
];

export default projects;
