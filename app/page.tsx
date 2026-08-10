import Link from 'next/link';
import Image from 'next/image';

const quickLinks = [
  {
    href: '/about',
    label: 'About Me',
    desc: 'Background, skills, and education.',
    icon: (
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
    ),
  },
  {
    href: '/cv',
    label: 'Curriculum Vitae',
    desc: 'Full work history and qualifications.',
    icon: (
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
    ),
  },
  {
    href: '/personal',
    label: 'Outside of Office',
    desc: 'Hiking, skiing, family, and life beyond work.',
    icon: (
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3.75 19.5l6-10.5 4.5 7.5m-1.5-3l2.25-4.5 5.25 10.5H3.75" />
    ),
  },
  {
    href: '/projects',
    label: 'Projects',
    desc: 'Personal side projects and things I build for fun.',
    icon: (
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M17.25 6.75L22.5 12l-5.25 5.25m-10.5 0L1.5 12l5.25-5.25m7.5-3l-4.5 16.5" />
    ),
  },
];

export default function Home() {
  return (
    <>
      {/* Hero */}
      <section className="bg-ink border-b border-navy">
        <div className="max-w-5xl mx-auto px-6 py-20 md:py-28 grid md:grid-cols-2 gap-16 items-center w-full">
          <div className="space-y-6">
            <p className="text-accent-light text-sm font-semibold tracking-widest uppercase">
              Hello, I&apos;m
            </p>
            <h1 className="text-5xl md:text-6xl font-bold text-white leading-tight tracking-tight">
              Paal Dybsjord
            </h1>
            <p className="text-xl text-slate-300 font-light">
              Asset Management&nbsp;|&nbsp;Zürich → Norway
            </p>
            <p className="text-slate-400 leading-relaxed max-w-md">
              With more than 10 years of experience at UBS Asset Management,
              I&apos;ve built my career around delivering projects that improve
              processes, automate manual work, and drive meaningful business
              change. While my career began in operations, that foundation has
              given me valuable insight into how organisations function,
              allowing me to successfully lead cross-functional transformation
              initiatives and deliver lasting improvements across global teams.
            </p>
            <div className="flex flex-wrap gap-4 pt-2">
              <Link
                href="/cv"
                className="inline-flex items-center px-5 py-2.5 bg-accent text-white text-sm font-medium rounded hover:bg-accent-dark transition-colors"
              >
                View CV
              </Link>
              <Link
                href="/projects"
                className="inline-flex items-center px-5 py-2.5 border border-slate-600 text-slate-200 text-sm font-medium rounded hover:border-accent-light hover:text-accent-light transition-colors"
              >
                Projects
              </Link>
              <Link
                href="https://linkedin.com/in/paaldybsjord"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center px-5 py-2.5 border border-slate-600 text-slate-200 text-sm font-medium rounded hover:border-accent-light hover:text-accent-light transition-colors gap-2"
              >
                <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M19 3A2 2 0 0121 5v14a2 2 0 01-2 2H5a2 2 0 01-2-2V5a2 2 0 012-2h14m-.5 15.5v-5.3a3.26 3.26 0 00-3.26-3.26c-.85 0-1.84.52-2.32 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 011.4 1.4v4.93h2.79M6.88 8.56a1.68 1.68 0 001.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 00-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z" />
                </svg>
                LinkedIn
              </Link>
            </div>
          </div>

          {/* Headshot */}
          <div className="flex justify-center md:justify-end">
            <div className="relative w-72 h-72 md:w-80 md:h-80">
              <div className="relative w-full h-full rounded-2xl overflow-hidden bg-slate-800 shadow-lg">
                <Image
                  src="/images/headshot.jpg"
                  alt="Paal Dybsjord"
                  fill
                  className="object-cover"
                  priority
                />
              </div>
              <div className="absolute -bottom-5 -left-5 bg-navy border border-slate-700 rounded-xl shadow-lg px-4 py-3 flex items-center gap-3">
                <span className="flex items-center justify-center w-9 h-9 rounded-full bg-accent text-white flex-shrink-0">
                  <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.286 3.958a1 1 0 00.95.69h4.162c.969 0 1.371 1.24.588 1.81l-3.367 2.446a1 1 0 00-.363 1.118l1.287 3.957c.3.922-.755 1.688-1.538 1.118l-3.367-2.446a1 1 0 00-1.176 0l-3.367 2.446c-.783.57-1.838-.196-1.538-1.118l1.287-3.957a1 1 0 00-.363-1.118L2.063 9.385c-.783-.57-.38-1.81.588-1.81h4.163a1 1 0 00.95-.69l1.285-3.958z" />
                  </svg>
                </span>
                <div className="leading-tight">
                  <p className="text-white text-sm font-semibold">10+ Years</p>
                  <p className="text-slate-400 text-xs">Experience</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Quick-links grid */}
      <section className="max-w-5xl mx-auto px-6 py-16">
        <div className="grid sm:grid-cols-2 gap-6">
          {quickLinks.map(({ href, label, desc, icon }) => (
            <Link
              key={href}
              href={href}
              className="group p-6 border border-slate-200 rounded-xl bg-white hover:border-accent hover:shadow-md transition-all"
            >
              <span className="inline-flex items-center justify-center w-11 h-11 rounded-lg bg-offwhite text-accent mb-4 group-hover:bg-accent group-hover:text-white transition-colors">
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  {icon}
                </svg>
              </span>
              <h2 className="font-semibold text-navy group-hover:text-accent transition-colors mb-1">
                {label}
              </h2>
              <p className="text-sm text-muted">{desc}</p>
              <span className="mt-4 inline-block text-sm text-accent font-medium">
                Read more →
              </span>
            </Link>
          ))}
        </div>
      </section>
    </>
  );
}
