import { skills } from '../data';
import Icon from './Icon';

export default function Skills() {
  return (
    <section id="skills" className="py-14 sm:py-24 border-y border-line bg-paper-alt">
      <div className="max-w-6xl mx-auto px-6">
        <p className="section-eyebrow">//skills.json</p>
        <h2 className="section-title">Tools I reach for</h2>

        <div className="flex flex-wrap justify-center gap-2 sm:gap-5">
          {skills.map((skill, i) => (
            <div
              key={i}
              className="group flex flex-col items-center justify-center gap-4 bg-paper border border-line rounded-2xl py-9 px-4 text-center hover:border-indigo/40 hover:-translate-y-1 hover:shadow-xl hover:shadow-indigo/10 transition-all duration-300 w-[45%] sm:w-[29%] md:w-[21.5%] lg:w-[17.5%]"
            >
              <div className="w-14 h-14 rounded-xl bg-chip flex items-center justify-center text-indigo group-hover:bg-indigo group-hover:text-white transition-colors duration-300">
                <Icon name={skill.icon} size={26} strokeWidth={1.6} />
              </div>
              <span className="font-medium text-[15px]">{skill.name}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}