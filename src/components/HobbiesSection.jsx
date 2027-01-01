import { useEffect, useState } from "react";
import {
  Crown,
  Guitar,
  BookOpen,
  Dumbbell,
  Camera,
  Gamepad2,
  Compass,
  ChevronLeft,
  ChevronRight,
  Pause,
  Play,
} from "lucide-react";
import { cn } from "@/lib/utils";

const AUTO_PLAY_INTERVAL = 5000;

const HOBBIES = [
  {
    id: 1,
    name: "Chess Player",
    category: "Strategy",
    description: "Passionate chess player who enjoys strategic thinking.",
    icon: Crown,
    image:
      "https://images.unsplash.com/photo-1529699211952-734e80c4d42b?auto=format&fit=crop&q=80&w=1000",
  },
  {
    id: 2,
    name: "Guitarist",
    category: "Music",
    description: "I enjoy playing guitar and exploring music.",
    icon: Guitar,
    image:
      "https://images.unsplash.com/photo-1510915361894-db8b60106cb1?auto=format&fit=crop&q=80&w=1000",
  },
  {
    id: 3,
    name: "Reading",
    category: "Literature",
    description: "Avid reader interested in tech and fiction.",
    icon: BookOpen,
    image:
      "https://images.unsplash.com/photo-1512820790803-83ca734da794?auto=format&fit=crop&q=80&w=1000",
  },
  {
    id: 4,
    name: "Fitness",
    category: "Wellness",
    description: "I enjoy hiking and working out.",
    icon: Dumbbell,
    image:
      "https://images.unsplash.com/photo-1517836357463-d25dfeac3438?auto=format&fit=crop&q=80&w=1000",
  },
  {
    id: 5,
    name: "Photography",
    category: "Visual Arts",
    description: "Capturing moments and visual storytelling.",
    icon: Camera,
    image:
      "https://images.unsplash.com/photo-1516035069371-29a1b244cc32?auto=format&fit=crop&q=80&w=1000",
  },
  {
    id: 6,
    name: "Gaming",
    category: "Interactive",
    description: "Competitive gaming and exploring immersive worlds.",
    icon: Gamepad2,
    image:
      "https://images.unsplash.com/photo-1542751371-adc38448a05e?auto=format&fit=crop&q=80&w=1000",
  },
  {
    id: 7,
    name: "Travel",
    category: "Exploration",
    description: "Exploring new cultures and hidden gems.",
    icon: Compass,
    image:
      "https://images.unsplash.com/photo-1476514525535-07fb3b4ae5f1?auto=format&fit=crop&q=80&w=1000",
  },
];

const formatIndex = (num) => String(num).padStart(2, "0");

export const HobbiesSection = () => {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(true);
  const [isHoverPaused, setIsHoverPaused] = useState(false);

  const activeHobby = HOBBIES[activeIndex];
  const ActiveIcon = activeHobby.icon;
  const isAutoAdvancing = isPlaying && !isHoverPaused;

  useEffect(() => {
    const mediaQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (mediaQuery.matches) {
      setIsPlaying(false);
    }
  }, []);

  useEffect(() => {
    if (!isAutoAdvancing) return;

    const timer = setTimeout(() => {
      setActiveIndex((prev) => (prev + 1) % HOBBIES.length);
    }, AUTO_PLAY_INTERVAL);

    return () => clearTimeout(timer);
  }, [activeIndex, isAutoAdvancing]);

  const handleNext = () =>
    setActiveIndex((prev) => (prev + 1) % HOBBIES.length);
  const handlePrev = () =>
    setActiveIndex((prev) => (prev - 1 + HOBBIES.length) % HOBBIES.length);

  const handleKeyDown = (e) => {
    if (e.key === "ArrowRight") {
      e.preventDefault();
      handleNext();
    } else if (e.key === "ArrowLeft") {
      e.preventDefault();
      handlePrev();
    }
  };

  return (
    <section id="hobbies" className="py-24 px-4 relative">
      <div className="container mx-auto max-w-5xl">
        <header className="mb-12 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            My <span className="text-primary">Hobbies</span>
          </h2>
          <p className="text-muted-foreground max-w-xl mx-auto">
            A few things I enjoy doing outside of coding.
          </p>
        </header>

        <div
          className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch"
          onKeyDown={handleKeyDown}
          onMouseEnter={() => setIsHoverPaused(true)}
          onMouseLeave={() => setIsHoverPaused(false)}
          onFocus={(e) => {
            if (e.target.matches(":focus-visible")) {
              setIsHoverPaused(true);
            }
          }}
          onBlur={(e) => {
            if (!e.currentTarget.contains(e.relatedTarget)) {
              setIsHoverPaused(false);
            }
          }}
        >
          {/* Featured Spotlight Stage */}
          <div className="lg:col-span-7 relative overflow-hidden rounded-2xl border border-border/60 bg-card shadow-lg min-h-[22rem] sm:min-h-[26rem] lg:min-h-[30rem] group">
            {/* Stacked layers for instant, flicker-free crossfade */}
            {HOBBIES.map((hobby, index) => {
              const isActive = index === activeIndex;
              return (
                <img
                  key={hobby.id}
                  src={hobby.image}
                  alt={hobby.name}
                  loading={index === 0 ? "eager" : "lazy"}
                  decoding="async"
                  aria-hidden={!isActive}
                  className={cn(
                    "absolute inset-0 w-full h-full object-cover transition-all duration-700 ease-out",
                    isActive
                      ? "opacity-100 scale-100"
                      : "opacity-0 scale-105 pointer-events-none"
                  )}
                />
              );
            })}

            {/* Readability Scrims */}
            <div
              className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/35 to-black/15 pointer-events-none"
              aria-hidden="true"
            />

            {/* Top Overlay Pills */}
            <div className="absolute top-4 left-4 right-4 z-10 flex items-center justify-between gap-2">
              <span className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-black/45 text-white text-xs font-medium backdrop-blur-md border border-white/15">
                <ActiveIcon size={14} className="text-sky-300 shrink-0" />
                {activeHobby.category}
              </span>

              <span className="px-3 py-1.5 rounded-full bg-black/45 text-white/90 text-xs font-semibold tabular-nums backdrop-blur-md border border-white/15">
                {formatIndex(activeIndex + 1)} / {formatIndex(HOBBIES.length)}
              </span>
            </div>

            {/* Bottom Content & Inline Controls */}
            <div className="absolute inset-x-0 bottom-0 z-10 p-6 sm:p-8 text-left">
              <div key={activeHobby.id} className="animate-fade-in">
                <h3 className="text-2xl sm:text-3xl font-bold text-white tracking-tight mb-2">
                  {activeHobby.name}
                </h3>
                <p className="text-sm sm:text-base text-white/85 leading-relaxed max-w-lg mb-6">
                  {activeHobby.description}
                </p>
              </div>

              <div className="flex items-center justify-between gap-4 pt-4 border-t border-white/15">
                {/* Progress Indicators */}
                <div
                  className="flex items-center gap-1.5"
                  role="tablist"
                  aria-label="Hobby slides"
                >
                  {HOBBIES.map((hobby, i) => {
                    const isActive = i === activeIndex;
                    return (
                      <button
                        key={hobby.id}
                        type="button"
                        role="tab"
                        aria-selected={isActive}
                        aria-label={`View ${hobby.name}`}
                        onClick={() => setActiveIndex(i)}
                        className={cn(
                          "h-1.5 rounded-full transition-all duration-300 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-sky-300",
                          isActive
                            ? "w-7 bg-sky-400"
                            : "w-1.5 bg-white/40 hover:bg-white/75"
                        )}
                      />
                    );
                  })}
                </div>

                {/* Auto-play & Prev / Next Controls */}
                <div className="flex items-center gap-2 shrink-0">
                  <button
                    type="button"
                    onClick={() => setIsPlaying((prev) => !prev)}
                    aria-label={
                      isPlaying ? "Pause auto-rotation" : "Resume auto-rotation"
                    }
                    aria-pressed={!isPlaying}
                    className="p-2 rounded-full bg-white/15 text-white border border-white/20 backdrop-blur-md hover:bg-primary hover:border-primary transition-all duration-200 active:scale-95 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-sky-300"
                  >
                    {isPlaying ? <Pause size={16} /> : <Play size={16} />}
                  </button>
                  <button
                    type="button"
                    onClick={handlePrev}
                    aria-label="Previous hobby"
                    className="p-2 rounded-full bg-white/15 text-white border border-white/20 backdrop-blur-md hover:bg-primary hover:border-primary transition-all duration-200 active:scale-95 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-sky-300"
                  >
                    <ChevronLeft size={18} />
                  </button>
                  <button
                    type="button"
                    onClick={handleNext}
                    aria-label="Next hobby"
                    className="p-2 rounded-full bg-white/15 text-white border border-white/20 backdrop-blur-md hover:bg-primary hover:border-primary transition-all duration-200 active:scale-95 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-sky-300"
                  >
                    <ChevronRight size={18} />
                  </button>
                </div>
              </div>
            </div>

            {/* Auto-advance Progress Bar */}
            <div
              className="absolute inset-x-0 bottom-0 h-1 bg-white/15 z-20 pointer-events-none"
              aria-hidden="true"
            >
              {isAutoAdvancing && (
                <div
                  key={activeIndex}
                  className="h-full w-full bg-sky-400 origin-left"
                  style={{
                    animation: `hobby-progress ${AUTO_PLAY_INTERVAL}ms linear forwards`,
                  }}
                />
              )}
            </div>
          </div>

          {/* Interactive Selector Rail */}
          <div
            className="lg:col-span-5 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-2.5 content-between"
            role="tablist"
            aria-label="Choose a hobby"
          >
            {HOBBIES.map((hobby, index) => {
              const Icon = hobby.icon;
              const isActive = index === activeIndex;
              const isLastOdd = index === HOBBIES.length - 1;

              return (
                <button
                  key={hobby.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveIndex(index)}
                  className={cn(
                    "group relative flex items-center gap-3.5 p-2.5 pr-4 rounded-xl border text-left transition-all duration-300 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-primary overflow-hidden",
                    isLastOdd && "sm:col-span-2 lg:col-span-1",
                    isActive
                      ? "bg-primary/10 border-primary/60 shadow-sm ring-1 ring-primary/20"
                      : "bg-card/80 border-border/60 hover:border-primary/40 hover:bg-card"
                  )}
                >
                  {/* Active Accent Indicator */}
                  <span
                    className={cn(
                      "absolute left-0 top-2.5 bottom-2.5 w-1 rounded-r-full bg-primary transition-all duration-300",
                      isActive ? "opacity-100 scale-y-100" : "opacity-0 scale-y-50"
                    )}
                    aria-hidden="true"
                  />

                  {/* Mini Thumbnail */}
                  <div className="relative w-14 h-12 rounded-lg overflow-hidden shrink-0 bg-muted ml-1">
                    <img
                      src={hobby.image}
                      alt=""
                      loading="lazy"
                      decoding="async"
                      className={cn(
                        "w-full h-full object-cover transition-transform duration-500",
                        isActive ? "scale-110" : "group-hover:scale-110"
                      )}
                    />
                  </div>

                  {/* Labels */}
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center gap-2">
                      <span
                        className={cn(
                          "font-semibold text-sm truncate transition-colors",
                          isActive
                            ? "text-primary"
                            : "text-foreground group-hover:text-primary"
                        )}
                      >
                        {hobby.name}
                      </span>
                    </div>
                    <div className="flex items-center gap-1.5 mt-0.5 text-xs text-muted-foreground">
                      <span className="tabular-nums font-medium text-foreground/50">
                        {formatIndex(index + 1)}
                      </span>
                      <span aria-hidden="true">·</span>
                      <span className="truncate">{hobby.category}</span>
                    </div>
                  </div>

                  {/* Icon Badge */}
                  <span
                    className={cn(
                      "p-2 rounded-lg shrink-0 transition-all duration-300",
                      isActive
                        ? "bg-primary text-primary-foreground shadow-xs"
                        : "bg-secondary text-muted-foreground group-hover:text-primary group-hover:bg-primary/10"
                    )}
                    aria-hidden="true"
                  >
                    <Icon size={16} />
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};
