import { useRef, useState, useEffect } from 'react';
import { ArrowUpRight, ChevronLeft, ChevronRight } from 'lucide-react';
import { projects } from '../data';

export default function Projects() {
  const trackRef = useRef(null);
  const [atStart, setAtStart] = useState(true);
  const [atEnd, setAtEnd] = useState(false);

  const updateEdges = () => {
    const el = trackRef.current;
    if (!el) return;
    setAtStart(el.scrollLeft <= 8);
    setAtEnd(el.scrollLeft + el.clientWidth >= el.scrollWidth - 8);
  };

  useEffect(() => {
    updateEdges();
    const el = trackRef.current;
    if (!el) return;
    el.addEventListener('scroll', updateEdges, { passive: true });
    window.addEventListener('resize', updateEdges);
    return () => {
      el.removeEventListener('scroll', updateEdges);
      window.removeEventListener('resize', updateEdges);
    };
  }, []);

  const scrollByCard = (dir) => {
    const el = trackRef.current;
    if (!el) return;
    const card = el.querySelector('[data-card]');
    const amount = card ? card.getBoundingClientRect().width + 24 : el.clientWidth * 0.8;
    el.scrollBy({ left: dir * amount, behavior: 'smooth' });
  };

  return (
    <section id="projects" className="py-14 border-y border-line bg-paper-alt">
      <div className="max-w-6xl mx-auto px-6">
        <div className="flex items-end justify-between gap-4 mb-2">
          <div>
            <p className="section-eyebrow">//projects.exe</p>
            <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight mb-0">
              Things I've built
            </h2>
          </div>

          <div className="hidden sm:flex gap-2 mb-2">
            <button
              onClick={() => scrollByCard(-1)}
              disabled={atStart}
              aria-label="Scroll projects left"
              className="w-9 h-9 rounded-full border border-line bg-paper flex items-center justify-center text-slate hover:text-indigo hover:border-indigo/40 disabled:opacity-30 disabled:pointer-events-none transition-colors"
            >
              <ChevronLeft size={18} />
            </button>
            <button
              onClick={() => scrollByCard(1)}
              disabled={atEnd}
              aria-label="Scroll projects right"
              className="w-9 h-9 rounded-full border border-line bg-paper flex items-center justify-center text-slate hover:text-indigo hover:border-indigo/40 disabled:opacity-30 disabled:pointer-events-none transition-colors"
            >
              <ChevronRight size={18} />
            </button>
          </div>
        </div>
      </div>

      <div className="relative mt-10 ml-5">
        {/* edge fades hint that there's more to scroll */}
        <div
          ref={trackRef}
          className="flex gap-6 overflow-x-auto scrollbar-hide snap-x snap-mandatory px-6 sm:px-[max(1.5rem,calc((100vw-72rem)/2+1.5rem))] pb-2"
        >
          {projects.map((project, i) => (
            <a
              key={i}
              data-card
              href={project.link}
              target="_blank"
              rel="noopener noreferrer"
              className="group snap-start shrink-0 w-[82%] sm:w-[60%] md:w-[38%] lg:w-[31%] bg-paper border border-line rounded-2xl overflow-hidden hover:border-indigo/40 hover:shadow-xl hover:shadow-indigo/5 transition-all flex flex-col"
            >
              <div className="aspect-video overflow-hidden bg-white border-b border-line">
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
              </div>
              <div className="p-6 flex flex-col flex-1">
                <div className="flex items-start justify-between gap-3 mb-2">
                  <h3 className="font-display font-semibold text-lg leading-tight">
                    {project.title}
                  </h3>
                  <ArrowUpRight
                    size={18}
                    className="text-slate group-hover:text-indigo shrink-0 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all"
                  />
                </div>
                <p className="text-sm text-slate leading-relaxed mb-4 flex-1">
                  {project.description}
                </p>
                <div className="flex flex-wrap gap-2">
                  {project.tags.map((tag) => (
                    <span
                      key={tag}
                      className="font-mono text-[11px] text-indigo bg-chip px-2 py-1 rounded"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}