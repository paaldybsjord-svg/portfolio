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
    title: 'This Personal Profile Portfolio Website',
    description:
      'A personal website combining my professional experience with a more personal look at who I am, my interests, and the projects I enjoy building. Created as a hands-on exploration of AI-assisted development, Next.js, TypeScript and Tailwind CSS, and deployed on Cloudflare Pages.',
    tags: ['Next.js', 'TypeScript', 'Tailwind CSS', 'Cloudflare Pages'],
    image: '/images/webpage.png',
    // TODO: add link once deployed to paaldybsjord.com (or a GitHub repo link if you make the source public)
  },
  {
    title: 'Fitness App',
    description:
      "Fitness Tracker is a smart workout companion designed to make staying consistent effortless. Set daily workout reminders, create and reuse custom training plans such as Push, Pull, or Leg Day, and log complete workouts in just a few taps. Track your progress for every exercise with personal records, weight progression, and detailed workout history. Get insights into your monthly and yearly training volume, whether you're tracking strength, running, or overall activity — all in one simple, easy-to-use app.",
    tags: ['Android', 'Google Play', 'Mobile App'],
    image: '/images/FitnessLogo.png',
    link: 'https://play.google.com/store/apps/details?id=com.paaldybsjord.paulifitnessapp',
    // TODO: add GitHub link too, if you want to include that
  },
  {
    title: 'Storage Organiser',
    description:
      'A personal organisation app for mapping and managing storage boxes, making it easy to locate stored items during a move or in long-term storage. It combines AI-assisted content suggestions with user verification, using automation to simplify organisation while keeping the user in full control.',
    tags: ['Android', 'AI', 'Mobile App'],
    image: '/images/OrganizerLogo.png',
    link: 'https://github.com/paaldybsjord-svg/Storage-Organiser',
  },
  {
    title: 'More to Come',
    description:
      "A few more projects are currently in progress and not quite ready to share yet. I'll add them here once they're further along.",
    tags: [],
    image: '/images/moretocome.png',
  },
];

export default projects;
