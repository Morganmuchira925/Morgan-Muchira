import { useCallback, useEffect, useState } from "react";

const METEOR_COUNT = 6;
const MAX_STARS = 220;

const createMeteor = (id, staggerIndex = null) => {
  const fromTopEdge = Math.random() < 0.7;
  const duration = Math.random() * 2.2 + 3.4; // 3.4s – 5.6s full cycle (smooth, brisk streak)
  const delay =
    staggerIndex !== null
      ? -((staggerIndex / METEOR_COUNT) * duration)
      : 0;

  return {
    id,
    size: Math.random() * 1.4 + 1.2, // 1.2 – 2.6
    x: fromTopEdge ? Math.random() * 95 - 10 : Math.random() * 12 - 12,
    y: fromTopEdge ? Math.random() * 20 - 8 : Math.random() * 55,
    delay,
    animationDuration: duration,
  };
};

const createStars = () => {
  const count = Math.min(
    MAX_STARS,
    Math.floor((window.innerWidth * window.innerHeight) / 10000)
  );

  return Array.from({ length: count }, (_, id) => ({
    id,
    size: Math.random() * 2.5 + 1,
    x: Math.random() * 100,
    y: Math.random() * 100,
    opacity: Math.random() * 0.5 + 0.45,
    animationDuration: Math.random() * 3.5 + 2.5,
    animationDelay: -(Math.random() * 5),
  }));
};

export const StarBackground = () => {
  const [stars, setStars] = useState([]);
  const [meteors, setMeteors] = useState([]);

  useEffect(() => {
    setStars(createStars());
    setMeteors(
      Array.from({ length: METEOR_COUNT }, (_, id) => createMeteor(id, id))
    );

    let resizeTimer;
    const handleResize = () => {
      clearTimeout(resizeTimer);
      resizeTimer = setTimeout(() => {
        setStars(createStars());
      }, 150);
    };

    window.addEventListener("resize", handleResize);

    return () => {
      clearTimeout(resizeTimer);
      window.removeEventListener("resize", handleResize);
    };
  }, []);

  const handleMeteorIteration = useCallback((id) => {
    setMeteors((prev) =>
      prev.map((meteor) => (meteor.id === id ? createMeteor(id) : meteor))
    );
  }, []);

  return (
    <div
      className="fixed inset-0 overflow-hidden pointer-events-none z-0 hidden dark:block"
      aria-hidden="true"
    >
      {stars.map((star) => (
        <div
          key={star.id}
          className="star animate-pulse-subtle motion-reduce:animate-none"
          style={{
            width: `${star.size}px`,
            height: `${star.size}px`,
            left: `${star.x}%`,
            top: `${star.y}%`,
            "--star-opacity": star.opacity,
            animationDuration: `${star.animationDuration}s`,
            animationDelay: `${star.animationDelay}s`,
          }}
        />
      ))}

      {meteors.map((meteor) => (
        <div
          key={meteor.id}
          className="meteor animate-meteor motion-reduce:hidden"
          onAnimationIteration={() => handleMeteorIteration(meteor.id)}
          style={{
            width: `${meteor.size * 55}px`,
            height: `${Math.max(1.5, meteor.size * 1.1)}px`,
            left: `${meteor.x}%`,
            top: `${meteor.y}%`,
            animationDelay: `${meteor.delay}s`,
            animationDuration: `${meteor.animationDuration}s`,
          }}
        />
      ))}
    </div>
  );
};
