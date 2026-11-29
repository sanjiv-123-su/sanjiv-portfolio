import { motion } from "framer-motion";
import { Shell, SectionHeader } from "@/components/Layout";
import { site } from "@/config/site";
import { Award, CheckCircle2 } from "lucide-react";

export function Certifications() {
  if (!site.certifications || !site.certifications.length) return null;

  return (
    <div id="certifications">
      <SectionHeader
        title="Certifications"
        aside={
          <span className="hidden font-mono text-[10px] tracking-wider text-[var(--soft)] sm:inline">
            ( verified credentials )
          </span>
        }
      />

      <Shell className="px-6 py-6 sm:px-8">
        <div className="grid gap-4 sm:grid-cols-3">
          {site.certifications.map((cert, index) => (
            <motion.div
              key={cert.title}
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.35, delay: index * 0.08 }}
              className="flex flex-col justify-between rounded-xl border border-[var(--line)] bg-[var(--card)] p-5 transition-all duration-300 hover:-translate-y-1 hover:border-[var(--soft)] hover:bg-[var(--hover)] group"
            >
              <div>
                <div className="flex items-center justify-between gap-2 mb-3">
                  <div className="grid size-9 place-items-center rounded-lg border border-[var(--line)] bg-[var(--chip)] text-emerald-400 group-hover:scale-105 transition-transform">
                    <Award size={18} />
                  </div>
                  <span className="font-mono text-[11px] text-[var(--soft)]">
                    {cert.date}
                  </span>
                </div>

                <h3 className="text-[14.5px] font-semibold text-[var(--fg)] leading-snug">
                  {cert.title}
                </h3>

                <p className="font-mono text-[11px] text-[var(--muted)] mt-1">
                  {cert.issuer}
                </p>

                <p className="mt-3 text-[12.5px] leading-relaxed text-[var(--muted)]">
                  {cert.description}
                </p>
              </div>

              <div className="mt-4 pt-3 border-t border-[var(--line)]/50 flex flex-wrap gap-1.5">
                {cert.skills.map((skill) => (
                  <span
                    key={skill}
                    className="inline-flex items-center gap-1 rounded bg-[var(--chip)] px-2 py-0.5 font-mono text-[10px] text-[var(--muted)] border border-[var(--line)]/40"
                  >
                    <CheckCircle2 size={10} className="text-emerald-500" />
                    <span>{skill}</span>
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </Shell>
    </div>
  );
}

export default Certifications;
