import { useState } from "react";
import { motion } from "framer-motion";
import { Shell, SectionHeader } from "@/components/Layout";
import { site } from "@/config/site";
import { Icon } from "@iconify/react";

const CATEGORY_ICONS: Record<string, string> = {
  All: "lucide:layers",
  Programming: "lucide:code-2",
  Frontend: "lucide:layout",
  Backend: "lucide:server",
  Database: "lucide:database",
  "Data Analytics": "lucide:bar-chart-3",
  Tools: "lucide:wrench",
};

const SKILL_ICONS: Record<string, string> = {
  Python: "logos:python",
  SQL: "lucide:database",
  JavaScript: "logos:javascript",

  HTML: "logos:html-5",
  CSS: "logos:css-3",
  React: "logos:react",

  FastAPI: "simple-icons:fastapi",
  "REST APIs": "lucide:braces",

  MySQL: "logos:mysql",

  "Power BI": "simple-icons:powerbi",
  Excel: "vscode-icons:file-type-excel",
  Pandas: "simple-icons:pandas",
  NumPy: "logos:numpy",

  Git: "logos:git-icon",
  GitHub: "logos:github-icon",
  Docker: "logos:docker-icon",
};

const skillCategories: Record<string, string[]> = {
  Programming: ["Python", "SQL", "JavaScript"],
  Frontend: ["HTML", "CSS", "React"],
  Backend: ["FastAPI", "REST APIs"],
  Database: ["MySQL"],
  "Data Analytics": ["Power BI", "Excel", "Pandas", "NumPy"],
  Tools: ["Git", "GitHub", "Docker"],
};

export function TechStack() {
  const [activeCategory, setActiveCategory] = useState<string>("All");

  const categories = [
    "All",
    "Programming",
    "Frontend",
    "Backend",
    "Database",
    "Data Analytics",
    "Tools",
  ];

  const filteredSkills =
    activeCategory === "All"
      ? site.skills
      : site.skills.filter((skill) =>
          skillCategories[activeCategory]?.includes(skill)
        );

  return (
    <div id="skills">
      <SectionHeader
        title="Technical Skills"
        aside={
          <span className="hidden font-mono text-[10px] tracking-wider text-[var(--soft)] sm:inline">
            ( select tab to filter )
          </span>
        }
      />

      <Shell className="px-6 py-6 sm:px-8">
        {/* Category Tabs */}
        <div className="flex flex-wrap gap-1.5 rounded-lg border border-[var(--line)] bg-[var(--chip)] p-1">
          {categories.map((cat) => {
            const iconName = CATEGORY_ICONS[cat] || "lucide:layers";
            const isActive = activeCategory === cat;

            return (
              <button
                key={cat}
                type="button"
                onClick={() => setActiveCategory(cat)}
                className="relative flex items-center gap-1.5 rounded-md px-3 py-1.5 text-[12px] font-medium cursor-pointer"
              >
                {isActive && (
                  <motion.div
                    layoutId="active-category-pill"
                    className="absolute inset-0 rounded-md bg-[var(--fg)] shadow-sm"
                    transition={{
                      type: "spring",
                      stiffness: 400,
                      damping: 30,
                      mass: 0.8,
                    }}
                  />
                )}

                <span
                  className={`relative z-10 flex items-center gap-1.5 transition-colors duration-200 ${
                    isActive
                      ? "font-semibold text-[var(--bg)]"
                      : "text-[var(--muted)] hover:text-[var(--fg)]"
                  }`}
                >
                  <Icon
                    icon={iconName}
                    width={14}
                    height={14}
                    className="size-3.5"
                  />
                  {cat}
                </span>
              </button>
            );
          })}
        </div>

        {/* Skill Items Grid */}
        <div className="mt-6 flex flex-wrap gap-2.5">
          {filteredSkills.map((skill, index) => {
            const iconName = SKILL_ICONS[skill] || "lucide:code-2";

            return (
              <motion.span
                key={`${activeCategory}-${skill}`}
                initial={{ opacity: 0, filter: "blur(6px)" }}
                animate={{ opacity: 1, filter: "blur(0px)" }}
                transition={{
                  duration: 0.3,
                  delay: index * 0.02,
                  ease: "easeOut",
                }}
                className="
                  flex
                  cursor-default
                  items-center
                  gap-2.5
                  rounded-lg
                  border
                  border-[var(--line)]
                  bg-[var(--card)]
                  px-3.5
                  py-2
                  font-mono
                  text-[12.5px]
                  text-[var(--muted)]
                  transition-all
                  duration-200
                  hover:-translate-y-0.5
                  hover:border-[var(--soft)]
                  hover:bg-[var(--hover)]
                  hover:text-[var(--fg)]
                  shadow-xs
                  group
                "
              >
                <Icon
                  icon={iconName}
                  width={18}
                  height={18}
                  className="size-4.5 shrink-0 transition-transform group-hover:scale-110"
                />
                <span className="font-medium text-[var(--fg)]">{skill}</span>
              </motion.span>
            );
          })}
        </div>
      </Shell>
    </div>
  );
}

export default TechStack;
