import { AnimatePresence, motion } from 'framer-motion';
import { Sun, Moon } from 'lucide-react';

export default function SunMoonKnob({ dark, size = 40, iconSize = 18 }) {
  return (
    <div
      className="relative rounded-full flex items-center justify-center overflow-hidden border shadow-md transition-colors duration-500"
      style={{
        width: size,
        height: size,
        background: dark
          ? 'radial-gradient(circle at 35% 30%, #2C3568 0%, #12142A 70%)'
          : 'radial-gradient(circle at 35% 30%, #FFE7A3 0%, #FDB750 75%)',
        borderColor: dark ? 'var(--color-line)' : '#F3C568',
      }}
    >
      {/* light-mode glow */}
      {!dark && (
        <motion.span
          initial={false}
          animate={{ opacity: [0.5, 0.9, 0.5] }}
          transition={{ duration: 2.4, repeat: Infinity, ease: 'easeInOut' }}
          className="absolute inset-0 rounded-full"
          style={{ boxShadow: '0 0 14px 3px rgba(253,183,80,0.55)' }}
        />
      )}

      {/* dark-mode stars */}
      {dark && (
        <>
          <span className="absolute w-[3px] h-[3px] rounded-full bg-white/80 top-2 left-2.5" />
          <span className="absolute w-[2px] h-[2px] rounded-full bg-white/60 bottom-2.5 left-2" />
          <span className="absolute w-[2px] h-[2px] rounded-full bg-white/70 top-2.5 right-2" />
        </>
      )}

      <AnimatePresence mode="wait" initial={false}>
        {dark ? (
          <motion.span
            key="moon"
            initial={{ rotate: -90, opacity: 0, scale: 0.5 }}
            animate={{ rotate: 0, opacity: 1, scale: 1 }}
            exit={{ rotate: 90, opacity: 0, scale: 0.5 }}
            transition={{ duration: 0.35, ease: 'easeOut' }}
            className="relative text-indigo-100"
          >
            <Moon size={iconSize} fill="currentColor" strokeWidth={1} />
          </motion.span>
        ) : (
          <motion.span
            key="sun"
            initial={{ rotate: 90, opacity: 0, scale: 0.5 }}
            animate={{ rotate: 0, opacity: 1, scale: 1 }}
            exit={{ rotate: -90, opacity: 0, scale: 0.5 }}
            transition={{ duration: 0.35, ease: 'easeOut' }}
            className="relative text-white"
          >
            <Sun size={iconSize} fill="currentColor" strokeWidth={1} />
          </motion.span>
        )}
      </AnimatePresence>
    </div>
  );
}