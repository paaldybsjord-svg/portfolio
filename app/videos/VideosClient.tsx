'use client';

import { useState, useEffect, FormEvent } from 'react';
import videos from '@/data/videos';

const SESSION_KEY = 'video_auth';
const PASSWORD = process.env.NEXT_PUBLIC_VIDEO_PASSWORD ?? 'changeme';

function formatDate(iso: string) {
  return new Date(iso).toLocaleDateString('en-GB', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  });
}

export default function VideosClient() {
  const [unlocked, setUnlocked] = useState(false);
  const [input, setInput] = useState('');
  const [error, setError] = useState('');
  const [checking, setChecking] = useState(true);

  useEffect(() => {
    if (sessionStorage.getItem(SESSION_KEY) === '1') {
      setUnlocked(true);
    }
    setChecking(false);
  }, []);

  function handleSubmit(e: FormEvent) {
    e.preventDefault();
    if (input === PASSWORD) {
      sessionStorage.setItem(SESSION_KEY, '1');
      setUnlocked(true);
      setError('');
    } else {
      setError('Incorrect password. Please try again.');
    }
  }

  if (checking) return null;

  if (!unlocked) {
    return (
      <div className="min-h-[70vh] flex items-center justify-center px-6">
        <div className="w-full max-w-sm">
          <div className="text-center mb-8">
            <span className="text-5xl mb-4 block">🔒</span>
            <h1 className="text-2xl font-bold text-navy">Private Archive</h1>
            <p className="text-muted text-sm mt-2">Enter the password to view this section.</p>
          </div>
          <form onSubmit={handleSubmit} className="space-y-4">
            <input
              type="password"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Password"
              autoFocus
              className="w-full px-4 py-3 border border-gray-300 rounded-lg text-navy placeholder-muted focus:outline-none focus:ring-2 focus:ring-accent focus:border-transparent bg-white"
            />
            {error && <p className="text-red-500 text-sm">{error}</p>}
            <button
              type="submit"
              className="w-full py-3 bg-navy text-white font-medium rounded-lg hover:bg-accent transition-colors"
            >
              Enter
            </button>
          </form>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-5xl mx-auto px-6 py-20">
      <div className="mb-12">
        <h1 className="text-4xl font-bold text-navy mb-3">Video Archive</h1>
        <p className="text-muted">Private collection — accessible by invitation only.</p>
      </div>
      <div className="grid md:grid-cols-2 gap-8">
        {videos.map((video) => (
          <article key={video.id} className="space-y-3">
            <div className="aspect-video rounded-xl overflow-hidden bg-gray-200 shadow">
              <iframe
                src={`https://www.youtube.com/embed/${video.youtubeId}`}
                title={video.title}
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
                className="w-full h-full"
              />
            </div>
            <div>
              <h2 className="font-semibold text-navy">{video.title}</h2>
              <p className="text-xs text-muted mt-0.5">{formatDate(video.date)}</p>
              <p className="text-sm text-charcoal mt-1 leading-relaxed">{video.description}</p>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
