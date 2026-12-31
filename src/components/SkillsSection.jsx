import { useEffect, useMemo, useRef, useState } from "react";
import { cn } from "@/lib/utils";

const SKILLS = [
  // Frontend
  { name: "HTML/CSS", level: 95, category: "frontend" },
  { name: "JavaScript", level: 90, category: "frontend" },
  { name: "React", level: 90, category: "frontend" },
  { name: "TypeScript", level: 85, category: "frontend" },
  { name: "Tailwind CSS", level: 90, category: "frontend" },
  { name: "Next.js", level: 80, category: "frontend" },

  // Backend
  { name: "Node.js", level: 80, category: "backend" },
  { name: "Express", level: 75, category: "backend" },
  { name: "MongoDB", level: 70, category: "backend" },
  { name: "PostgreSQL", level: 65, category: "backend" },
  { name: "Firebase", level: 60, category: "backend" },

  // Tools
  { name: "Git/GitHub", level: 90, category: "tools" },
  { name: "Docker", level: 70, category: "tools" },
  { name: "Figma", level: 85, category: "tools" },
  { name: "VS Code", level: 95, category: "tools" },
];

const CATEGORY_META = {
  frontend: { label: "Frontend", color: "#2563eb" },
  backend: { label: "Backend", color: "#f59e0b" },
  tools: { label: "Tools", color: "#e11d48" },
};

const SLICE_PALETTE = [
  "#2563eb",
  "#0ea5e9",
  "#f59e0b",
  "#f97316",
  "#e11d48",
  "#64748b",
];

const CATEGORIES = ["all", "frontend", "backend", "tools"];

const GAUGE_RADIUS = 46;
const GAUGE_CIRCUMFERENCE = 2 * Math.PI * GAUGE_RADIUS;
const PIE_SIZE = 220;
const PIE_CENTER = PIE_SIZE / 2;
const PIE_OUTER_R = 96;
const PIE_INNER_R = 56;
const PIE_PAD_ANGLE = 1.6;

function polarToCartesian(cx, cy, radius, angleDeg) {
  const rad = ((angleDeg - 90) * Math.PI) / 180;
  return {
    x: cx + radius * Math.cos(rad),
    y: cy + radius * Math.sin(rad),
  };
}

function describeArcSlice(cx, cy, outerR, innerR, startAngle, endAngle) {
  const span = Math.min(Math.max(endAngle - startAngle, 0.5), 359.999);
  const adjustedEnd = startAngle + span;
  const largeArc = span > 180 ? 1 : 0;

  const outerStart = polarToCartesian(cx, cy, outerR, adjustedEnd);
  const outerEnd = polarToCartesian(cx, cy, outerR, startAngle);
  const innerStart = polarToCartesian(cx, cy, innerR, startAngle);
  const innerEnd = polarToCartesian(cx, cy, innerR, adjustedEnd);

  return [
    `M ${outerStart.x} ${outerStart.y}`,
    `A ${outerR} ${outerR} 0 ${largeArc} 0 ${outerEnd.x} ${outerEnd.y}`,
    `L ${innerStart.x} ${innerStart.y}`,
    `A ${innerR} ${innerR} 0 ${largeArc} 1 ${innerEnd.x} ${innerEnd.y}`,
    "Z",
  ].join(" ");
}

function getProficiencyLabel(level) {
  if (level >= 90) return "Expert";
  if (level >= 80) return "Advanced";
  if (level >= 70) return "Proficient";
  return "Intermediate";
}

function OverviewPieChart({
  slices,
  totalValue,
  centerTitle,
  centerValue,
  centerSubtitle,
  activeSliceId,
  onHoverSlice,
  onSelectSlice,
  isInteractiveFilter,
}) {
  const computedSlices = useMemo(() => {
    if (totalValue <= 0) return [];
    let currentAngle = 0;
    return slices.map((slice) => {
      const share = slice.value / totalValue;
      const sweep = share * 360;
      const startAngle = currentAngle + (slices.length > 1 ? PIE_PAD_ANGLE / 2 : 0);
      const endAngle =
        currentAngle + sweep - (slices.length > 1 ? PIE_PAD_ANGLE / 2 : 0);
      currentAngle += sweep;

      return {
        ...slice,
        percent: Math.round(share * 100),
        path: describeArcSlice(
          PIE_CENTER,
          PIE_CENTER,
          PIE_OUTER_R,
          PIE_INNER_R,
          startAngle,
          endAngle
        ),
      };
    });
  }, [slices, totalValue]);

  const activeSlice = computedSlices.find((s) => s.id === activeSliceId);

  return (
    <div className="flex flex-col md:flex-row items-center justify-center gap-8 md:gap-12 mb-14 py-6 px-4 rounded-2xl bg-card/60 border border-border/60 backdrop-blur-xs">
      <div className="relative w-52 h-52 sm:w-56 sm:h-56 shrink-0">
        <svg
          viewBox={`0 0 ${PIE_SIZE} ${PIE_SIZE}`}
          className="w-full h-full overflow-visible"
          role="img"
          aria-label={`Skill distribution pie chart: ${centerTitle}`}
        >
          {computedSlices.map((slice) => {
            const isHighlighted = activeSliceId === slice.id;
            const isDimmed = activeSliceId !== null && !isHighlighted;
            return (
              <path
                key={slice.id}
                d={slice.path}
                fill={slice.color}
                role={isInteractiveFilter ? "button" : undefined}
                tabIndex={0}
                aria-label={`${slice.label}: ${slice.displayValue} (${slice.percent}%)`}
                onMouseEnter={() => onHoverSlice(slice.id)}
                onMouseLeave={() => onHoverSlice(null)}
                onFocus={() => onHoverSlice(slice.id)}
                onBlur={() => onHoverSlice(null)}
                onClick={() => onSelectSlice?.(slice.id)}
                onKeyDown={(e) => {
                  if ((e.key === "Enter" || e.key === " ") && onSelectSlice) {
                    e.preventDefault();
                    onSelectSlice(slice.id);
                  }
                }}
                style={{
                  transformOrigin: `${PIE_CENTER}px ${PIE_CENTER}px`,
                  transform: isHighlighted ? "scale(1.05)" : "scale(1)",
                  opacity: isDimmed ? 0.35 : 1,
                }}
                className={cn(
                  "transition-all duration-300 ease-out outline-none focus-visible:opacity-100",
                  onSelectSlice && "cursor-pointer"
                )}
              >
                <title>{`${slice.label}: ${slice.displayValue} (${slice.percent}%)`}</title>
              </path>
            );
          })}
        </svg>

        <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none px-4 text-center">
          <span className="text-2xl sm:text-3xl font-bold tracking-tight text-foreground">
            {activeSlice ? activeSlice.displayValue : centerValue}
          </span>
          <span className="text-xs sm:text-sm font-medium text-foreground/80 mt-0.5 truncate max-w-[110px]">
            {activeSlice ? activeSlice.label : centerTitle}
          </span>
          <span className="text-[11px] text-foreground/60 mt-0.5">
            {activeSlice ? activeSlice.detail : centerSubtitle}
          </span>
        </div>
      </div>

      <div className="w-full max-w-sm text-left">
        <p className="text-xs uppercase tracking-wider font-semibold text-foreground/60 mb-3">
          {isInteractiveFilter
            ? "Category Overview — Click a slice to filter"
            : "Skill Share in Selected Category"}
        </p>
        <ul className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-1 gap-2">
          {computedSlices.map((slice) => {
            const isHighlighted = activeSliceId === slice.id;
            return (
              <li key={slice.id}>
                <button
                  type="button"
                  onMouseEnter={() => onHoverSlice(slice.id)}
                  onMouseLeave={() => onHoverSlice(null)}
                  onFocus={() => onHoverSlice(slice.id)}
                  onBlur={() => onHoverSlice(null)}
                  onClick={() => onSelectSlice?.(slice.id)}
                  className={cn(
                    "w-full flex items-center justify-between gap-3 px-3 py-2 rounded-lg text-sm transition-all duration-200",
                    isHighlighted
                      ? "bg-primary/10 ring-1 ring-primary/30"
                      : "hover:bg-foreground/5",
                    !onSelectSlice && "cursor-default"
                  )}
                >
                  <span className="flex items-center gap-2.5 min-w-0">
                    <span
                      className="w-3 h-3 rounded-full shrink-0"
                      style={{ backgroundColor: slice.color }}
                      aria-hidden="true"
                    />
                    <span className="font-medium text-foreground truncate">
                      {slice.label}
                    </span>
                  </span>
                  <span className="flex items-center gap-2 shrink-0 tabular-nums">
                    <span className="text-foreground/60 text-xs">
                      {slice.detail}
                    </span>
                    <span className="font-semibold text-foreground w-10 text-right">
                      {slice.displayValue}
                    </span>
                  </span>
                </button>
              </li>
            );
          })}
        </ul>
      </div>
    </div>
  );
}

function SkillPieChart({
  skill,
  color,
  index,
  isVisible,
  reducedMotion,
  isHighlighted,
  showCategory,
  onHover,
}) {
  const dashOffset = isVisible
    ? GAUGE_CIRCUMFERENCE * (1 - skill.level / 100)
    : GAUGE_CIRCUMFERENCE;
  const delay = reducedMotion ? 0 : Math.min(index * 40, 320);

  return (
    <div
      className={cn(
        "group flex flex-col items-center p-3 rounded-2xl transition-all duration-300",
        isHighlighted
          ? "scale-105 bg-primary/5 ring-1 ring-primary/30"
          : "hover:scale-105"
      )}
      onMouseEnter={() => onHover(skill.name)}
      onMouseLeave={() => onHover(null)}
    >
      <div className="relative w-28 h-28 sm:w-32 sm:h-32">
        <svg
          viewBox="0 0 120 120"
          className="w-full h-full -rotate-90 drop-shadow-xs group-hover:drop-shadow-md transition-all duration-300"
          role="img"
          aria-label={`${skill.name}: ${skill.level}% proficiency (${getProficiencyLabel(skill.level)})`}
        >
          <title>{`${skill.name}: ${skill.level}%`}</title>
          {/* Soft filled center wedge backdrop for a clean pie aesthetic */}
          <circle
            cx="60"
            cy="60"
            r={GAUGE_RADIUS}
            fill={color}
            fillOpacity={isHighlighted ? 0.14 : 0.06}
            className="transition-all duration-300"
          />
          {/* Track ring */}
          <circle
            cx="60"
            cy="60"
            r={GAUGE_RADIUS}
            fill="none"
            stroke="currentColor"
            strokeWidth="12"
            className="text-foreground/10"
          />
          {/* Animated proficiency arc */}
          <circle
            cx="60"
            cy="60"
            r={GAUGE_RADIUS}
            fill="none"
            stroke={color}
            strokeWidth="12"
            strokeLinecap="round"
            strokeDasharray={GAUGE_CIRCUMFERENCE}
            strokeDashoffset={dashOffset}
            style={{
              transition: reducedMotion
                ? "none"
                : `stroke-dashoffset 750ms cubic-bezier(0.22, 1, 0.36, 1) ${delay}ms`,
            }}
          />
        </svg>

        <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
          <span className="text-xl sm:text-2xl font-bold tabular-nums text-foreground">
            {skill.level}%
          </span>
          <span className="text-[10px] font-medium uppercase tracking-wide text-foreground/55">
            {getProficiencyLabel(skill.level)}
          </span>
        </div>
      </div>

      <h3 className="mt-3 font-semibold text-sm sm:text-base text-foreground text-center leading-tight">
        {skill.name}
      </h3>
      {showCategory && (
        <span className="mt-1 inline-flex items-center gap-1.5 text-xs text-foreground/60 capitalize">
          <span
            className="w-1.5 h-1.5 rounded-full"
            style={{ backgroundColor: color }}
            aria-hidden="true"
          />
          {CATEGORY_META[skill.category].label}
        </span>
      )}
    </div>
  );
}

export const SkillsSection = () => {
  const [activeCategory, setActiveCategory] = useState("all");
  const [hoveredOverviewId, setHoveredOverviewId] = useState(null);
  const [hoveredSkillName, setHoveredSkillName] = useState(null);
  const [isVisible, setIsVisible] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);
  const sectionRef = useRef(null);

  useEffect(() => {
    const mediaQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    setReducedMotion(mediaQuery.matches);

    if (mediaQuery.matches) {
      setIsVisible(true);
      return;
    }

    const node = sectionRef.current;
    if (!node || typeof IntersectionObserver === "undefined") {
      setIsVisible(true);
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.15 }
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  const categoryCounts = useMemo(() => {
    const counts = { all: SKILLS.length, frontend: 0, backend: 0, tools: 0 };
    for (const skill of SKILLS) {
      counts[skill.category] += 1;
    }
    return counts;
  }, []);

  const filteredSkills = useMemo(
    () =>
      activeCategory === "all"
        ? SKILLS
        : SKILLS.filter((skill) => skill.category === activeCategory),
    [activeCategory]
  );

  const avgProficiency = useMemo(() => {
    if (filteredSkills.length === 0) return 0;
    const sum = filteredSkills.reduce((acc, s) => acc + s.level, 0);
    return Math.round(sum / filteredSkills.length);
  }, [filteredSkills]);

  const overviewData = useMemo(() => {
    if (activeCategory === "all") {
      const slices = Object.entries(CATEGORY_META).map(([key, meta]) => {
        const items = SKILLS.filter((s) => s.category === key);
        const avg = Math.round(
          items.reduce((acc, s) => acc + s.level, 0) / items.length
        );
        return {
          id: key,
          label: meta.label,
          value: items.length,
          color: meta.color,
          displayValue: `${avg}%`,
          detail: `${items.length} skills`,
        };
      });
      return {
        slices,
        totalValue: SKILLS.length,
        centerTitle: "Overall Avg",
        centerValue: `${avgProficiency}%`,
        centerSubtitle: `${SKILLS.length} skills`,
        isInteractiveFilter: true,
      };
    }

    const slices = filteredSkills.map((skill, idx) => ({
      id: skill.name,
      label: skill.name,
      value: skill.level,
      color: SLICE_PALETTE[idx % SLICE_PALETTE.length],
      displayValue: `${skill.level}%`,
      detail: getProficiencyLabel(skill.level),
    }));
    const total = filteredSkills.reduce((acc, s) => acc + s.level, 0);
    return {
      slices,
      totalValue: total,
      centerTitle: `${CATEGORY_META[activeCategory].label} Avg`,
      centerValue: `${avgProficiency}%`,
      centerSubtitle: `${filteredSkills.length} skills`,
      isInteractiveFilter: false,
    };
  }, [activeCategory, filteredSkills, avgProficiency]);

  const handleCategoryChange = (category) => {
    setActiveCategory(category);
    setHoveredOverviewId(null);
    setHoveredSkillName(null);
  };

  const activeSliceId =
    activeCategory === "all"
      ? hoveredOverviewId
      : hoveredOverviewId ?? hoveredSkillName;

  return (
    <section
      id="skills"
      ref={sectionRef}
      className="py-24 px-4 relative bg-secondary/30"
    >
      <div className="container mx-auto max-w-5xl">
        <h2 className="text-3xl md:text-4xl font-bold mb-10 text-center">
          My <span className="text-primary">Skills</span>
        </h2>

        <div
          className="flex flex-wrap justify-center gap-3 mb-10"
          role="tablist"
          aria-label="Filter skills by category"
        >
          {CATEGORIES.map((category) => {
            const isActive = activeCategory === category;
            return (
              <button
                key={category}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => handleCategoryChange(category)}
                className={cn(
                  "px-5 py-2 rounded-full text-sm font-medium transition-all duration-300 capitalize cursor-pointer",
                  isActive
                    ? "bg-primary text-primary-foreground shadow-sm"
                    : "bg-card text-foreground/80 border border-border hover:border-primary/50 hover:text-foreground"
                )}
              >
                {category}{" "}
                <span
                  className={cn(
                    "ml-1 text-xs tabular-nums",
                    isActive
                      ? "text-primary-foreground/80"
                      : "text-foreground/50"
                  )}
                >
                  ({categoryCounts[category]})
                </span>
              </button>
            );
          })}
        </div>

        <OverviewPieChart
          slices={overviewData.slices}
          totalValue={overviewData.totalValue}
          centerTitle={overviewData.centerTitle}
          centerValue={overviewData.centerValue}
          centerSubtitle={overviewData.centerSubtitle}
          activeSliceId={activeSliceId}
          onHoverSlice={setHoveredOverviewId}
          onSelectSlice={
            overviewData.isInteractiveFilter ? handleCategoryChange : undefined
          }
          isInteractiveFilter={overviewData.isInteractiveFilter}
        />

        <div
          className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-y-8 gap-x-4 justify-items-center"
          role="tabpanel"
          aria-label={`${activeCategory} skills`}
        >
          {filteredSkills.map((skill, index) => {
            const isHighlighted =
              activeCategory === "all"
                ? hoveredOverviewId === skill.category ||
                  hoveredSkillName === skill.name
                : hoveredOverviewId === skill.name ||
                  hoveredSkillName === skill.name;

            const sliceColor =
              activeCategory === "all"
                ? CATEGORY_META[skill.category].color
                : SLICE_PALETTE[index % SLICE_PALETTE.length];

            return (
              <SkillPieChart
                key={skill.name}
                skill={skill}
                color={sliceColor}
                index={index}
                isVisible={isVisible}
                reducedMotion={reducedMotion}
                isHighlighted={isHighlighted}
                showCategory={activeCategory === "all"}
                onHover={setHoveredSkillName}
              />
            );
          })}
        </div>
      </div>
    </section>
  );
};