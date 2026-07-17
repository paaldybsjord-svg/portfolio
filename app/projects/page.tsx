import projects from '@/data/projects';

export const metadata = {
  title: 'Projects — Paal Dybsjord',
};

export default function Projects() {
  return (
    <div className="max-w-5xl mx-auto px-6 py-20">
      <div className="mb-12">
        <h1 className="text-4xl font-bold text-navy mb-3">Projects</h1>
        <p className="text-muted max-w-xl">
          A selection of personal and professional projects spanning finance automation,
          software development, and creative work.
        </p>
      </div>

      <div className="grid md:grid-cols-3 gap-6">
        {projects.map((project, i) => (
          <article
            key={i}
            className="bg-white border border-gray-200 rounded-xl overflow-hidden hover:shadow-md hover:border-accent/40 transition-all flex flex-col"
          >
            {/* Screenshot placeholder */}
            <div className="w-full h-40 bg-gray-100 flex flex-col items-center justify-center text-muted text-xs gap-1">
              {/* TODO: add project.image and replace with <Image src={project.image} alt={project.title} fill className="object-cover" /> */}
              <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
              </svg>
              <span>TODO: add screenshot</span>
            </div>

            <div className="p-5 flex flex-col flex-1">
              <h2 className="font-semibold text-navy mb-2">{project.title}</h2>
              <p className="text-sm text-charcoal leading-relaxed mb-4 flex-1">
                {project.description}
              </p>
              <div className="flex flex-wrap gap-2 mb-4">
                {project.tags.map((tag) => (
                  <span
                    key={tag}
                    className="px-2 py-0.5 bg-offwhite border border-gray-200 rounded text-xs text-charcoal"
                  >
                    {tag}
                  </span>
                ))}
              </div>
              {project.link ? (
                <a
                  href={project.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-sm text-accent font-medium hover:underline"
                >
                  View project →
                </a>
              ) : (
                <span className="text-sm text-muted">Link coming soon</span>
              )}
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
