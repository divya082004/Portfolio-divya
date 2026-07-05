import { useEffect, useState } from 'react';

interface Star {
  id: number;
  left: string;
  top: string;
  delay: string;
  duration: string;
  size: string;
}

interface Cloud {
  id: number;
  left: string;
  top: string;
  scale: string;
  duration: string;
}

export default function AmbientBackground({ isDay }: { isDay: boolean }) {
  const [stars, setStars] = useState<Star[]>([]);
  const [clouds, setClouds] = useState<Cloud[]>([]);

  useEffect(() => {
    // Generate star coordinates once on mount
    const generatedStars: Star[] = Array.from({ length: 60 }).map((_, i) => ({
      id: i,
      left: `${Math.random() * 100}%`,
      top: `${Math.random() * 100}%`,
      delay: `${Math.random() * 4}s`,
      duration: `${3 + Math.random() * 4}s`,
      size: `${1 + Math.random() * 2}px`
    }));
    setStars(generatedStars);

    // Generate cloud coordinates once on mount
    const generatedClouds: Cloud[] = Array.from({ length: 5 }).map((_, i) => ({
      id: i,
      left: `${5 + Math.random() * 85}%`,
      top: `${5 + Math.random() * 35}%`,
      scale: `${0.6 + Math.random() * 0.8}`,
      duration: `${18 + Math.random() * 10}s`
    }));
    setClouds(generatedClouds);
  }, []);

  return (
    <div id="ambient" className="fixed inset-0 z-0 pointer-events-none overflow-hidden transition-opacity duration-1000">
      {/* Night stars */}
      {!isDay &&
        stars.map((star) => (
          <div
            key={star.id}
            className="absolute rounded-full bg-[#F7F3EC] twinkle-star"
            style={{
              left: star.left,
              top: star.top,
              width: star.size,
              height: star.size,
              animationDelay: star.delay,
              animationDuration: star.duration,
            }}
          />
        ))}

      {/* Day clouds */}
      {isDay &&
        clouds.map((cloud) => (
          <div
            key={cloud.id}
            className="absolute bg-white rounded-full opacity-60 blur-[3px] drifting-cloud"
            style={{
              left: cloud.left,
              top: cloud.top,
              width: '160px',
              height: '50px',
              transform: `scale(${cloud.scale})`,
              animationDuration: cloud.duration,
            }}
          />
        ))}
    </div>
  );
}
