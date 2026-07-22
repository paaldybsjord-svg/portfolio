import Link from 'next/link';

export default function Footer() {
  return (
    <footer className="border-t border-slate-200 bg-offwhite py-8 mt-16">
      <div className="max-w-5xl mx-auto px-6 flex flex-col md:flex-row items-center justify-between gap-4 text-sm text-muted">
        <span>© {new Date().getFullYear()} Paal Dybsjord</span>
        <div className="flex items-center gap-6">
          <Link
            href="https://linkedin.com/in/paaldybsjord"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-accent transition-colors"
          >
            LinkedIn
          </Link>
          <Link href="/cv" className="hover:text-accent transition-colors">
            CV
          </Link>
          <Link href="/projects" className="hover:text-accent transition-colors">
            Projects
          </Link>
        </div>
      </div>
    </footer>
  );
}
