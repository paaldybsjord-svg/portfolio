import Image from 'next/image';

export const metadata = {
  title: 'About — Paal Dybsjord',
};

const skills = [
  'Alteryx',
  'Power BI',
  'Excel / VBA',
  'Python',
  'SQL',
  'Data Quality & Control',
  'Process Automation',
  'LEAN',
  'Agile / Scrum',
  'Change Management',
];

const education = [
  {
    degree: 'MSc International Business',
    institution: 'Aston Business School',
    location: 'Birmingham, UK',
    period: '2013 – 2014',
  },
  {
    degree: 'Exchange Semester',
    institution: 'Universidade Católica Portuguesa',
    location: 'Lisbon, Portugal',
    period: '2012',
  },
  {
    degree: 'BSc Business Administration',
    institution: 'BI Norwegian Business School',
    location: 'Oslo, Norway',
    period: '2009 – 2013',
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
          <div className="relative w-56 h-56 md:w-full md:h-72 rounded-xl overflow-hidden bg-slate-200 shadow">
            <Image
              src="/images/about-photo.jpg"
              alt="Paal Dybsjord"
              fill
              className="object-cover object-[50%_20%]"
            />
          </div>
        </div>

        {/* Bio text */}
        <div className="md:col-span-2 space-y-4 text-charcoal leading-relaxed">
          <p>
            I am a business and technology professional with more than 10 years of experience
            in regulated financial environments, primarily within UBS Asset Management.
            Throughout my career, I have worked at the intersection of business, technology,
            and operations, delivering data-driven analysis, process improvements, and large
            transformation initiatives where quality, precision, and clear decision-making are
            essential. Currently based in Zurich, Switzerland with my wife and our family, and
            we are preparing for our next chapter as we relocate to Norway.
          </p>
          <p>
            My experience spans data quality, automation, project delivery, and operational
            governance. Throughout my career, I have focused on simplifying complex processes,
            improving data quality, and delivering practical solutions that reduce manual
            effort and create lasting improvements. Experience across settlement, portfolio
            control, fund operations, and global service teams has given me a broad
            understanding of how business, technology, and operations come together to deliver
            successful change.
          </p>
          <p>
            Outside work, you&apos;ll most often find me spending time with my wife and our
            family, exploring the mountains through hiking and skiing, or staying active
            through endurance sports. I also enjoy creative side projects, particularly video
            production and software development, as a way to keep learning and challenge
            myself in different ways.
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
              className="px-4 py-2 bg-white border border-slate-200 rounded-full text-sm text-charcoal font-medium shadow-sm"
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
