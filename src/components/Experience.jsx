import { experience } from '../data';

export default function Experience() {
  return (
    <section id="experience" className="py-14 sm:py-24">
      <div className="max-w-3xl mx-auto px-6">
        <p className="section-eyebrow">//experience.log</p>
        <h2 className="section-title">Where I've worked</h2>

        <div className="space-y-8">
          {experience.map((job, i) => (
            <div key={i} className="relative pl-8 border-l-2 border-line">
              <div className="absolute -left-[9px] top-1 w-4 h-4 rounded-full bg-paper border-2 border-indigo" />
              <div className="bg-paper border border-line rounded-xl p-6 hover:shadow-lg hover:shadow-indigo/5 transition-shadow">
                <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 mb-3">
                  <div className="flex items-center gap-3">
                    <div className="w-11 h-11 rounded-lg border border-line bg-white flex items-center justify-center overflow-hidden shrink-0">
                      <img src={job.logo} alt={job.company} className="w-full h-full object-cover" />
                    </div>
                    <div>
                      <h3 className="font-display font-semibold text-lg leading-tight">{job.role}</h3>
                      <a
                        href={job.companyUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-sm text-indigo hover:underline"
                      >
                        {job.company}
                      </a>
                    </div>
                  </div>
                  <span className="font-mono text-xs text-slate bg-chip px-2.5 py-1 rounded-md self-start sm:self-auto whitespace-nowrap">
                    {job.duration}
                  </span>
                </div>
                <p className="text-sm text-slate leading-relaxed">{job.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
