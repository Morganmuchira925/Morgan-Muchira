import React, { useState } from "react";
import {
  Guitar,
  Gamepad2,
  BookOpen,
  Dumbbell,
  Camera,
  Ghost,
  Compass,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";

const HOBBIES = [
  { id: 1, name: "Chess Player", description: "Passionate chess player who enjoys strategic thinking.", icon: Gamepad2, image: "https://images.unsplash.com/photo-1529699211952-734e80c4d42b?auto=format&fit=crop&q=80&w=800" },
  { id: 2, name: "Guitarist", description: "I enjoy playing guitar and exploring music.", icon: Guitar, image: "https://images.unsplash.com/photo-1510915361894-db8b60106cb1?auto=format&fit=crop&q=80&w=400" },
  { id: 3, name: "Reading", description: "Avid reader interested in tech and fiction.", icon: BookOpen, image: "https://images.unsplash.com/photo-1512820790803-83ca734da794?auto=format&fit=crop&q=80&w=400" },
  { id: 4, name: "Fitness", description: "I enjoy hiking and working out.", icon: Dumbbell, image: "https://images.unsplash.com/photo-1517836357463-d25dfeac3438?auto=format&fit=crop&q=80&w=400" },
  { id: 5, name: "Photography", description: "Capturing moments and visual storytelling.", icon: Camera, image: "https://images.unsplash.com/photo-1516035069371-29a1b244cc32?auto=format&fit=crop&q=80&w=400" },
  { id: 6, name: "Gaming", description: "Competitive gaming and exploring immersive worlds.", icon: Ghost, image: "https://images.unsplash.com/photo-1542751371-adc38448a05e?auto=format&fit=crop&q=80&w=400" },
  { id: 7, name: "Travel", description: "Exploring new cultures and hidden gems.", icon: Compass, image: "https://images.unsplash.com/photo-1476514525535-07fb3b4ae5f1?auto=format&fit=crop&q=80&w=400" },
];

export const HobbiesSection = () => {
  const [activeIndex, setActiveIndex] = useState(0);
  const activeHobby = HOBBIES[activeIndex];
  const ActiveIcon = activeHobby.icon;

  const handleNext = () => setActiveIndex((prev) => (prev + 1) % HOBBIES.length);
  const handlePrev = () => setActiveIndex((prev) => (prev - 1 + HOBBIES.length) % HOBBIES.length);

  return (
    <section id="hobbies" className="py-24 px-4">
      <div className="container mx-auto max-w-5xl">
        <header className="mb-12 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            My <span className="text-primary">Hobbies</span>
          </h2>
          <p className="text-muted-foreground max-w-xl mx-auto">
            A few things I enjoy doing outside of coding.
          </p>
        </header>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 md:auto-rows-[12.5rem]">
          {HOBBIES.map((hobby, index) => {
            const Icon = hobby.icon;
            const isFirst = index === 0;
            const isActive = activeIndex === index;

            return (
              <React.Fragment key={hobby.id}>
                <button
                  type="button"
                  onClick={() => setActiveIndex(index)}
                  onMouseEnter={() => setActiveIndex(index)}
                  onFocus={() => setActiveIndex(index)}
                  aria-pressed={isActive}
                  className={`relative group overflow-hidden rounded-xl border cursor-pointer text-left transition-all duration-300 focus:outline-none focus-visible:ring-2 focus-visible:ring-primary
                    ${isActive ? "ring-2 ring-primary border-primary shadow-md" : "border-border hover:border-primary/50"}
                    ${isFirst ? "md:row-span-2 md:col-span-1 h-72 md:h-auto" : "h-48 md:h-auto"}`}
                >
                  <img
                    src={hobby.image}
                    alt={hobby.name}
                    loading="lazy"
                    decoding="async"
                    className="absolute inset-0 w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                  />
                  <div
                    className={`absolute inset-0 transition-colors duration-300 ${
                      isActive ? "bg-black/25" : "bg-black/50 group-hover:bg-black/30"
                    }`}
                  />

                  <div className="absolute top-3 left-3 z-10">
                    <span className="bg-background/90 text-foreground backdrop-blur-sm text-xs font-bold px-2 py-1 rounded-md shadow-xs">
                      {hobby.id}
                    </span>
                  </div>

                  <div className="absolute bottom-3 left-3 right-3 z-10 flex items-center gap-2">
                    <Icon size={18} className="text-white shrink-0" />
                    <span className="text-white font-semibold text-base truncate">
                      {hobby.name}
                    </span>
                  </div>
                </button>

                {/* MOBILE INFO: Visible on small screens directly under the active card */}
                {isActive && (
                  <div className="md:hidden bg-card rounded-xl p-5 border border-primary/25 shadow-xs text-center">
                    <h4 className="text-xs font-bold text-primary uppercase tracking-widest mb-1">
                      {hobby.name}
                    </h4>
                    <p className="text-sm text-muted-foreground italic">
                      {hobby.description}
                    </p>
                  </div>
                )}
              </React.Fragment>
            );
          })}

          {/* DESKTOP INFO: Full width at the bottom */}
          <div className="hidden md:flex md:col-span-4 md:row-start-3 bg-card/70 rounded-2xl p-8 flex-col justify-center items-center text-center border border-dashed border-border min-h-40">
            <div className="mb-3 p-2.5 rounded-full bg-primary/10 text-primary">
              <ActiveIcon size={24} />
            </div>
            <h4 className="text-xs uppercase tracking-[0.25em] text-primary font-bold mb-2">
              {activeHobby.name}
            </h4>
            <p className="text-lg text-muted-foreground italic max-w-2xl">
              {activeHobby.description}
            </p>
          </div>
        </div>

        {/* NAVIGATION ARROWS FOOTER */}
        <div className="mt-10 flex justify-center items-center gap-6">
          <button
            type="button"
            onClick={handlePrev}
            className="p-3 rounded-full border border-border bg-card hover:bg-primary hover:text-primary-foreground hover:border-primary transition-all active:scale-95 cursor-pointer"
            aria-label="Previous hobby"
          >
            <ChevronLeft size={20} />
          </button>

          <div className="flex items-center gap-2">
            {HOBBIES.map((hobby, i) => (
              <button
                key={hobby.id}
                type="button"
                onClick={() => setActiveIndex(i)}
                aria-label={`View ${hobby.name}`}
                className={`h-1.5 transition-all duration-300 rounded-full cursor-pointer ${
                  i === activeIndex ? "w-8 bg-primary" : "w-2 bg-border hover:bg-primary/50"
                }`}
              />
            ))}
          </div>

          <button
            type="button"
            onClick={handleNext}
            className="p-3 rounded-full border border-border bg-card hover:bg-primary hover:text-primary-foreground hover:border-primary transition-all active:scale-95 cursor-pointer"
            aria-label="Next hobby"
          >
            <ChevronRight size={20} />
          </button>
        </div>
      </div>
    </section>
  );
};