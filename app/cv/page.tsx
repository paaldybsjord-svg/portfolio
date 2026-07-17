import Link from 'next/link';

export const metadata = {
  title: 'CV — Paal Dybsjord',
};

const experience = [
  {
    title: 'Automation Solutions Developer',
    company: 'UBS AG, Zurich — Asset Management',
    period: 'Sept 2021 – Present',
    bullets: [
      'Lead transformation initiatives converting manual operational processes into automated, exception-based workflows, with end-to-end ownership from concept through production deployment.',
      'Serve as technical and operational lead across 13+ service teams, including settlement, portfolio control, fund operations, and offshore operations (Poland, US, UK).',
      'Contribute as technical subject matter expert in the UBS/Credit Suisse Asset Servicing integration.',
      'Build team capability and long-term maintainability through training programs, documentation, and structured knowledge transfer.',
    ],
  },
  {
    title: 'Trade Processing Specialist',
    company: 'UBS AG, Zurich — Asset Management Operations',
    period: 'Apr 2020 – Sept 2020',
    bullets: [
      'Optimized matching and settlement processes, reducing operational risk and manual effort.',
      'Designed and implemented an issue management system that streamlined coordination, prioritization, and communication.',
      'Automated reporting to senior management, providing real-time visibility across the operations team — the solution was adopted by leadership.',
    ],
  },
  {
    title: 'Analyst — Tax, Custody and Transaction Charge',
    company: 'UBS AG, Zurich — Asset Management Operations',
    period: 'Jan 2018 – Apr 2020',
    bullets: [
      'Worked with fund-related operations across tax, custody, and transaction costs in a time-critical, control-intensive environment.',
      'Supported system migration through process analysis, quality assurance, data controls, and team training.',
      'Acted as liaison between onshore and offshore teams in improvement and follow-up activities.',
    ],
  },
  {
    title: 'PMO Support Analyst',
    company: 'Experis AG (UBS AM IT Project Office), Zurich',
    period: 'Jun 2017 – Dec 2017',
    bullets: [
      'Supported reporting, risk follow-up, and coordination across global UBS IT programs.',
      'Contributed to the A3 Global Desktop Migration and 2FA rollout projects.',
    ],
  },
  {
    title: 'Business Analyst Consultant',
    company: 'FDM Group (Consultant to UBS), London / Zurich',
    period: 'Jun 2015 – May 2017',
    bullets: [
      'Completed a consulting academy focused on business analysis, stakeholder management, and IT transformation.',
      'Contributed to multiple transformation initiatives in UBS Asset Management operations.',
    ],
  },
];

const certifications = [
  'BCS Foundation Certificate in Business Analysis — FDM Consulting Academy',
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
      <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-6 mb-12 pb-8 border-b border-gray-200">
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
            className="inline-flex items-center gap-2 px-4 py-2 border border-gray-300 text-charcoal text-sm font-medium rounded hover:border-accent hover:text-accent transition-colors"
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
      <section className="mb-12 pt-8 border-t border-gray-100">
        <h2 className="text-xl font-semibold text-navy mb-6 uppercase tracking-wide text-sm">
          Education
        </h2>
        <div className="space-y-4">
          {[
            { degree: 'MSc International Business (Grade: 2:1)', institution: 'Aston Business School, Birmingham, United Kingdom', period: '2013 – 2014' },
            { degree: 'BSc Business Administration (Grade: B)', institution: 'BI Norwegian Business School, Oslo, Norway', period: '2009 – 2013' },
            { degree: 'Exchange Semester', institution: 'Universidade Católica Portuguesa, Lisbon', period: '2012' },
          ].map((ed, i) => (
            <div key={i} className="flex flex-col md:flex-row md:items-baseline md:justify-between gap-1">
              <div>
                <h3 className="font-semibold text-navy text-sm">{ed.degree}</h3>
                <p className="text-charcoal text-sm">{ed.institution}</p>
              </div>
              <span className="text-sm text-muted flex-shrink-0">{ed.period}</span>
            </div>
          ))}
        </div>
      </section>

      {/* Skills */}
      <section className="mb-12 pt-8 border-t border-gray-100">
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
      <section className="pt-8 border-t border-gray-100">
        <h2 className="text-xl font-semibold text-navy mb-6 uppercase tracking-wide text-sm">
          Certifications
        </h2>
        <ul className="space-y-2">
          {certifications.map((cert, i) => (
            <li key={i} className="text-sm text-charcoal">{cert}</li>
          ))}
        </ul>
      </section>
    </div>
  );
}
