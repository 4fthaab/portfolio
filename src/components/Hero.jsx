import { useEffect, useState } from 'react';
import { MapPin, Mail, Phone, ArrowDown } from 'lucide-react';
import { LinkedinIcon, GithubIcon } from './BrandIcons';
import { profile, about, roles } from '../data';

function useTypewriter(words, { typeSpeed = 70, deleteSpeed = 40, pause = 1500 } = {}) {
  const [text, setText] = useState('');
  const [wordIndex, setWordIndex] = useState(0);
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    const current = words[wordIndex % words.length];
    let timeout;

    if (!deleting && text === current) {
      timeout = setTimeout(() => setDeleting(true), pause);
    } else if (deleting && text === '') {
      setDeleting(false);
      setWordIndex((i) => i + 1);
    } else {
      timeout = setTimeout(
        () => {
          setText((t) =>
            deleting ? current.slice(0, t.length - 1) : current.slice(0, t.length + 1)
          );
        },
        deleting ? deleteSpeed : typeSpeed
      );
    }
    return () => clearTimeout(timeout);
  }, [text, deleting, wordIndex, words, typeSpeed, deleteSpeed, pause]);

  return text;
}

export default function Hero() {
  const typed = useTypewriter(roles);

  return (
    <section id="about" className="min-h-screen flex items-center pt-24 pb-16 relative overflow-hidden">
      {/* subtle background grid, blueprint-style */}
      <div
        className="absolute inset-0 -z-10 opacity-[0.05] dark:opacity-[0.08]"
        style={{
          backgroundImage:
            'linear-gradient(var(--color-ink) 1px, transparent 1px), linear-gradient(90deg, var(--color-ink) 1px, transparent 1px)',
          backgroundSize: '48px 48px',
        }}
      />

      <div className="max-w-6xl mx-auto px-6 grid md:grid-cols-5 gap-12 items-center w-full">
        <div className="md:col-span-3 order-2 md:order-1">
          <p className="font-mono text-xs text-indigo mb-4 tracking-wide">//about.jsx</p>
          <h1 id="hero-name" className="font-display text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight leading-[1.05] mb-4">
            {profile.name}
          </h1>
          <h2 className="text-xl sm:text-2xl text-slate mb-8 h-8 font-medium">
            <span>{typed}</span>
            <span className="inline-block w-[2px] h-6 bg-indigo ml-1 align-middle animate-pulse" />
          </h2>

          <div className="space-y-4 text-[15px] leading-relaxed text-slate max-w-xl mb-8">
            {about.paragraphs.map((p, i) => (
              <p key={i}>{p}</p>
            ))}
          </div>

          <div className="flex flex-wrap gap-3">
            <a href={profile.locationLink} target="_blank" rel="noopener noreferrer" className="chip-link">
              <MapPin size={15} /> {profile.location}
            </a>
            <a href={`mailto:${profile.email}`} target="_blank" rel="noopener noreferrer" className="chip-link">
              <Mail size={15} /> {profile.email}
            </a>
            <a
              href={profile.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="chip-link"
            >
              <LinkedinIcon size={16} /> LinkedIn
            </a>
            <a
              href={profile.github}
              target="_blank"
              rel="noopener noreferrer"
              className="chip-link"
            >
              <GithubIcon size={16} /> GitHub
            </a>
          </div>
        </div>

        <div className="md:col-span-2 order-1 md:order-2 flex justify-center">
          <div className="relative">
            <div className="w-56 h-56 sm:w-72 sm:h-72 rounded-2xl overflow-hidden border border-line shadow-[0_20px_60px_-15px_rgba(35,44,102,0.25)]">
              <img src={profile.photo} alt={profile.name} className="w-full h-full object-cover" />
            </div>
          </div>
        </div>
      </div>

      <a
        href="#skills"
        className="hidden md:flex absolute bottom-8 left-1/2 -translate-x-1/2 flex-col items-center gap-1 text-slate hover:text-indigo transition-colors"
      >
        <span className="font-mono text-[11px]">scroll</span>
        <ArrowDown size={16} />
      </a>
    </section>
  );
}
