import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Shell } from "@/components/Layout";
import { site } from "@/config/site";
import { MapPin, Search, Eye, ArrowDown, FileDown, Mail, RotateCw } from "lucide-react";
import { useVisitor } from "@/context/VisitorContext";
import { FootballBanner } from "@/components/football/FootballBanner";
import { GitHubIcon, LinkedInIcon, TwitterIcon } from "@/components/icons";

const HEADLINE_TITLES = [
  "Software Engineer",
  "Full Stack Developer",
  "Data Analyst",
  "Python & FastAPI Builder",
];

export function Hero({ onOpenPalette }: { onOpenPalette?: () => void }) {
  const [headlineIndex, setHeadlineIndex] = useState(0);
  const [imgIndex, setImgIndex] = useState(0);
  const { count, isLoading } = useVisitor();

  const handleNextImage = () => {
    setImgIndex((prev) => (prev + 1) % site.profileImages.length);
  };

  useEffect(() => {
    const timer = setInterval(() => {
      setHeadlineIndex((prev) => (prev + 1) % HEADLINE_TITLES.length);
    }, 3000);
    return () => clearInterval(timer);
  }, []);

  return (
    <div className="relative">
      {/* Playable Canvas Banner */}
      <Shell>
        <FootballBanner />
      </Shell>

      {/* Profile Avatar & Identity */}
      <Shell className="px-6 py-8 sm:px-8">
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, ease: "easeOut" }}
          className="flex flex-col gap-6"
        >
          {/* Top Bar: Profile & CmdK */}
          <div className="flex flex-col items-center text-center sm:flex-row sm:items-center sm:text-left gap-6 justify-between">
            <div className="flex flex-col items-center text-center sm:flex-row sm:items-center sm:text-left gap-5">
              {/* Profile Image with subtle rounded border, ring, and scanline */}
              <div 
                onClick={handleNextImage}
                title="Click to toggle portrait view"
                className="group relative grid size-24 sm:size-28 shrink-0 place-items-center overflow-hidden rounded-2xl border border-[var(--line)] bg-[var(--chip)] shadow-lg ring-1 ring-white/10 select-none cursor-pointer transition-transform hover:scale-[1.02]"
              >
                <img
                  src={site.profileImages[imgIndex]}
                  alt={site.name}
                  loading="eager"
                  decoding="async"
                  className="h-full w-full object-cover object-center pointer-events-none transition-all duration-300"
                />
                
                {/* Subtle CRT scanline overlay */}
                <div className="absolute inset-0 pointer-events-none rounded-2xl overflow-hidden opacity-[0.12] bg-[linear-gradient(rgba(18,16,16,0)_50%,rgba(0,0,0,0.25)_50%)] bg-[length:100%_4px]" />

                {/* Switch view pill on hover */}
                <div className="absolute bottom-1.5 right-1.5 rounded-md border border-[var(--line)] bg-black/75 px-1.5 py-0.5 text-[9px] font-mono text-white/90 backdrop-blur-xs opacity-0 group-hover:opacity-100 transition-opacity flex items-center gap-1">
                  <RotateCw size={9} />
                  <span>view</span>
                </div>
              </div>

              <div>
                <div className="inline-flex items-center gap-2 px-2.5 py-0.5 rounded-full border border-[var(--line)] bg-[var(--chip)] text-[11px] font-mono text-[var(--muted)] mb-2">
                  <span className="size-2 rounded-full bg-emerald-500 animate-pulse" />
                  <span>Open to Engineering & Analytics Roles</span>
                </div>

                <h1 className="font-serif text-3xl sm:text-[40px] leading-none tracking-tight text-[var(--fg)]">
                  {site.name}
                </h1>

                <div className="h-[22px] overflow-hidden mt-1.5">
                  <AnimatePresence mode="wait">
                    <motion.p
                      key={headlineIndex}
                      initial={{ y: 12, opacity: 0 }}
                      animate={{ y: 0, opacity: 1 }}
                      exit={{ y: -12, opacity: 0 }}
                      transition={{ duration: 0.3, ease: "easeOut" }}
                      className="font-mono text-[13.5px] font-medium text-[var(--fg)]"
                    >
                      {HEADLINE_TITLES[headlineIndex]}
                    </motion.p>
                  </AnimatePresence>
                </div>

                <p className="mt-1 flex flex-wrap items-center justify-center sm:justify-start gap-x-2 gap-y-1 font-mono text-[11px] text-[var(--soft)]">
                  <span className="flex items-center gap-1">
                    <MapPin size={12} className="shrink-0" /> {site.location}
                  </span>
                  <span>·</span>
                  <span>Centurion University (2027)</span>
                  <span>·</span>
                  <span className="flex items-center gap-1">
                    <Eye size={12} className="shrink-0" />
                    <span>{isLoading ? "..." : count?.toLocaleString()} views</span>
                  </span>
                </p>
              </div>
            </div>

            {/* Quick Command Palette Button */}
            {onOpenPalette && (
              <button
                onClick={onOpenPalette}
                className="flex items-center gap-2 rounded-lg border border-[var(--line)] bg-[var(--chip)] px-3.5 py-2 font-mono text-[11.5px] text-[var(--muted)] hover:text-[var(--fg)] hover:border-[var(--soft)] transition-colors shadow-xs cursor-pointer"
                title="Search and navigate (Ctrl+K)"
              >
                <Search size={14} />
                <span>Command Menu</span>
                <kbd className="rounded border border-[var(--line)] bg-[var(--bg)] px-1.5 py-0.5 text-[10px] text-[var(--soft)]">⌘K</kbd>
              </button>
            )}
          </div>

          {/* Professional Introduction Blurb */}
          <div className="border-t border-[var(--line)]/60 pt-5">
            <p className="max-w-2xl text-[14px] leading-relaxed text-[var(--muted)]">
              {site.tagline} Final-year Computer Science undergraduate at Centurion University (CGPA: 8.4) with vocational training at Tata Steel Ltd.
            </p>

            {/* CTAs & Social Links */}
            <div className="mt-5 flex flex-wrap items-center gap-3">
              <a
                href="#projects"
                className="inline-flex items-center gap-2 rounded-lg bg-[var(--fg)] px-4 py-2 text-[12.5px] font-semibold text-[var(--bg)] transition-transform duration-200 hover:-translate-y-0.5"
              >
                <span>View Projects</span>
                <ArrowDown size={14} />
              </a>

              <a
                href={site.socials.resume}
                download="Sanjiv_Chandra_Resume.pdf"
                className="inline-flex items-center gap-2 rounded-lg border border-[var(--line)] bg-[var(--chip)] px-4 py-2 text-[12.5px] font-medium text-[var(--fg)] transition-all duration-200 hover:border-[var(--soft)] hover:bg-[var(--hover)]"
              >
                <FileDown size={14} className="text-[var(--soft)]" />
                <span>Download Resume</span>
              </a>

              <a
                href="#contact"
                className="inline-flex items-center gap-2 rounded-lg border border-[var(--line)] bg-[var(--card)] px-4 py-2 text-[12.5px] font-medium text-[var(--muted)] transition-all duration-200 hover:text-[var(--fg)] hover:border-[var(--soft)]"
              >
                <Mail size={14} className="text-[var(--soft)]" />
                <span>Contact Me</span>
              </a>

              <div className="h-5 w-px bg-[var(--line)] hidden sm:block mx-1" />

              <div className="flex items-center gap-2">
                <a
                  href={site.socials.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="grid size-9 place-items-center rounded-lg border border-[var(--line)] bg-[var(--chip)] text-[var(--muted)] hover:text-[var(--fg)] hover:border-[var(--soft)] transition-colors"
                  aria-label="GitHub Profile"
                >
                  <GitHubIcon className="size-4" />
                </a>

                <a
                  href={site.socials.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="grid size-9 place-items-center rounded-lg border border-[var(--line)] bg-[var(--chip)] text-[var(--muted)] hover:text-[var(--fg)] hover:border-[var(--soft)] transition-colors"
                  aria-label="LinkedIn Profile"
                >
                  <LinkedInIcon className="size-4" />
                </a>

                <a
                  href={site.socials.twitter || "#contact"}
                  target={site.socials.twitter ? "_blank" : undefined}
                  rel={site.socials.twitter ? "noopener noreferrer" : undefined}
                  className="grid size-9 place-items-center rounded-lg border border-[var(--line)] bg-[var(--chip)] text-[var(--muted)] hover:text-[var(--fg)] hover:border-[var(--soft)] transition-colors"
                  aria-label="Twitter / X Profile"
                  title="Twitter / X Profile"
                >
                  <TwitterIcon className="size-3.5" />
                </a>
              </div>
            </div>
          </div>
        </motion.div>
      </Shell>
    </div>
  );
}

export default Hero;
