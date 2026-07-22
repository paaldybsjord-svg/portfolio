export interface Project {
  title: string;
  description: string;
  tags: string[];
  image?: string; // TODO: add screenshot paths to /public/images/
  link?: string;
  internal?: boolean; // set true when link points to another page on this site
}

const projects: Project[] = [
  {
    title: 'Päuli Production',
    description:
      'Personal video production work — filming and editing travel and lifestyle films. See the private video archive for a selection of finished pieces.',
    tags: ['Video Production', 'DaVinci Resolve', 'Creative'],
    image: '/images/ProductionLogo.png',
    link: '/videos',
    internal: true,
  },
  {
    title: 'This Portfolio Website',
    description:
      'This site itself — built with Next.js and TypeScript, styled with Tailwind CSS, deployed on Cloudflare Pages, and built with the help of Claude as an AI pair-programmer.',
    tags: ['Next.js', 'TypeScript', 'Tailwind CSS', 'Cloudflare Pages'],
    image: '/images/webpage.png',
    // TODO: add link once deployed to paaldybsjord.com (or a GitHub repo link if you make the source public)
  },
  // TODO: add the two Android apps once you share the name, one-line description,
  // and Google Play Store link for each (and GitHub link too, if you want to include that)
  {
    title: 'More to Come',
    description:
      "A few more projects are currently in progress and not quite ready to share yet. I'll add them here once they're further along.",
    tags: [],
    image: '/images/moretocome.png',
  },
];

export default projects;
