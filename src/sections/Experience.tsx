import { motion } from "framer-motion";
import { Shell, SectionHeader } from "@/components/Layout";
import { site } from "@/config/site";
import { ExternalLink, Briefcase, GraduationCap, MapPin } from "lucide-react";

export function Experience({ isDetailed }: { isDetailed?: boolean }) {
  return (
    <div id="experience" className="space-y-6">
      {/* Experience Section */}
      <div>
        <SectionHeader
          title="Experience"
          aside={
            <span className="hidden font-mono text-[10px] tracking-wider text-[var(--soft)] sm:inline">
              ( industry & vocational training )
            </span>
          }
        />

        <Shell>
          {site.experience.map((job, i) => (
            <motion.div
              key={`${job.company}-${i}`}
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ duration: 0.35, delay: i * 0.05 }}
              className={`px-6 py-6 transition-colors duration-200 hover:bg-[var(--hover)] sm:px-8 ${
                i > 0 ? "border-t border-[var(--line)]" : ""
              }`}
            >
              {/* Header */}
              <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
                <div className="flex items-center gap-2">
                  <div className="grid size-7 place-items-center rounded-md border border-[var(--line)] bg-[var(--chip)] text-sky-400">
                    <Briefcase size={14} />
                  </div>
                  <h3 className="flex flex-wrap items-center gap-1.5 text-[15px] font-semibold text-[var(--fg)]">
                    <span>{job.role}</span>
                    <span className="text-[var(--soft)]">·</span>
                    <span className="text-[var(--muted)]">{job.company}</span>
                    {job.url && (
                      <a
                        href={job.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`Visit ${job.company}`}
                        className="text-[var(--soft)] hover:text-[var(--fg)] transition-colors ml-1"
                      >
                        <ExternalLink size={13} />
                      </a>
                    )}
                  </h3>
                </div>

                <div className="flex items-center gap-2 font-mono text-[11px] text-[var(--soft)]">
                  {job.location && (
                    <span className="hidden sm:inline flex items-center gap-1">
                      <MapPin size={11} /> {job.location} ·
                    </span>
                  )}
                  <span>{job.period}</span>
                </div>
              </div>

              {/* Description */}
              <ul className="mt-4 max-w-3xl space-y-2 text-[13.5px] leading-relaxed text-[var(--muted)] pl-9">
                {job.blurb
                  .split("\n\n")
                  .map((bullet, bulletIndex) => (
                    <li key={bulletIndex} className="flex items-start gap-2">
                      <span className="mt-1 shrink-0 text-emerald-400 text-[10px]">◆</span>
                      <span>{bullet.replace(/^•\s*/, "")}</span>
                    </li>
                  ))}
              </ul>
            </motion.div>
          ))}
        </Shell>
      </div>

      {/* Education Section */}
      <div id="education">
        <SectionHeader
          title="Education"
          aside={
            <span className="hidden font-mono text-[10px] tracking-wider text-[var(--soft)] sm:inline">
              ( academic background )
            </span>
          }
        />

        <Shell>
          {site.education.map((edu, i) => (
            <motion.div
              key={`${edu.institution}-${i}`}
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ duration: 0.35, delay: i * 0.05 }}
              className={`px-6 py-6 transition-colors duration-200 hover:bg-[var(--hover)] sm:px-8 ${
                i > 0 ? "border-t border-[var(--line)]" : ""
              }`}
            >
              <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
                <div className="flex items-center gap-2">
                  <div className="grid size-7 place-items-center rounded-md border border-[var(--line)] bg-[var(--chip)] text-emerald-400">
                    <GraduationCap size={15} />
                  </div>
                  <div>
                    <h3 className="text-[15px] font-semibold text-[var(--fg)]">
                      {edu.degree}
                    </h3>
                    <p className="text-[13px] text-[var(--muted)]">
                      {edu.institution}
                    </p>
                  </div>
                </div>

                <div className="flex flex-col sm:items-end font-mono text-[11px] text-[var(--soft)] mt-1 sm:mt-0">
                  <span className="text-emerald-400 font-semibold">{edu.score}</span>
                  <span>{edu.period}</span>
                </div>
              </div>

              <p className="mt-3 max-w-3xl text-[13.5px] leading-relaxed text-[var(--muted)] pl-9">
                {edu.details}
              </p>
            </motion.div>
          ))}
        </Shell>
      </div>
    </div>
  );
}

export default Experience;
