import { useEffect, useState } from 'react';
import { ArrowUp } from 'lucide-react';
import { useTheme } from '../useTheme';
import SunMoonKnob from './SunMoonKnob';

export default function Footer() {
  const [visible, setVisible] = useState(false);
    const { dark, toggleDark } = useTheme();
  

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 600);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <footer className="py-8 text-center relative">
      <p className="font-mono text-xs text-slate">
        © {new Date().getFullYear()} Afthab Rahman. Built with React & Tailwind.
      </p>

      <button
        onClick={toggleDark}
        aria-label={dark ? 'Switch to light mode' : 'Switch to dark mode'}
        className="fixed bottom-6 left-6 w-11 h-11 rounded-full text-slate/80 flex items-center justify-center hover:text-white transition-all"
      >
        <SunMoonKnob dark={dark} size={40} iconSize={20} />
      </button>

      <button
        onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
        className={`fixed bottom-6 right-6 w-11 h-11 rounded-full bg-indigo text-white flex items-center justify-center shadow-lg hover:bg-indigo-deep transition-all ${visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4 pointer-events-none'
          }`}
        aria-label="Scroll to top"
      >
        <ArrowUp size={18} />
      </button>
    </footer>
  );
}
