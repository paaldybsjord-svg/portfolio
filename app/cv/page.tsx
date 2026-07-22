import Link from 'next/link';

export const metadata = {
  title: 'CV — Paal Dybsjord',
};

interface Job {
  title: string;
  company: string;
  period: string;
  description?: string;
  bullets: string[];
}

const experience: Job[] = [
  {
    title: 'Automation Solutions Developer',
    company: 'UBS AG, Zurich — Asset Management',
    period: 'Sept 2021 – Present',
    description:
      'Responsible for the design and execution of strategic automation and digitalization initiatives across Asset Management. Acts as a technical and operational resource across more than 13 different service teams, local and offshore (Poland, UK, US).',
    bullets: [
      'Leads transformation initiatives that convert manual processes into automated, exception-based workflows with direct ownership from concept to production deployment.',
      'Has resulted in a total of over 3,000 hrs/yr in saved capacity, as well as scalability and strengthened quality control processes.',
      'Participates as a technical subject matter expert in the UBS/Credit Suisse Asset Servicing integration.',
      'Coordinates cross-functional implementations, including complex cultural and geographic coordination.',
      'Builds team capability and long-term maintainability through training programs, documentation, and structured knowledge transfer.',
      'Designed and implemented dashboards and decision-making processes with Power BI to communicate complex operative data to senior management.',
    ],
  },
  {
    title: 'Trade Processing Specialist',
    company: 'UBS AG, Zurich — Asset Management Operations',
    period: 'Apr 2020 – Sept 2020',
    description:
      'Responsible for trade processing and operational support across investment funds, ensuring timely and accurate settlement, exception management, and collaboration with internal stakeholders and external counterparties in a highly regulated environment. Acted as subject matter expert (SME) for the team.',
    bullets: [
      'Optimized matching and settlement processes, reducing operational risk and manual effort.',
      'Designed and implemented an issue management system that streamlined coordination, prioritization, and communication.',
      'Automated reporting to senior management, providing real-time visibility across the operations team — the solution was adopted by leadership.',
    ],
  },
  {
    title: 'Tax, Custody and Transaction Charge / Portfolio Accounting',
    company: 'UBS AG, Zurich — Asset Management Operations',
    period: 'Jan 2018 – Apr 2020',
    description:
      'Managed tax, custody, and transaction charge processes across investment funds, ensuring accurate fee calculations, oversight of custodian activities, and compliance with internal controls and regulatory requirements.',
    bullets: [
      'Supported system migration through process analysis, quality assurance, data controls, and team training.',
      'Acted as liaison between onshore and offshore teams in improvement and follow-up activities.',
    ],
  },
  {
    title: 'PMO Support Analyst',
    company: 'Experis AG (UBS AM IT Project Office), Zurich',
    period: 'Jun 2017 – Dec 2017',
    description:
      'Supported the delivery of strategic transformation initiatives by coordinating project governance, planning, reporting, risk management, and stakeholder engagement. Worked closely with business and technology teams to maintain alignment, improve transparency, and support successful delivery across multiple workstreams.',
    bullets: [
      'A3 Project (AM Global): Scoped, tracked, and planned the approach to changing the desktop environment across Asset Management, including successful migration in the US and APAC, and creating the business case and strategy for 2018.',
      'Security Change Project (AM Swiss): Main responsible for analysis of the project, resulting in a successful switch of approx. 400 users from 1FA to 2FA-enforced security, with minor risk and downtime for end users.',
      'Other projects: Backup Affirmation (meeting leader for Solution Managers on server backups) and BlackBerry Works (upgrading mobile device apps for Asset Management users).',
    ],
  },
  {
    title: 'Business Analyst Consultant',
    company: 'FDM Group (Consultant to UBS), London / Zurich',
    period: 'Jun 2015 – May 2017',
    description:
      "Completed FDM's Business Analysis Academy, gaining practical training in business analysis, Agile delivery, requirements engineering, process modelling, testing, and stakeholder management.",
    bullets: [
      'Completed the academy with the BCS certificate as the final exam.',
      'Started as consultant for client UBS in Switzerland to support business change and technology initiatives.',
      'Gained sound knowledge of asset management front-to-back processes and functions.',
      'Contributed to multiple transformation initiatives in UBS Asset Management operations.',
    ],
  },
];

const education = [
  {
    degree: 'MSc International Business (Grade: 2:1)',
    institution: 'Aston Business School, Birmingham, United Kingdom',
    period: '2013 – 2014',
    dissertation: {
      title: 'Apple vs. Samsung in the Smartphone Market',
      distinction: true,
      file: '/dissertation.pdf', // TODO: replace with the real filename once added to /public
    },
  },
  {
    degree: 'BSc Business Administration (Grade: B)',
    institution: 'BI Norwegian Business School, Oslo, Norway',
    period: '2009 – 2013',
  },
  {
    degree: 'Exchange Semester',
    institution: 'Universidade Católica Portuguesa, Lisbon',
    period: '2012',
  },
];

const certifications = [
  {
    name: 'BCS Foundation Certificate in Business Analysis',
    file: '/BCS - BA Certificate.pdf',
  },
];

const skills = {
  'Data & Analytics': ['Alteryx', 'Power BI', 'Excel / VBA', 'Python', 'SQL'],
  'Operations': ['Asset Management Operations', 'Data Quality & Control', 'Corporate Actions', 'Portfolio Reconciliation'],
  'Methodology': ['LEAN', 'Agile / Scrum', 'Design Thinking', 'Change Management'],
  'Languages': ['Norwegian (native)', 'English (fluent)', 'German (intermediate)'],
};

export default function CV() {
  return (
    <div className="max-w-4xl mx-auto px-6 py-20">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-6 mb-12 pb-8 border-b border-slate-200">
        <div>
          <h1 className="text-4xl font-bold text-navy">Paal Dybsjord</h1>
          <p className="text-charcoal mt-1">
            Asset Management | Data Quality and Control | Improvement and Automation
          </p>
          <p className="text-muted text-sm mt-1">Zurich, Switzerland (relocating to Norway) · paal.dybsjord@gmail.com</p>
        </div>
        <div className="flex flex-wrap gap-3">
          <a
            href="/cv.pdf"
            download
            className="inline-flex items-center gap-2 px-4 py-2 bg-navy text-white text-sm font-medium rounded hover:bg-accent transition-colors"
          >
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
            </svg>
            Download PDF
            {/* TODO: replace /public/cv.pdf with your actual CV file */}
          </a>
          <Link
            href="https://linkedin.com/in/paaldybsjord"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-4 py-2 border border-slate-300 text-charcoal text-sm font-medium rounded hover:border-accent hover:text-accent transition-colors"
          >
            <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
              <path d="M19 3A2 2 0 0121 5v14a2 2 0 01-2 2H5a2 2 0 01-2-2V5a2 2 0 012-2h14m-.5 15.5v-5.3a3.26 3.26 0 00-3.26-3.26c-.85 0-1.84.52-2.32 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 011.4 1.4v4.93h2.79M6.88 8.56a1.68 1.68 0 001.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 00-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z" />
            </svg>
            LinkedIn
          </Link>
        </div>
      </div>

      {/* Work Experience */}
      <section className="mb-12">
        <h2 className="text-xl font-semibold text-navy mb-6 uppercase tracking-wide text-sm">
          Work Experience
        </h2>
        <div className="space-y-8">
          {experience.map((job, i) => (
            <div key={i}>
              <div className="flex flex-col md:flex-row md:items-baseline md:justify-between gap-1 mb-2">
                <h3 className="font-semibold text-navy">{job.title}</h3>
                <span className="text-sm text-muted flex-shrink-0">{job.period}</span>
              </div>
              <p className="text-accent text-sm font-medium mb-2">{job.company}</p>
              {job.description && (
                <p className="text-charcoal text-sm leading-relaxed mb-3">{job.description}</p>
              )}
              {job.description && (
                <p className="text-navy text-sm font-semibold mb-1">Key responsibilities and achievements:</p>
              )}
              <ul className="list-disc list-inside space-y-1">
                {job.bullets.map((b, j) => (
                  <li key={j} className="text-charcoal text-sm leading-relaxed">{b}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>

      {/* Education */}
      <section className="mb-12 pt-8 border-t border-slate-100">
        <h2 className="text-xl font-semibold text-navy mb-6 uppercase tracking-wide text-sm">
          Education
        </h2>
        <div className="space-y-4">
          {education.map((ed, i) => (
            <div key={i} className="flex flex-col md:flex-row md:items-baseline md:justify-between gap-1">
              <div>
                <h3 className="font-semibold text-navy text-sm">{ed.degree}</h3>
                <p className="text-charcoal text-sm">{ed.institution}</p>
                {ed.dissertation && (
                  <p className="text-charcoal text-sm mt-1">
                    Dissertation: &quot;{ed.dissertation.title}&quot;
                    {ed.dissertation.distinction && ' — Distinction'}
                    {ed.dissertation.file && (
                      <>
                        {' '}
                        <a
                          href={ed.dissertation.file}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-accent font-medium hover:underline"
                        >
                          View paper →
                        </a>
                      </>
                    )}
                  </p>
                )}
              </div>
              <span className="text-sm text-muted flex-shrink-0">{ed.period}</span>
            </div>
          ))}
        </div>
      </section>

      {/* Skills */}
      <section className="mb-12 pt-8 border-t border-slate-100">
        <h2 className="text-xl font-semibold text-navy mb-6 uppercase tracking-wide text-sm">
          Skills
        </h2>
        <div className="grid md:grid-cols-2 gap-6">
          {Object.entries(skills).map(([category, items]) => (
            <div key={category}>
              <p className="text-xs font-semibold text-muted uppercase tracking-widest mb-2">{category}</p>
              <p className="text-sm text-charcoal">{items.join(' · ')}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Certifications */}
      <section className="pt-8 border-t border-slate-100">
        <h2 className="text-xl font-semibold text-navy mb-6 uppercase tracking-wide text-sm">
          Certifications
        </h2>
        <ul className="space-y-2">
          {certifications.map((cert, i) => (
            <li key={i} className="flex flex-wrap items-center justify-between gap-x-4 gap-y-1 text-sm text-charcoal">
              <span>{cert.name}</span>
              {cert.file && (
                <a
                  href={cert.file}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-accent font-medium hover:underline flex-shrink-0"
                >
                  View certificate →
                </a>
              )}
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}
