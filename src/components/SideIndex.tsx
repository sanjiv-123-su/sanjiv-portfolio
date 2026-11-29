import { useEffect, useState } from "react";
import { useLocation } from "react-router-dom";
import {
  User,
  Mail,
  FolderKanban,
  BriefcaseBusiness,
  Wrench,
  Github,
  Award,
} from "lucide-react";

const INDEX_ITEMS = [
  { id: "about", label: "About", icon: User },
  { id: "skills", label: "Skills", icon: Wrench },
  { id: "projects", label: "Projects", icon: FolderKanban },
  { id: "experience", label: "Experience", icon: BriefcaseBusiness },
  { id: "certifications", label: "Certifications", icon: Award },
  { id: "contact", label: "Contact", icon: Mail },
  { id: "github", label: "GitHub", icon: Github },
];

export function SideIndex() {
  const [activeSection, setActiveSection] = useState<string>("");
  const location = useLocation();

  useEffect(() => {
    if (location.pathname !== "/") return;

    const handleScroll = () => {
      const scrollPosition = window.scrollY + 180;
      let currentSection = "";

      for (const item of INDEX_ITEMS) {
        const el = document.getElementById(item.id);

        if (!el) continue;

        const top = el.offsetTop;
        const bottom = top + el.offsetHeight;

        if (scrollPosition >= top && scrollPosition < bottom) {
          currentSection = item.id;
          break;
        }
      }

      setActiveSection(currentSection);
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, [location.pathname]);

  if (location.pathname !== "/") return null;

  return (
    <aside
      className="
        group
        fixed
        top-[24vh]
        left-[calc(50%+400px)]
        z-30
        hidden
        xl:block
        w-10
        hover:w-[170px]
        transition-[width]
        duration-300
        ease-out
      "
    >
      {/* Header */}
      <div
        className="
          mb-2
          h-6
          overflow-hidden
          px-2
          whitespace-nowrap
        "
      >
        <span
          className="
            font-mono
            text-[10px]
            font-medium
            uppercase
            tracking-[0.12em]
            text-[var(--soft)]
            opacity-0
            transition-opacity
            duration-200
            group-hover:opacity-100
          "
        >
          On this page
        </span>
      </div>

      {/* Nav */}
      <nav
        className="
          flex flex-col gap-1
          rounded-xl
          border border-[var(--line)]
          bg-[var(--bg)]/80
          p-1
          backdrop-blur-md
          shadow-md
        "
      >
        {INDEX_ITEMS.map((item) => {
          const Icon = item.icon;
          const isActive = activeSection === item.id;

          return (
            <a
              key={item.id}
              href={`#${item.id}`}
              className={`
                flex items-center gap-2.5
                rounded-lg
                px-2 py-1.5
                text-[12px]
                transition-all
                duration-200
                ${
                  isActive
                    ? "bg-[var(--fg)] text-[var(--bg)] font-semibold shadow-xs"
                    : "text-[var(--muted)] hover:bg-[var(--hover)] hover:text-[var(--fg)]"
                }
              `}
            >
              <span className="grid size-5 place-items-center shrink-0">
                <Icon size={14} />
              </span>

              <span
                className="
                  whitespace-nowrap
                  overflow-hidden
                  opacity-0
                  transition-opacity
                  duration-200
                  group-hover:opacity-100
                "
              >
                {item.label}
              </span>
            </a>
          );
        })}
      </nav>
    </aside>
  );
}

export default SideIndex;
