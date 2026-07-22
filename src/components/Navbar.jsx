import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Menu, X, User, Wrench, Briefcase, FolderGit2, Trophy, Mail } from 'lucide-react';
import { nav, profile } from '../data';
import { useTheme } from '../useTheme';
import SunMoonKnob from './SunMoonKnob';

const NAV_ICONS = {
  about: User,
  skills: Wrench,
  experience: Briefcase,
  projects: FolderGit2,
  leadership: Trophy,
  contact: Mail,
};

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState('about');
  const [scrolled, setScrolled] = useState(false);
  const [showLogo, setShowLogo] = useState(false);
  const { dark, toggleDark } = useTheme();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Only reveal the navbar logo/name once the hero heading has scrolled out of view,
  // so we never show "Afthab Rahman" twice on screen at once.
  useEffect(() => {
    const target = document.getElementById('hero-name');
    if (!target) return;
    const observer = new IntersectionObserver(
      ([entry]) => setShowLogo(!entry.isIntersecting),
      { rootMargin: '-72px 0px 0px 0px', threshold: 0 }
    );
    observer.observe(target);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const sections = nav.map((n) => document.getElementById(n.id)).filter(Boolean);
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActive(entry.target.id);
        });
      },
      { rootMargin: '-40% 0px -50% 0px', threshold: 0 }
    );
    sections.forEach((s) => observer.observe(s));
    return () => observer.disconnect();
  }, []);

  // Lock body scroll while the mobile menu is open
  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [open]);

  return (
    <>
      <header
        className={`fixed top-0 inset-x-0 z-50 transition-colors duration-300 ${
          scrolled || open ? 'bg-paper/90 backdrop-blur-md border-b border-line' : 'bg-transparent'
        }`}
      >
        <div className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between">
          <a
            href="#about"
            className={`flex items-center gap-2.5 transition-all duration-300 ${
              showLogo ? 'opacity-100 translate-y-0' : 'opacity-0 -translate-y-2 pointer-events-none'
            }`}
          >
            <img
              src={profile.photo}
              alt={profile.name}
              className="w-8 h-8 rounded-full object-cover border border-line"
            />
            <span className="font-display font-semibold text-ink tracking-tight">
              {profile.name}
            </span>
          </a>

          <nav className="hidden md:flex items-center gap-1 font-mono text-[13px]">
            {nav.map((item) => (
              <a
                key={item.id}
                href={`#${item.id}`}
                className={`relative px-3 py-2 rounded-md transition-colors ${
                  active === item.id ? 'text-indigo' : 'text-slate hover:text-ink'
                }`}
              >
                <span className="text-slate/50 mr-0.5">/</span>
                {item.label.toLowerCase()}
                {active === item.id && (
                  <span className="absolute left-3 right-3 -bottom-px h-px bg-indigo" />
                )}
              </a>
            ))}
          </nav>

          <div className="md:hidden flex items-center gap-2">
            <button
              onClick={toggleDark}
              aria-label={dark ? 'Switch to light mode' : 'Switch to dark mode'}
            >
              <SunMoonKnob dark={dark} size={34} iconSize={15} />
            </button>

            <button
              className="relative w-9 h-9 flex items-center justify-center text-ink"
              onClick={() => setOpen((v) => !v)}
              aria-label="Toggle menu"
              aria-expanded={open}
            >
              <AnimatePresence mode="wait" initial={false}>
                {open ? (
                  <motion.span
                    key="close"
                    initial={{ opacity: 0, rotate: -90 }}
                    animate={{ opacity: 1, rotate: 0 }}
                    exit={{ opacity: 0, rotate: 90 }}
                    transition={{ duration: 0.18 }}
                    className="absolute"
                  >
                    <X size={22} />
                  </motion.span>
                ) : (
                  <motion.span
                    key="menu"
                    initial={{ opacity: 0, rotate: 90 }}
                    animate={{ opacity: 1, rotate: 0 }}
                    exit={{ opacity: 0, rotate: -90 }}
                    transition={{ duration: 0.18 }}
                    className="absolute"
                  >
                    <Menu size={22} />
                  </motion.span>
                )}
              </AnimatePresence>
            </button>
          </div>
        </div>
      </header>

      <AnimatePresence>
        {open && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.25 }}
              onClick={() => setOpen(false)}
              className="md:hidden fixed inset-0 z-40 bg-ink/40 backdrop-blur-sm"
            />

            <motion.div
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', stiffness: 320, damping: 34 }}
              className="md:hidden fixed top-16 right-0 bottom-0 z-40 w-[78%] max-w-xs bg-paper border-l border-line shadow-2xl flex flex-col"
            >

              <nav className="flex-1 flex flex-col px-3 py-4 gap-1 overflow-y-auto">
                {nav.map((item, i) => {
                  const ItemIcon = NAV_ICONS[item.id];
                  const isActive = active === item.id;
                  return (
                    <motion.a
                      key={item.id}
                      href={`#${item.id}`}
                      onClick={() => setOpen(false)}
                      initial={{ opacity: 0, x: 16 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.05 + i * 0.04, duration: 0.25 }}
                      className={`flex items-center gap-3 px-4 py-3 rounded-xl font-medium text-[15px] transition-colors ${
                        isActive
                          ? 'bg-chip text-indigo'
                          : 'text-ink hover:bg-paper-alt'
                      }`}
                    >
                      <span
                        className={`w-8 h-8 rounded-lg flex items-center justify-center shrink-0 ${
                          isActive ? 'bg-indigo text-white' : 'bg-chip text-slate'
                        }`}
                      >
                        {ItemIcon && <ItemIcon size={15} />}
                      </span>
                      {item.label}
                    </motion.a>
                  );
                })}
              </nav>

              <div className="px-6 py-5 border-t border-line">
                <a
                  href={`mailto:${profile.email}`}
                  className="btn-primary w-full justify-center"
                  onClick={() => setOpen(false)}
                >
                  <Mail size={15} /> Say hello
                </a>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}