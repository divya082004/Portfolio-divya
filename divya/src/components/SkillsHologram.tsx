import { useEffect, useRef, useState } from 'react';
import { SKILLS } from '../data';

export default function SkillsHologram() {
  const categories = Array.from(new Set(SKILLS.map((s) => s.category)));
  const [activeCategory, setActiveCategory] = useState(categories[0]);
  const [expandedSkillName, setExpandedSkillName] = useState<string | null>(null);
  const [animate, setAnimate] = useState(false);
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        const [entry] = entries;
        if (entry.isIntersecting) {
          setAnimate(true);
          observer.disconnect(); // Only animate once
        }
      },
      { threshold: 0.1 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  const filteredSkills = SKILLS.filter((s) => s.category === activeCategory);

  return (
    <div ref={sectionRef} className="skill-panel flex flex-col gap-6">
      {/* Category Tab Bar */}
      <div className="flex flex-wrap gap-2 border-b border-[var(--card-border)] pb-4">
        {categories.map((cat) => {
          const isActive = activeCategory === cat;
          return (
            <button
              key={cat}
              onClick={() => {
                setActiveCategory(cat);
                setExpandedSkillName(null);
              }}
              className={`
                px-3 py-1.5 font-mono text-[10px] font-bold tracking-wider rounded-xs border transition-all duration-200 cursor-pointer uppercase flex items-center gap-1.5
                ${isActive 
                  ? 'bg-[var(--color-coral)] border-[var(--color-coral)] text-white shadow-[0_0_0_3px_rgba(59,130,246,0.15)]' 
                  : 'bg-[var(--card-bg)] border-[var(--card-border)] text-[var(--text-dim)] hover:text-[var(--text)] hover:border-slate-500'
                }
              `}
            >
              {isActive && (
                <span className="w-1.5 h-1.5 rounded-full bg-white animate-pulse" />
              )}
              <span>{cat}</span>
            </button>
          );
        })}
      </div>

      {/* Skills Under Active Category */}
      <div className="flex flex-col gap-4 animate-fade-in">
        {filteredSkills.map((skill) => {
          const isOpen = expandedSkillName === skill.name;

          return (
            <div
              key={skill.name}
              className="group flex flex-col border-b border-[var(--card-border)] pb-3.5 last:border-0 cursor-pointer focus:outline-none"
              onClick={() => setExpandedSkillName(isOpen ? null : skill.name)}
              onMouseEnter={() => setExpandedSkillName(skill.name)}
              onMouseLeave={() => setExpandedSkillName(null)}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  setExpandedSkillName(isOpen ? null : skill.name);
                }
              }}
              tabIndex={0}
              role="button"
              aria-expanded={isOpen}
              aria-label={`${skill.name} skill, level ${skill.pct}%. Click to toggle details.`}
            >
              {/* Top row with name, bar, percentage */}
              <div className="grid grid-cols-[130px_1fr_50px] md:grid-cols-[160px_1fr_50px] items-center gap-4">
                <span className="font-mono text-[11px] md:text-xs group-hover:text-[var(--color-coral)] transition-colors duration-200 uppercase tracking-wide font-bold truncate">
                  {skill.name}
                </span>

                {/* Progress bar track */}
                <div className="relative h-1 bg-[var(--line)] rounded-none overflow-hidden">
                  <div
                    className="h-full bg-gradient-to-r from-[var(--color-teal)] to-[var(--color-coral)] rounded-none transition-all duration-1000 ease-out"
                    style={{ width: animate ? `${skill.pct}%` : '0%' }}
                  />
                </div>

                {/* Percentage label */}
                <span className="font-mono text-[10px] md:text-xs text-right text-[var(--text-dim)] font-medium">
                  {skill.pct}%
                </span>
              </div>

              {/* Expandable blurb text */}
              <div
                className={`
                  grid transition-[grid-template-rows,opacity,margin] duration-200 ease-in-out
                  ${isOpen ? 'grid-rows-[1fr] opacity-100 mt-2' : 'grid-rows-[0fr] opacity-0'}
                `}
              >
                <div className="overflow-hidden">
                  <p className="font-mono text-[10px] md:text-[11px] leading-relaxed text-[var(--text-dim)] pl-2 border-l border-[var(--color-coral)]">
                    {skill.blurb}
                  </p>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
