import personalPhotos from '@/data/personal';
import CategorySlideshow from './CategorySlideshow';

export const metadata = {
  title: 'Personal — Paal Dybsjord',
};

export default function Personal() {
  return (
    <div className="max-w-5xl mx-auto px-6 py-20">
      <div className="mb-12 max-w-2xl">
        <h1 className="text-4xl font-bold text-navy mb-3">Outside of Office</h1>
        <p className="text-muted leading-relaxed">
          There&apos;s more to life than work... Here&apos;s a bit more about me as a person —
          a few glimpses of life beyond the office and the wonderful experiences I&apos;ve
          been privileged to enjoy while living in beautiful Switzerland: exploring the
          mountains through hiking and skiing, meeting my wife, starting a family, and
          creating countless memories that don&apos;t belong on a CV but have shaped who I am.
        </p>
      </div>

      {Array.from(new Set(personalPhotos.map((p) => p.category))).map((category) => (
        <section key={category} className="mb-14">
          <h2 className="text-xl font-semibold text-navy mb-6 uppercase tracking-wide text-sm">
            {category}
          </h2>
          <CategorySlideshow photos={personalPhotos.filter((photo) => photo.category === category)} />
        </section>
      ))}
    </div>
  );
}
