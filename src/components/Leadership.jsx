import { leadership } from '../data';
import Icon from './Icon';

export default function Leadership() {
  return (
    <section id="leadership" className="py-14 sm:py-24">
      <div className="max-w-3xl mx-auto px-6">
        <p className="section-eyebrow">//leadership.bat</p>
        <h2 className="section-title">Beyond the code</h2>

        <div className="space-y-3">
          {leadership.map((item, i) => (
            <div
              key={i}
              className="flex items-center gap-4 bg-paper border border-line rounded-xl p-5 hover:border-indigo/30 transition-colors"
            >
              <div className="w-10 h-10 rounded-lg bg-chip flex items-center justify-center shrink-0">
                <Icon name={item.icon} className="text-indigo" size={18} />
              </div>
              <div className="flex-1 min-w-0">
                <h3 className="font-medium text-[15px] leading-tight truncate">{item.role}</h3>
                <p className="text-sm text-slate truncate">{item.org}</p>
              </div>
              <span className="font-mono text-xs text-slate whitespace-nowrap shrink-0 hidden sm:block">
                {item.duration}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
