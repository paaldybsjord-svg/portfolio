'use client';

import Link from 'next/link';
import Image from 'next/image';
import { usePathname } from 'next/navigation';
import { useState } from 'react';

const links = [
  { href: '/', label: 'Home' },
  { href: '/about', label: 'About' },
  { href: '/cv', label: 'CV' },
  { href: '/personal', label: 'Personal' },
  { href: '/projects', label: 'Projects' },
  { href: '/videos', label: 'Videos', private: true },
];

export default function Navbar() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 bg-ink/95 backdrop-blur border-b border-slate-800">
      <nav className="max-w-5xl mx-auto px-6 py-4 flex items-center justify-between">
        <Link
          href="/"
          className="flex items-center gap-2.5 text-white font-semibold text-lg tracking-tight hover:text-accent-light transition-colors"
        >
          <span className="flex items-center justify-center w-9 h-9 rounded-full bg-white shadow-sm flex-shrink-0 overflow-hidden">
            <Image
              src="/images/monogram.png"
              alt=""
              width={36}
              height={36}
              className="w-full h-full object-contain scale-150"
            />
          </span>
          Paal Dybsjord
        </Link>

        {/* Desktop nav */}
        <ul className="hidden md:flex items-center gap-8">
          {links.map(({ href, label, private: priv }) => {
            const active = pathname === href;
            const className = `flex items-center gap-1 text-sm font-medium transition-colors ${
              active ? 'text-accent-light' : 'text-slate-300 hover:text-accent-light'
            }`;
            return (
              <li key={href}>
                {priv ? (
                  // Plain <a> forces a full page request instead of Next.js client-side
                  // navigation, so Cloudflare Access always gets a chance to intercept it.
                  <a href={href} className={className}>
                    {label}
                    <span className="text-slate-500 text-xs" title="Password protected">
                      🔒
                    </span>
                  </a>
                ) : (
                  <Link href={href} className={className}>
                    {label}
                  </Link>
                )}
              </li>
            );
          })}
        </ul>

        {/* Mobile hamburger */}
        <button
          className="md:hidden p-2 rounded text-slate-300 hover:text-accent-light transition-colors"
          aria-label="Toggle menu"
          onClick={() => setOpen(!open)}
        >
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            {open ? (
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            ) : (
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
            )}
          </svg>
        </button>
      </nav>

      {/* Mobile menu */}
      {open && (
        <div className="md:hidden border-t border-slate-800 bg-ink px-6 py-4">
          <ul className="flex flex-col gap-4">
            {links.map(({ href, label, private: priv }) => {
              const active = pathname === href;
              const className = `flex items-center gap-1 text-sm font-medium transition-colors ${
                active ? 'text-accent-light' : 'text-slate-300 hover:text-accent-light'
              }`;
              return (
                <li key={href}>
                  {priv ? (
                    <a href={href} className={className}>
                      {label}
                      <span className="text-slate-500 text-xs">🔒</span>
                    </a>
                  ) : (
                    <Link href={href} onClick={() => setOpen(false)} className={className}>
                      {label}
                    </Link>
                  )}
                </li>
              );
            })}
          </ul>
        </div>
      )}
    </header>
  );
}
