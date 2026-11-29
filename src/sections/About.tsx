import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Volume2, VolumeX, GraduationCap, Code2, BarChart3, Building2, MapPin } from "lucide-react";
import { Shell, SectionHeader } from "@/components/Layout";
import { site } from "@/config/site";
import { unlockAudio, playPop } from "@/lib/sound";

const MAX_LIFT = 10;
const SPREAD = 3;

function WaveText({ text, soundOn }: { text: string; soundOn: boolean }) {
  const [active, setActive] = useState<number | null>(null);
  const words = text.split(" ");
  let offset = 0;

  return (
    <p onMouseLeave={() => setActive(null)}>
      {words.map((word, w) => {
        const start = offset;
        offset += word.length + 1;

        return (
          <span key={w}>
            <span className="inline-block whitespace-nowrap">
              {word.split("").map((char, c) => {
                const index = start + c;
                let lift = 0;

                if (active !== null) {
                  const d = Math.abs(index - active);
                  lift = MAX_LIFT * Math.exp(-(d * d) / (2 * SPREAD * SPREAD));
                  if (lift < 0.4) lift = 0;
                }

                return (
                  <span
                    key={c}
                    className="inline-block"
                    onMouseEnter={() => {
                      setActive(index);
                      if (soundOn) playPop(index);
                    }}
                  >
                    <motion.span
                      className="inline-block"
                      animate={{ y: -lift }}
                      transition={{
                        type: "spring",
                        stiffness: 500,
                        damping: 15,
                        mass: 0.5,
                      }}
                    >
                      {char}
                    </motion.span>
                  </span>
                );
              })}
            </span>{" "}
          </span>
        );
      })}
    </p>
  );
}

const HIGHLIGHTS = [
  {
    icon: <GraduationCap size={16} className="text-emerald-400" />,
    title: "Centurion University",
    desc: "B.Tech CSE (2023–2027) • CGPA 8.4",
  },
  {
    icon: <Code2 size={16} className="text-sky-400" />,
    title: "Full-Stack Development",
    desc: "FastAPI, Python, React & REST APIs",
  },
  {
    icon: <BarChart3 size={16} className="text-amber-400" />,
    title: "Data Analytics & BI",
    desc: "SQL, MySQL, Power BI, Pandas & NumPy",
  },
  {
    icon: <Building2 size={16} className="text-indigo-400" />,
    title: "Industrial Trainee",
    desc: "Tata Steel Ltd. L&D Order Sale Analysis",
  },
];

export function About() {
  const [soundOn, setSoundOn] = useState(false);

  const toggleSound = () => {
    unlockAudio();
    setSoundOn((s) => !s);
  };

  return (
    <div id="about">
      <SectionHeader title="About" />
      <Shell className="relative px-6 py-8 sm:px-8 space-y-6">
        <button
          onClick={toggleSound}
          aria-label={soundOn ? "Mute hover sounds" : "Enable hover sounds"}
          aria-pressed={soundOn}
          title={soundOn ? "Mute" : "Unmute"}
          className="absolute right-4 top-3 rounded-md p-1.5 text-[var(--soft)] transition-colors hover:bg-white/5 hover:text-[var(--muted)] cursor-pointer"
        >
          <AnimatePresence mode="wait" initial={false}>
            <motion.span
              key={soundOn ? "on" : "off"}
              initial={{ opacity: 0, scale: 0.7 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.7 }}
              transition={{ duration: 0.12 }}
              className="block"
            >
              {soundOn ? (
                <Volume2 size={16} strokeWidth={1.75} />
              ) : (
                <VolumeX size={16} strokeWidth={1.75} />
              )}
            </motion.span>
          </AnimatePresence>
        </button>

        {/* Narrative & Profile Card Layout */}
        <div className="grid grid-cols-1 md:grid-cols-[200px_1fr] gap-6 items-start">
          {/* Profile Card */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4 }}
            className="flex flex-col items-center md:items-start text-center md:text-left"
          >
            <div className="relative w-40 sm:w-48 md:w-full aspect-[4/5] rounded-2xl overflow-hidden border border-[var(--line)] bg-[var(--chip)] shadow-md ring-1 ring-white/10 group">
              <img
                src="/sanjiv_avatar.jpg"
                alt={site.name}
                loading="lazy"
                decoding="async"
                className="w-full h-full object-cover object-center transition-transform duration-500 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent pointer-events-none" />
              <div className="absolute bottom-2.5 left-2.5 right-2.5 font-mono text-[10px] text-white/90 truncate text-left">
                <span className="font-semibold block truncate">{site.name}</span>
                <span className="text-white/70 text-[9px] flex items-center gap-1 mt-0.5">
                  <MapPin size={9} /> {site.location.split(",")[0]}
                </span>
              </div>
            </div>
          </motion.div>

          {/* Narrative paragraphs */}
          <div className="space-y-4">
            {site.about.map((para, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: i * 0.1 }}
                className="flex gap-2.5 text-[14px] leading-relaxed text-[var(--muted)]"
              >
                <span className="text-[var(--soft)] font-mono select-none">•</span>
                <WaveText text={para} soundOn={soundOn} />
              </motion.div>
            ))}
          </div>
        </div>

        {/* 4 Core Pillars Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
          {HIGHLIGHTS.map((h) => (
            <div
              key={h.title}
              className="flex items-center gap-3 rounded-lg border border-[var(--line)] bg-[var(--chip)] p-3 text-left transition-all duration-200 hover:border-[var(--soft)] hover:bg-[var(--hover)]"
            >
              <div className="grid size-9 shrink-0 place-items-center rounded-md border border-[var(--line)] bg-[var(--card)]">
                {h.icon}
              </div>
              <div className="min-w-0">
                <div className="text-[13px] font-semibold text-[var(--fg)]">{h.title}</div>
                <div className="text-[11.5px] text-[var(--muted)] font-mono truncate">{h.desc}</div>
              </div>
            </div>
          ))}
        </div>
      </Shell>
    </div>
  );
}

export default About;
