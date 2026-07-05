import React, { useEffect, useState } from 'react';
import { STOPS } from '../data';

export default function RouteMap() {
  const [activeStop, setActiveStop] = useState<string>('hero');
  const [scrollPct, setScrollPct] = useState<number>(0);

  useEffect(() => {
    const handleScroll = () => {
      const doc = document.documentElement;
      const scrollTop = doc.scrollTop || document.body.scrollTop;
      const scrollHeight = (doc.scrollHeight - doc.clientHeight) || 1;
      const pct = Math.min(100, (scrollTop / scrollHeight) * 100);
      setScrollPct(pct);

      // Find which section is currently active
      let currentSection = 'hero';
      for (const stop of STOPS) {
        const el = document.getElementById(stop.id);
        if (el) {
          const rect = el.getBoundingClientRect();
          // If the top of the section is near the middle/top of the screen
          if (rect.top <= window.innerHeight * 0.4) {
            currentSection = stop.id;
          }
        }
      }
      setActiveStop(currentSection);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    // Trigger once on load
    handleScroll();

    return () => {
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  const handleStopClick = (e: React.MouseEvent<HTMLAnchorElement>, id: string) => {
    e.preventDefault();
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <>
      {/* Mobile Top Progress Bar */}
      <div 
        id="progress-mobile" 
        className="fixed top-0 left-0 h-[3px] bg-[var(--color-coral)] z-[60] transition-[width] duration-100 ease-out lg:hidden"
        style={{ width: `${scrollPct}%` }}
      />

      {/* Desktop Fixed Route Map Sidebar */}
      <nav 
        id="route" 
        className="fixed left-[28px] top-0 bottom-0 z-40 hidden lg:flex items-center pointer-events-none"
        aria-label="Section route map"
      >
        <div id="route-track" className="relative w-[2px] h-[70vh] bg-[var(--line)]">
          {/* Active Path Fill */}
          <div 
            id="route-fill" 
            className="absolute top-0 left-0 w-full bg-[var(--color-coral)] transition-all duration-100 ease-out"
            style={{ height: `${scrollPct}%` }}
          />

          {/* Stop Dots and Labels */}
          {STOPS.map((stop, i) => {
            const percentage = (i / (STOPS.length - 1)) * 100;
            const isActive = activeStop === stop.id;

            return (
              <div 
                key={stop.id}
                className="absolute left-1/2 -translate-x-1/2"
                style={{ top: `${percentage}%` }}
              >
                {/* Clickable Square Link */}
                <a
                  href={`#${stop.id}`}
                  onClick={(e) => handleStopClick(e, stop.id)}
                  className={`
                    block w-2.5 h-2.5 rounded-xs border transition-all duration-300 pointer-events-auto
                    ${isActive 
                      ? 'bg-[var(--color-coral)] border-[var(--color-coral)] shadow-[0_0_0_4px_rgba(59,130,246,0.2)]' 
                      : 'bg-[var(--bg)] border-[var(--text-dim)] hover:border-[var(--color-coral)] hover:bg-[var(--color-coral)]'
                    }
                  `}
                  aria-label={`Jump to ${stop.label}`}
                  title={stop.label}
                />

                {/* Hover Label */}
                <a
                  href={`#${stop.id}`}
                  onClick={(e) => handleStopClick(e, stop.id)}
                  className={`
                    absolute left-[20px] top-1/2 -translate-y-1/2 whitespace-nowrap font-mono text-[0.68rem] tracking-wider
                    transition-all duration-300 pointer-events-auto select-none
                    ${isActive 
                      ? 'opacity-100 translate-x-0 text-[var(--color-coral)] font-semibold' 
                      : 'opacity-0 -translate-x-2 text-[var(--text-dim)] hover:opacity-100 hover:translate-x-0 hover:text-[var(--text)]'
                    }
                  `}
                >
                  {stop.label}
                </a>
              </div>
            );
          })}
        </div>
      </nav>
    </>
  );
}
