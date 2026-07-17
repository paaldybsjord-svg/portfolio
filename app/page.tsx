import Link from 'next/link';

export default function Home() {
  return (
    <>
      {/* Hero */}
      <section className="min-h-[90vh] flex items-center border-b border-gray-200">
        <div className="max-w-5xl mx-auto px-6 py-20 grid md:grid-cols-2 gap-16 items-center w-full">
          <div className="space-y-6">
            <p className="text-accent text-sm font-semibold tracking-widest uppercase">
              Portfolio
            </p>
            <h1 className="text-5xl md:text-6xl font-bold text-navy leading-tight tracking-tight">
              Paal Dybsjord
            </h1>
            <p className="text-xl text-charcoal font-light">
              Finance &amp; Transformation&nbsp;|&nbsp;Zürich → Oslo
            </p>
            {/* TODO: update bio paragraph with your actual text */}
            <p className="text-muted leading-relaxed max-w-md">
              Finance and transformation professional with a track record of
              delivering data-driven insights and process automation across
              international organisations. Passionate about bridging strategy
              and technology to drive meaningful change.
            </p>
            <div className="flex flex-wrap gap-4 pt-2">
              <Link
                href="/cv"
                className="inline-flex items-center px-5 py-2.5 bg-navy text-white text-sm font-medium rounded hover:bg-accent transition-colors"
              >
                View CV
              </Link>
              <Link
                href="/projects"
                className="inline-flex items-center px-5 py-2.5 border border-navy text-navy text-sm font-medium rounded hover:border-accent hover:text-accent transition-colors"
              >
                Projects
              </Link>
              <Link
                href="https://linkedin.com/in/paaldybsjord"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center px-5 py-2.5 border border-gray-300 text-charcoal text-sm font-medium rounded hover:border-accent hover:text-accent transition-colors gap-2"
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
            <div className="relative w-72 h-72 md:w-80 md:h-80 rounded-2xl overflow-hidden bg-gray-200 shadow-lg flex flex-col items-center justify-center text-muted text-sm gap-2">
              {/* TODO: replace with next/image once you add /public/images/headshot.jpg */}
              <svg className="w-12 h-12" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
              </svg>
              <span>TODO: add headshot</span>
              <code className="text-xs">/public/images/headshot.jpg</code>
            </div>
          </div>
        </div>
      </section>

      {/* Quick-links strip */}
      <section className="max-w-5xl mx-auto px-6 py-16 grid md:grid-cols-3 gap-6">
        {([
          { href: '/about', label: 'About Me', desc: 'Background, skills, and education.' },
          { href: '/cv', label: 'Curriculum Vitae', desc: 'Full work history and qualifications.' },
          { href: '/projects', label: 'Projects', desc: 'Selected work and side projects.' },
        ] as const).map(({ href, label, desc }) => (
          <Link
            key={href}
            href={href}
            className="group p-6 border border-gray-200 rounded-xl bg-white hover:border-accent hover:shadow-md transition-all"
          >
            <h2 className="font-semibold text-navy group-hover:text-accent transition-colors mb-1">
              {label}
            </h2>
            <p className="text-sm text-muted">{desc}</p>
            <span className="mt-4 inline-block text-sm text-accent font-medium">
              Read more →
            </span>
          </Link>
        ))}
      </section>
    </>
  );
}
