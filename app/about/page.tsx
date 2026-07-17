export const metadata = {
  title: 'About — Paal Dybsjord',
};

const skills = [
  'Alteryx',
  'Power BI',
  'Excel / VBA',
  'Agile / SAFe',
  'Change Management',
  'Process Automation',
  'Financial Reporting',
  'Stakeholder Engagement',
  'SQL',
  'Python (basics)',
];

const education = [
  {
    degree: 'MSc International Business',
    institution: 'Aston Business School',
    location: 'Birmingham, UK',
    period: '2018 – 2019',
  },
  {
    degree: 'Exchange Programme',
    institution: 'Universidade Católica Portuguesa',
    location: 'Lisbon, Portugal',
    period: '2017',
  },
  {
    degree: 'BSc Business Administration',
    institution: 'BI Norwegian Business School',
    location: 'Oslo, Norway',
    period: '2015 – 2018',
  },
];

export default function About() {
  return (
    <div className="max-w-5xl mx-auto px-6 py-20">
      <h1 className="text-4xl font-bold text-navy mb-12">About</h1>

      {/* Bio + photo */}
      <div className="grid md:grid-cols-3 gap-12 mb-16">
        {/* Photo */}
        <div className="md:col-span-1 flex md:justify-start justify-center">
          <div className="w-56 h-56 md:w-full md:h-72 rounded-xl bg-gray-200 flex flex-col items-center justify-center text-muted text-sm gap-2 shadow">
            {/* TODO: replace with <Image src="/images/about-photo.jpg" alt="Paal Dybsjord" fill className="object-cover" /> */}
            <svg className="w-10 h-10" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
            </svg>
            <code className="text-xs">/public/images/about-photo.jpg</code>
          </div>
        </div>

        {/* Bio text */}
        <div className="md:col-span-2 space-y-4 text-charcoal leading-relaxed">
          {/* TODO: replace with your actual bio */}
          <p>
            I am a finance and transformation professional with experience across financial
            reporting, process automation, and cross-functional change programmes in
            international organisations. Currently based between Zürich and Oslo, I work
            at the intersection of finance, data, and technology.
          </p>
          <p>
            My background spans roles in financial planning and analysis, reporting
            excellence, and ERP transformation. I bring both analytical rigour and a
            pragmatic, people-first approach to delivering change that sticks.
          </p>
          <p>
            Outside of work, I am interested in video production, software development,
            and endurance sports.
          </p>
        </div>
      </div>

      {/* Skills */}
      <section className="mb-16">
        <h2 className="text-2xl font-semibold text-navy mb-6">Key Skills</h2>
        <div className="flex flex-wrap gap-3">
          {skills.map((skill) => (
            <span
              key={skill}
              className="px-4 py-2 bg-white border border-gray-200 rounded-full text-sm text-charcoal font-medium shadow-sm"
            >
              {skill}
            </span>
          ))}
        </div>
      </section>

      {/* Education timeline */}
      <section>
        <h2 className="text-2xl font-semibold text-navy mb-6">Education</h2>
        <div className="relative border-l-2 border-accent/30 pl-8 space-y-8">
          {education.map((ed, i) => (
            <div key={i} className="relative">
              <span className="absolute -left-[2.35rem] top-1 w-3 h-3 rounded-full bg-accent border-2 border-offwhite" />
              <p className="text-xs font-semibold text-accent uppercase tracking-widest mb-1">
                {ed.period}
              </p>
              <h3 className="font-semibold text-navy">{ed.degree}</h3>
              <p className="text-charcoal text-sm">
                {ed.institution} — {ed.location}
              </p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
