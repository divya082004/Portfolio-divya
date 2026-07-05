import { useState, useEffect } from 'react';
import { 
  MapPin, 
  Calendar, 
  GraduationCap, 
  Briefcase, 
  CloudSun, 
  Sparkles, 
  Code, 
  Smartphone, 
  Award, 
  Mail, 
  Phone, 
  Linkedin, 
  ExternalLink, 
  Sun, 
  Moon, 
  ArrowRight, 
  CheckCircle,
  Clock,
  BookOpen,
  HeartPulse,
  Send,
  CloudRain,
  Compass,
  ChevronDown,
  ChevronUp
} from 'lucide-react';

import { EDUCATION, PROJECTS, ACHIEVEMENTS, CONTACTS } from './data';
import AmbientBackground from './components/AmbientBackground';
import RouteMap from './components/RouteMap';
import SkillsHologram from './components/SkillsHologram';
import ResumeRoom from './components/ResumeRoom';
import UrlSafetySimulator from './components/UrlSafetySimulator';
import ThreeDProjectHologram from './components/ThreeDProjectHologram';

export default function App() {
  const [isDay, setIsDay] = useState<boolean>(false);
  const [currentTime, setCurrentTime] = useState<string>('');

  // 1. Weather Interactive Widget State (Bengaluru Weather Studio)
  const [weatherCity, setWeatherCity] = useState<'Bengaluru' | 'Mumbai' | 'Delhi'>('Bengaluru');
  const [tempUnit, setTempUnit] = useState<'C' | 'F'>('C');

  // 2. Poetry Mobile Reader State (Kavya Kanaja Poetry Deck)
  const [activePoemIndex, setActivePoemIndex] = useState<number>(0);

  // 3. Doctor Appointment State
  const [bookingStep, setBookingStep] = useState<'idle' | 'booking' | 'success'>('idle');
  const [selectedSlot, setSelectedSlot] = useState<string>('');
  const [selectedDoc, setSelectedDoc] = useState<string>('Dr. Shashi Kumar (Cardiologist)');

  // 4. Expanded project details state
  const [expandedProjects, setExpandedProjects] = useState<Record<string, boolean>>({});

  const toggleProject = (id: string) => {
    setExpandedProjects(prev => ({
      ...prev,
      [id]: !prev[id]
    }));
  };

  // Update current Bengaluru local time live
  useEffect(() => {
    const updateTime = () => {
      const now = new Date();
      // Format to Bengaluru (UTC+5.30)
      const options: Intl.DateTimeFormatOptions = {
        timeZone: 'Asia/Kolkata',
        hour: '2-digit',
        minute: '2-digit',
        second: '2-digit',
        hour12: true,
      };
      setCurrentTime(now.toLocaleTimeString('en-US', options));
    };

    updateTime();
    const interval = setInterval(updateTime, 1000);
    return () => clearInterval(interval);
  }, []);

  // Sync isDay to body element class
  useEffect(() => {
    const htmlEl = document.documentElement;
    if (isDay) {
      htmlEl.classList.add('day');
    } else {
      htmlEl.classList.remove('day');
    }
  }, [isDay]);

  const poems = [
    {
      title: "ಹೊಸ ಬಾಳು (New Life)",
      author: "ಕುವೆಂಪು (Kuvempu)",
      verses: [
        "ನೇಸರ ನಗುತಿಹನು ಬಾನಿನಲಿ,",
        "ಹೊಸ ಬೆಳಕನು ಚೆಲ್ಲುತ ಜಗದಲಿ.",
        "ಚಿಲಿಪಿಲಿ ಹಕ್ಕಿಗಳ ಹಾಡಿನಲಿ,",
        "ಹೊಸ ಚೈತನ್ಯವು ಮೂಡಲಿ ಮನದಲಿ!"
      ]
    },
    {
      title: "ಮಂಕುತಿಮ್ಮನ ಕಗ್ಗ (Kagga Excerpt)",
      author: "ಡಿ.ವಿ. ಗುಂಡಪ್ಪ (D.V.G.)",
      verses: [
        "ಬದುಕು ಜಟಕಾಬಂಡಿ, ವಿಧಿ ಅದರ ಸಾಹೇಬ,",
        "ಕುದುರೆ ನೀನ್, ಹೇಳಿದತ್ತ ಪಯಣಿಗರು.",
        "ಮದುವೆಗೋ ಮೂಂಜಿಗೋ ಪಯಣ ಸಾಗಲಿ,",
        "ಬಿದ್ದುಹೋಗದಿರು ಮಂಕುತಿಮ್ಮ!"
      ]
    }
  ];

  const weatherData = {
    Bengaluru: { tempC: 28, tempF: 82.4, condition: 'Scattered Clouds', wind: '12 km/h', humidity: '55%' },
    Mumbai: { tempC: 32, tempF: 89.6, condition: 'Warm & Humid', wind: '18 km/h', humidity: '78%' },
    Delhi: { tempC: 35, tempF: 95.0, condition: 'Sunny & Hazy', wind: '8 km/h', humidity: '30%' }
  };

  const bookingSlots = [
    "09:30 AM", "10:15 AM", "11:00 AM", "02:30 PM", "03:15 PM"
  ];

  return (
    <div className="relative min-h-screen selection:bg-[var(--color-coral)] selection:text-white transition-colors duration-1000">
      {/* Dynamic Backdrops */}
      <AmbientBackground isDay={isDay} />

      {/* Sidebar Route Map Guide */}
      <RouteMap />

      {/* Header Topbar */}
      <header id="topbar" className="fixed top-0 left-0 right-0 z-50 h-14 border-b border-[var(--card-border)] bg-[var(--bg-panel)]/90 backdrop-blur-md flex items-center justify-between px-6 md:px-12">
        <div className="brand flex items-center gap-3">
          <div className="w-5 h-5 bg-[var(--color-coral)] rounded-xs flex items-center justify-center shrink-0">
            <div className="w-2 h-2 bg-[var(--bg-panel)] rounded-2xs"></div>
          </div>
          <span className="font-mono font-bold text-xs md:text-sm tracking-wider text-[var(--text)] uppercase">
            DIVYA S // WORKSPACE
          </span>
          <span className="hidden lg:inline-flex items-center gap-1.5 font-mono text-[10px] text-[var(--text-dim)] border border-[var(--card-border)] px-2 py-0.5 rounded-xs bg-[var(--bg)]">
            <span className="w-1.5 h-1.5 rounded-full bg-[var(--color-teal)] animate-pulse"></span>
            <span>SYSTEM STATE: ACTIVE</span>
          </span>
        </div>
        
        <div className="flex items-center gap-4">
          <div className="hidden md:flex items-center gap-3 font-mono text-[10px] text-[var(--text-dim)] tracking-widest border-r border-[var(--card-border)] pr-4">
            <span className="text-[var(--color-teal)]">NOMINAL</span>
            <span>//</span>
            <span>UTC+5:30</span>
          </div>
          <button 
            id="daynight" 
            onClick={() => setIsDay(!isDay)}
            className="h-8 px-3 border border-[var(--card-border)] bg-[var(--bg)] text-[var(--text)] rounded-sm text-[10px] font-mono tracking-wider cursor-pointer flex items-center gap-2 hover:bg-[var(--card-border)] transition-all duration-200"
            aria-label="Toggle day and night mode"
          >
            {isDay ? <Sun size={12} className="text-[var(--color-coral)]" /> : <Moon size={12} className="text-[var(--color-gold)]" />}
            <span>{isDay ? 'DAYLIGHT' : 'NIGHTSHIFT'}</span>
          </button>
        </div>
      </header>

      {/* Main Grid Content */}
      <main className="relative z-10 px-6 sm:px-12 md:pl-28 lg:pl-36 md:pr-12 max-w-[1280px] mx-auto pt-24 pb-32">
        
        {/* SECTION 1: HERO */}
        <section id="hero" className="min-h-[80vh] flex flex-col justify-center py-8 relative">
          <div className="max-w-3xl">
            <span className="eyebrow inline-flex items-center gap-2">
              <Compass size={12} className="animate-spin-slow text-[var(--color-coral)]" />
              <span>Stop 01 — Creative Workspace</span>
            </span>
            <h1 className="text-5xl sm:text-6xl lg:text-7xl tracking-tight text-[var(--text)] font-extrabold mb-4 leading-none">
              Divya S
            </h1>
            
            <div className="flex flex-wrap gap-2 mb-6">
              <span className="role-chip">
                UX/UI Designer
              </span>
              <span className="role-chip text-[var(--color-coral)] border-[var(--color-coral)]/40 bg-[var(--color-coral)]/5">
                Front-End Developer
              </span>
              <span className="role-chip">
                Product Designer
              </span>
            </div>

            <p className="font-sans text-sm md:text-base text-[var(--text-dim)] leading-relaxed max-w-2xl mb-8">
              A Computer Science and Design graduate from Bengaluru who bridges the gap between Figma mockups and working client-side code. I specialize in designing beautiful, human-centric layouts and turning them into responsive frontend interfaces.
            </p>

            <div className="flex flex-wrap gap-3">
              <a 
                href="#resume" 
                className="btn-primary"
              >
                <span>Preview resume</span>
                <ArrowRight size={14} />
              </a>
              <a 
                href="#contact" 
                className="btn-ghost"
              >
                <span>Get in touch</span>
              </a>
            </div>
          </div>

          <div className="absolute bottom-6 left-0 flex flex-wrap gap-4 items-center font-mono text-[0.68rem] text-[var(--text-dim)]">
            <span className="flex items-center gap-1">
              <MapPin size={12} className="text-[var(--color-coral)]" />
              <span>12.9716° N, 77.5946° E — BENGALURU</span>
            </span>
            <span className="hidden sm:inline text-[var(--card-border)]">|</span>
            <span className="flex items-center gap-1">
              <Clock size={12} className="text-[var(--color-teal)]" />
              <span>LOCAL TIME: {currentTime || 'Updating...'}</span>
            </span>
          </div>
        </section>

        {/* SECTION 2: LEARNING HUB */}
        <section id="learning" className="py-12 border-t border-[var(--card-border)]">
          <span className="eyebrow">Stop 02 — Learning Hub</span>
          <h2 className="text-2xl md:text-3xl text-[var(--text)] mb-8 font-bold">
            Education &amp; Academic Milestones
          </h2>

          <div className="relative border-l border-[var(--line)] pl-8 ml-2 flex flex-col gap-10">
            {EDUCATION.map((edu, idx) => (
              <div key={idx} className="relative group">
                {/* Square Node Dot */}
                <div className="absolute -left-[37px] top-1.5 w-4 h-4 bg-[var(--bg)] border border-[var(--color-teal)] group-hover:border-[var(--color-coral)] transition-all duration-200 flex items-center justify-center">
                  <div className="w-1.5 h-1.5 bg-[var(--color-coral)] rounded-2xs" />
                </div>

                <span className="font-mono text-[10px] text-[var(--color-coral)] font-bold tracking-wider uppercase block mb-1">
                  {edu.year}
                </span>
                <h3 className="text-lg md:text-xl text-[var(--text)] font-semibold mb-1 leading-snug">
                  {edu.title}
                </h3>
                <h4 className="text-xs text-[var(--color-teal)] font-mono mb-2 tracking-wider">
                  {edu.institution}
                </h4>
                <p className="font-sans text-xs md:text-sm text-[var(--text-dim)] leading-relaxed max-w-3xl">
                  {edu.description}
                </p>
                {edu.gpa && (
                  <div className="mt-3.5 inline-flex items-center gap-2 text-[10px] font-mono text-[var(--text)] bg-[var(--card-bg)] border border-[var(--card-border)] px-2.5 py-1 rounded-sm">
                    <CheckCircle size={10} className="text-[var(--color-teal)]" />
                    <span>CGPA ACHIEVEMENT: {edu.gpa}</span>
                  </div>
                )}

                {edu.year === 'Internship' && (
                  <div className="mt-5 grid grid-cols-1 md:grid-cols-2 gap-6 bg-[var(--card-bg)] border border-[var(--card-border)] p-5 rounded-sm">
                    <div>
                      <h4 className="font-mono text-[10px] text-[var(--color-teal)] font-bold uppercase tracking-wider mb-3">
                        Key Responsibilities &amp; Work
                      </h4>
                      <ul className="space-y-2 text-xs text-[var(--text-dim)]">
                        {edu.responsibilities?.map((resp, rIdx) => (
                          <li key={rIdx} className="flex items-start gap-2">
                            <span className="text-[var(--color-coral)] font-bold mt-0.5">•</span>
                            <span>{resp}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="flex flex-col gap-4">
                      <div>
                        <h4 className="font-mono text-[10px] text-[var(--color-teal)] font-bold uppercase tracking-wider mb-2">
                          Key Learning Outcomes
                        </h4>
                        <ul className="space-y-1.5 text-xs text-[var(--text-dim)]">
                          {edu.learningOutcomes?.map((out, oIdx) => (
                            <li key={oIdx} className="flex items-start gap-2">
                              <span className="text-[var(--color-coral)] font-bold mt-0.5">✓</span>
                              <span>{out}</span>
                            </li>
                          ))}
                        </ul>
                      </div>

                      {edu.technologies && (
                        <div>
                          <h4 className="font-mono text-[10px] text-[var(--color-teal)] font-bold uppercase tracking-wider mb-2">
                            Technologies Mastered
                          </h4>
                          <div className="flex flex-wrap gap-1.5">
                            {edu.technologies.map((tech, tIdx) => (
                              <span key={tIdx} className="text-[9px] font-mono border border-[var(--color-teal)]/25 bg-[var(--color-teal)]/5 px-2 py-0.5 rounded-sm text-[var(--color-teal)] uppercase tracking-wide font-bold">
                                {tech}
                              </span>
                            ))}
                          </div>
                        </div>
                      )}

                      {edu.skillsGained && (
                        <div>
                          <h4 className="font-mono text-[10px] text-[var(--color-teal)] font-bold uppercase tracking-wider mb-2">
                            Skills Gained
                          </h4>
                          <div className="flex flex-wrap gap-1.5">
                            {edu.skillsGained.map((skill, sIdx) => (
                              <span key={sIdx} className="text-[9px] font-mono border border-[var(--card-border)] bg-[var(--bg)] px-2 py-0.5 rounded-sm text-[var(--text-dim)] uppercase tracking-wide">
                                {skill}
                              </span>
                            ))}
                          </div>
                        </div>
                      )}
                    </div>
                  </div>
                )}
              </div>
            ))}
          </div>
        </section>

        {/* SECTION 3: 3D HOLOGRAM DECK */}
        <section id="hologram" className="py-12 border-t border-[var(--card-border)]">
          <span className="eyebrow">Stop 03 — 3D Hologram Deck</span>
          <div className="mb-4">
            <ThreeDProjectHologram />
          </div>
        </section>

        {/* SECTION 4: FRONTEND STUDIO */}
        <section id="frontend" className="py-12 border-t border-[var(--card-border)]">
          <span className="eyebrow">Stop 04 — Frontend Studio</span>
          <h2 className="text-2xl md:text-3xl text-[var(--text)] mb-4 font-bold">
            Web Interfaces
          </h2>
          <p className="font-sans text-xs md:text-sm text-[var(--text-dim)] max-w-2xl leading-relaxed mb-8">
            Responsive web designs created with clean architecture, semantic structures, and live data API bindings. Click on mockups to try the live client simulators.
          </p>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            
            {/* Project 1: Weather Forecast Website */}
            <div className="bg-[var(--card-bg)] border border-[var(--card-border)] rounded-sm p-5 md:p-6 flex flex-col justify-between hover:border-[var(--color-coral)]/40 transition-colors duration-300">
              <div>
                <div className="flex items-center justify-between mb-3.5">
                  <span className="font-mono text-[10px] text-[var(--text-dim)] font-bold tracking-wider">01 // RESPONSIVE CLIENT</span>
                  <CloudSun size={16} className="text-[var(--color-coral)]" />
                </div>
                <h3 className="text-xl text-[var(--text)] font-bold mb-2">Weather Forecast Website</h3>
                <p className="text-xs text-[var(--text-dim)] leading-relaxed mb-4">
                  Pulls active data conditions from the OpenWeather API. Delivers real-time information with fluid responsive layouts. Try switching cities in the active mockup.
                </p>
                <div className="flex flex-wrap gap-1.5 mb-6">
                  {['HTML', 'CSS', 'JavaScript', 'OpenWeather API'].map(tag => (
                    <span key={tag} className="text-[9px] font-mono border border-[var(--card-border)] bg-[var(--bg)] px-2 py-0.5 rounded-sm text-[var(--text-dim)] uppercase tracking-wide">
                      {tag}
                    </span>
                  ))}
                </div>
              </div>

              {/* Live Interactive Weather Simulator */}
              <div className="bg-[var(--bg-panel)] border border-[var(--card-border)] rounded-sm p-4">
                <div className="flex items-center justify-between border-b border-[var(--line)] pb-2 mb-2.5">
                  <div className="flex items-center gap-2">
                    <CloudRain className="text-[var(--color-teal)] animate-pulse" size={14} />
                    <span className="font-mono text-[9px] font-bold tracking-wider">LIVE_API_WIDGET.JS</span>
                  </div>
                  <div className="flex gap-1 text-[9px] font-mono">
                    <button 
                      onClick={() => setTempUnit('C')} 
                      className={`px-1.5 py-0.5 rounded-xs cursor-pointer ${tempUnit === 'C' ? 'bg-[var(--color-coral)] text-white' : 'bg-[var(--card-bg)] text-[var(--text-dim)]'}`}
                    >
                      °C
                    </button>
                    <button 
                      onClick={() => setTempUnit('F')} 
                      className={`px-1.5 py-0.5 rounded-xs cursor-pointer ${tempUnit === 'F' ? 'bg-[var(--color-coral)] text-white' : 'bg-[var(--card-bg)] text-[var(--text-dim)]'}`}
                    >
                      °F
                    </button>
                  </div>
                </div>

                <div className="flex items-center justify-between mb-3">
                  <div>
                    <h4 className="font-mono text-xs font-bold text-[var(--text)] tracking-wider">{weatherCity.toUpperCase()}</h4>
                    <p className="text-[10px] text-[var(--text-dim)]">{weatherData[weatherCity].condition.toUpperCase()}</p>
                  </div>
                  <div className="text-2xl font-mono font-bold text-[var(--color-coral)]">
                    {tempUnit === 'C' ? `${weatherData[weatherCity].tempC}°C` : `${weatherData[weatherCity].tempF}°F`}
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-2 text-[9px] font-mono text-[var(--text-dim)] border-t border-[var(--line)] pt-2.5">
                  <div>WIND: {weatherData[weatherCity].wind.toUpperCase()}</div>
                  <div className="text-right">HUMIDITY: {weatherData[weatherCity].humidity}</div>
                </div>

                <div className="mt-3.5 flex gap-1.5 justify-center">
                  {(['Bengaluru', 'Mumbai', 'Delhi'] as const).map(city => (
                    <button
                      key={city}
                      onClick={() => setWeatherCity(city)}
                      className={`text-[9px] font-mono px-2 py-0.5 border rounded-sm cursor-pointer transition-colors ${weatherCity === city ? 'border-[var(--color-coral)] text-[var(--color-coral)] bg-[var(--color-coral)]/5 font-bold' : 'border-[var(--card-border)] text-[var(--text-dim)] hover:text-[var(--text)]'}`}
                    >
                      {city.toUpperCase()}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* Project 2: ReadSphere */}
            <div className="bg-[var(--card-bg)] border border-[var(--card-border)] rounded-sm p-5 md:p-6 flex flex-col justify-between hover:border-[var(--color-coral)]/40 transition-colors duration-300">
              <div>
                <div className="flex items-center justify-between mb-3.5">
                  <span className="font-mono text-[10px] text-[var(--text-dim)] font-bold tracking-wider">02 // ECOSYSTEM WEB APP</span>
                  <BookOpen size={16} className="text-[var(--color-teal)]" />
                </div>
                <h3 className="text-xl text-[var(--text)] font-bold mb-2">ReadSphere Portal</h3>
                <p className="text-xs text-[var(--text-dim)] leading-relaxed mb-4">
                  An immersive online reader and books catalog hub. Mapped visually in Figma to test the scroll pathways, then hand-coded to preserve typographic spacing.
                </p>
                <div className="flex flex-wrap gap-1.5 mb-6">
                  {['HTML', 'CSS', 'JavaScript', 'Figma', 'UX Research'].map(tag => (
                    <span key={tag} className="text-[9px] font-mono border border-[var(--card-border)] bg-[var(--bg)] px-2 py-0.5 rounded-sm text-[var(--text-dim)] uppercase tracking-wide">
                      {tag}
                    </span>
                  ))}
                </div>
              </div>

              {/* Simulated Book Slider */}
              <div className="bg-[var(--bg-panel)] border border-[var(--card-border)] rounded-sm p-4 flex flex-col gap-2.5">
                <div className="flex justify-between items-center text-[9px] font-mono text-[var(--text-dim)] border-b border-[var(--line)] pb-2">
                  <span>READSPHERE_BOOKSHELF.HTML</span>
                  <span className="text-[var(--color-teal)] flex items-center gap-1">
                    <span className="w-1 h-1 rounded-full bg-[var(--color-teal)] animate-ping"></span>
                    <span>NOMINAL</span>
                  </span>
                </div>
                <div className="flex gap-3 items-center p-2 rounded-xs bg-[var(--card-bg)] border border-[var(--card-border)]">
                  <div className="w-10 h-14 bg-gradient-to-br from-[var(--color-teal)] to-[var(--color-coral)] rounded-xs shadow flex items-center justify-center font-mono text-white font-bold text-[8px] p-1 text-center">
                    C++ CORE
                  </div>
                  <div className="flex-1">
                    <h4 className="font-mono text-[10px] text-[var(--text)] font-bold uppercase tracking-wider">C++ Design Principles</h4>
                    <p className="text-[8px] text-[var(--text-dim)] font-mono">BY D. S. SHANKAR</p>
                    <div className="w-full bg-[var(--line)] h-1 mt-1.5 overflow-hidden">
                      <div className="bg-[var(--color-teal)] h-full w-[78%]" />
                    </div>
                  </div>
                  <span className="font-mono text-[9px] text-[var(--text-dim)] shrink-0">78% READ</span>
                </div>
                <div className="text-center">
                  <span className="text-[8px] font-mono text-[var(--text-dim)] uppercase tracking-wider">Mock shelf: 24 other resources compiled</span>
                </div>
              </div>
            </div>

          </div>
        </section>

        {/* SECTION 5: DESIGN STUDIO */}
        <section id="design" className="py-12 border-t border-[var(--card-border)]">
          <span className="eyebrow">Stop 05 — Design Studio</span>
          <h2 className="text-2xl md:text-3xl text-[var(--text)] mb-4 font-bold">
            UX/UI Design Ecosystems
          </h2>
          <p className="font-sans text-xs md:text-sm text-[var(--text-dim)] max-w-2xl leading-relaxed mb-8">
            Translating complex consumer paths into wireframes and design systems. This section demonstrates prototype mechanics formulated in Figma.
          </p>

          <div className="bg-[var(--card-bg)] border border-[var(--card-border)] rounded-sm p-5 md:p-8 hover:border-[var(--color-coral)]/40 transition-colors duration-300">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
              <div>
                <span className="font-mono text-[10px] text-[var(--color-coral)] font-bold tracking-widest block mb-1">
                  CASE STUDY DESIGN
                </span>
                <h3 className="text-xl md:text-2xl text-[var(--text)] font-bold mb-3">
                  Online Doctor Appointment Application
                </h3>
                <p className="text-xs md:text-sm text-[var(--text-dim)] leading-relaxed mb-4">
                  A high-fidelity booking workflow designed entirely in Figma. Created specific states for Doctor Discovery, Calendar scheduling, and slot configurations to eliminate patient friction.
                </p>

                <div className="space-y-3 mb-6">
                  <div className="flex items-start gap-2.5">
                    <CheckCircle size={14} className="text-[var(--color-teal)] mt-0.5 shrink-0" />
                    <p className="text-xs text-[var(--text-dim)]">
                      <strong>Wireframes &amp; Flows:</strong> Analyzed medical steps to streamline scheduling into 3 direct clicks.
                    </p>
                  </div>
                  <div className="flex items-start gap-2.5">
                    <CheckCircle size={14} className="text-[var(--color-teal)] mt-0.5 shrink-0" />
                    <p className="text-xs text-[var(--text-dim)]">
                      <strong>Visual System:</strong> Clean highlights optimized for maximum readability and visual focus.
                    </p>
                  </div>
                </div>

                <div className="flex flex-wrap gap-1.5">
                  {['Figma', 'Wireframing', 'Prototyping', 'User Flows', 'UI Systems'].map(tag => (
                    <span key={tag} className="text-[9px] font-mono border border-[var(--card-border)] bg-[var(--bg)] px-2 py-0.5 rounded-sm text-[var(--text-dim)] uppercase tracking-wide">
                      {tag}
                    </span>
                  ))}
                </div>
              </div>

              {/* Interactive Doctor Slot Booking Simulator */}
              <div className="bg-[var(--bg-panel)] border border-[var(--card-border)] rounded-sm p-4 md:p-5 flex flex-col gap-3 relative">
                <div className="flex items-center gap-2 border-b border-[var(--line)] pb-2 text-[10px] font-mono text-[var(--text-dim)]">
                  <HeartPulse className="text-[var(--color-coral)] animate-pulse" size={14} />
                  <span>INTERACTIVE BOOKING PROTOTYPE</span>
                </div>

                {bookingStep === 'idle' && (
                  <div className="flex flex-col gap-3.5">
                    <div>
                      <label className="block text-[9px] font-mono text-[var(--text-dim)] uppercase mb-1">Select Doctor</label>
                      <select 
                        value={selectedDoc} 
                        onChange={(e) => setSelectedDoc(e.target.value)}
                        className="w-full bg-[var(--bg)] text-[var(--text)] border border-[var(--card-border)] rounded-sm p-2 text-xs focus:ring-1 focus:ring-[var(--coral)] outline-none"
                      >
                        <option>Dr. Shashi Kumar (Cardiologist)</option>
                        <option>Dr. Divya S (Pediatrician)</option>
                        <option>Dr. Anil Gowda (Neurologist)</option>
                      </select>
                    </div>

                    <div>
                      <label className="block text-[9px] font-mono text-[var(--text-dim)] uppercase mb-1">Available Slots (Today)</label>
                      <div className="grid grid-cols-2 sm:grid-cols-3 gap-1.5">
                        {bookingSlots.map(slot => (
                          <button
                            key={slot}
                            onClick={() => setSelectedSlot(slot)}
                            className={`text-[10px] font-mono py-1.5 border rounded-sm transition-all cursor-pointer ${selectedSlot === slot ? 'bg-[var(--color-coral)] text-white border-[var(--color-coral)]' : 'bg-[var(--bg)] border-[var(--card-border)] text-[var(--text-dim)] hover:border-[var(--text)]'}`}
                          >
                            {slot}
                          </button>
                        ))}
                      </div>
                    </div>

                    <button
                      onClick={() => selectedSlot && setBookingStep('success')}
                      disabled={!selectedSlot}
                      className={`w-full py-2 rounded-sm font-mono text-[10px] font-bold tracking-widest cursor-pointer transition-colors ${selectedSlot ? 'bg-[var(--color-teal)] text-white hover:bg-[var(--color-teal)]/90' : 'bg-[var(--card-border)] text-gray-500 cursor-not-allowed'}`}
                    >
                      CONFIRM APPOINTMENT
                    </button>
                  </div>
                )}

                {bookingStep === 'success' && (
                  <div className="text-center py-4 flex flex-col items-center justify-center gap-2.5">
                    <div className="w-10 h-10 bg-green-500/10 text-green-500 rounded-sm flex items-center justify-center mb-1">
                      <CheckCircle size={20} />
                    </div>
                    <h4 className="font-mono text-xs font-bold text-green-500 uppercase tracking-widest">Booking Confirmed!</h4>
                    <p className="text-[10px] text-[var(--text-dim)] max-w-xs leading-relaxed">
                      Your slot with <strong>{selectedDoc}</strong> at <strong>{selectedSlot}</strong> has been registered.
                    </p>
                    <button
                      onClick={() => { setBookingStep('idle'); setSelectedSlot(''); }}
                      className="mt-2 text-[10px] font-mono text-[var(--color-coral)] hover:underline cursor-pointer uppercase tracking-wider"
                    >
                      Book another slot
                    </button>
                  </div>
                )}
              </div>
            </div>
          </div>
        </section>

        {/* SECTION 6: MOBILE APP STUDIO */}
        <section id="mobile" className="py-12 border-t border-[var(--card-border)]">
          <span className="eyebrow">Stop 06 — Mobile App Studio</span>
          <h2 className="text-2xl md:text-3xl text-[var(--text)] mb-4 font-bold">
            Native Mobile Creations
          </h2>
          <p className="font-sans text-xs md:text-sm text-[var(--text-dim)] max-w-2xl leading-relaxed mb-8">
            Formulating elegant user interfaces tailored for pocket devices. Designed visually and structured using Kotlin and Jetpack Compose.
          </p>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            
            {/* Native App: Kavya Kanaja */}
            <div className="bg-[var(--card-bg)] border border-[var(--card-border)] rounded-sm p-5 md:p-6 flex flex-col justify-between hover:border-[var(--color-coral)]/40 transition-colors duration-300">
              <div>
                <div className="flex items-center justify-between mb-3.5">
                  <span className="font-mono text-[10px] text-[var(--text-dim)] font-bold tracking-wider">01 // NATIVE ANDROID BUILD</span>
                  <Smartphone size={16} className="text-[var(--color-coral)]" />
                </div>
                <h3 className="text-xl text-[var(--text)] font-bold mb-2">Kavya Kanaja Poetry App</h3>
                <p className="text-xs text-[var(--text-dim)] leading-relaxed mb-4">
                  A high-fidelity Kannada poetry reading platform built natively with Kotlin and Jetpack Compose. Incorporates Material Design 3 guidelines for elegant cultural interfaces.
                </p>
                <div className="flex flex-wrap gap-1.5 mb-6">
                  {['Kotlin', 'Jetpack Compose', 'Material 3', 'Figma', 'Android Studio'].map(tag => (
                    <span key={tag} className="text-[9px] font-mono border border-[var(--card-border)] bg-[var(--bg)] px-2 py-0.5 rounded-sm text-[var(--text-dim)] uppercase tracking-wide">
                      {tag}
                    </span>
                  ))}
                </div>
              </div>

              {/* Interactive Phone Frame Reader */}
              <div className="relative mx-auto w-full max-w-[280px] bg-[#1E293B] p-3 rounded-[32px] border-4 border-slate-700 shadow-xl overflow-hidden aspect-[9/16]">
                {/* Speaker pill */}
                <div className="absolute top-1.5 left-1/2 -translate-x-1/2 w-16 h-3 bg-slate-900 rounded-full z-20" />
                
                {/* Screen container */}
                <div className="w-full h-full bg-[#121A2E] rounded-[24px] p-4 flex flex-col justify-between text-slate-100 font-sans select-none relative z-10">
                  <div className="mt-2 text-center">
                    <span className="text-[0.55rem] font-mono tracking-widest text-[var(--color-coral)] block">ಕಾವ್ಯ ಕಣಜ</span>
                    <h4 className="text-sm font-serif font-bold text-white mt-1">{poems[activePoemIndex].title}</h4>
                    <p className="text-[0.55rem] text-[var(--color-teal)] font-mono">{poems[activePoemIndex].author}</p>
                  </div>

                  {/* Poem Verses */}
                  <div className="my-auto py-4 text-center">
                    {poems[activePoemIndex].verses.map((verse, i) => (
                      <p key={i} className="text-[0.7rem] md:text-xs my-1.5 font-serif text-slate-300 leading-relaxed">
                        {verse}
                      </p>
                    ))}
                  </div>

                  {/* Navigation Inside Device */}
                  <div className="flex flex-col gap-1.5 border-t border-slate-800 pt-2.5">
                    <button
                      onClick={() => setActivePoemIndex((prev) => (prev === 0 ? 1 : 0))}
                      className="w-full bg-[var(--color-coral)] text-white font-mono text-[9px] py-1.5 rounded-sm cursor-pointer hover:bg-[var(--color-coral)]/90 tracking-wider uppercase"
                    >
                      SWITCH POEM
                    </button>
                    <span className="text-[7px] font-mono text-center text-slate-500">KOTLIN / COMPOSE M3 UI</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Native App: Doctor Booking Mobile App */}
            <div className="bg-[var(--card-bg)] border border-[var(--card-border)] rounded-sm p-5 md:p-6 flex flex-col justify-between hover:border-[var(--color-coral)]/40 transition-colors duration-300">
              <div>
                <div className="flex items-center justify-between mb-3.5">
                  <span className="font-mono text-[10px] text-[var(--text-dim)] font-bold tracking-wider">02 // MEDICAL BOOKING SYSTEM</span>
                  <Smartphone size={16} className="text-[var(--color-teal)]" />
                </div>
                <h3 className="text-xl text-[var(--text)] font-bold mb-2">Online Doctor Appointment App</h3>
                <p className="text-xs text-[var(--text-dim)] leading-relaxed mb-4">
                  Seamless doctor booking concept transferred from Figma UX models directly to mobile layouts. Provides crisp screen transitions, profile cards, and clean calendars.
                </p>
                <div className="flex flex-wrap gap-1.5 mb-6">
                  {['Figma', 'UI Design', 'Material Design', 'Mobile Interactions'].map(tag => (
                    <span key={tag} className="text-[9px] font-mono border border-[var(--card-border)] bg-[var(--bg)] px-2.5 py-1 rounded-sm text-[var(--text-dim)] uppercase tracking-wide">
                      {tag}
                    </span>
                  ))}
                </div>
              </div>

              {/* Interactive Phone Frame Doctor Preview */}
              <div className="relative mx-auto w-full max-w-[280px] bg-[#1E293B] p-3 rounded-[32px] border-4 border-slate-700 shadow-xl overflow-hidden aspect-[9/16]">
                <div className="absolute top-1.5 left-1/2 -translate-x-1/2 w-16 h-3 bg-slate-900 rounded-full z-20" />
                
                <div className="w-full h-full bg-slate-900 rounded-[24px] p-4 flex flex-col justify-between text-slate-100 font-sans select-none">
                  <div className="mt-2 flex items-center justify-between">
                    <span className="text-[0.55rem] font-mono text-[var(--color-teal)] uppercase">FIND DOCTOR</span>
                    <span className="w-1.5 h-1.5 rounded-full bg-green-500" />
                  </div>

                  <div className="bg-slate-800/80 p-3 rounded-sm border border-slate-700 my-auto text-center">
                    <div className="w-8 h-8 bg-[var(--color-coral)] rounded-sm mx-auto mb-2 flex items-center justify-center font-bold font-mono text-white text-xs">
                      DR
                    </div>
                    <h4 className="text-xs font-mono font-bold text-white uppercase tracking-wider">Dr. Shashi Kumar</h4>
                    <p className="text-[8px] text-[var(--text-dim)] font-mono uppercase">Senior Cardiologist</p>
                    <p className="text-[8px] text-slate-400 mt-2">Specialist in pediatric heart consultation &amp; surgical therapeutics.</p>
                  </div>

                  <div className="border-t border-slate-800 pt-2.5 text-center flex flex-col gap-1">
                    <a
                      href="#design"
                      className="block w-full bg-slate-700 text-white font-mono text-[9px] py-1.5 rounded-sm cursor-pointer hover:bg-slate-600 tracking-wider uppercase"
                    >
                      TRY SLOT BOOKER
                    </a>
                    <span className="text-[7px] font-mono text-slate-500">FIGMA PRODUCTION EXPORT</span>
                  </div>
                </div>
              </div>
            </div>

          </div>
        </section>

        {/* SECTION 7: INNOVATION LAB */}
        <section id="innovation" className="py-12 border-t border-[var(--card-border)]">
          <span className="eyebrow">Stop 07 — Innovation Lab</span>
          <h2 className="text-2xl md:text-3xl text-[var(--text)] mb-8 font-bold">
            Intelligent Features &amp; Data Models
          </h2>

          <div className="flex flex-col gap-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="bg-[var(--card-bg)] border border-[var(--card-border)] rounded-sm p-5 hover:border-[var(--color-coral)]/40 transition-colors duration-300">
                <span className="font-mono text-[10px] text-[var(--color-coral)] font-bold uppercase block mb-1.5 tracking-wider">
                  Generative AI Integration
                </span>
                <h3 className="text-lg text-[var(--text)] font-bold mb-2">Generative AI in Android</h3>
                <p className="font-sans text-xs text-[var(--text-dim)] leading-relaxed">
                  During the Mind Matrix internship, generative AI systems were researched and integrated into Android UI components. Built with Google AI Studio APIs, allowing structured prompts and prompt chains to process text data dynamically inside Jetpack Compose apps.
                </p>
              </div>

              <div className="bg-[var(--card-bg)] border border-[var(--card-border)] rounded-sm p-5 hover:border-[var(--color-coral)]/40 transition-colors duration-300">
                <span className="font-mono text-[10px] text-[var(--color-teal)] font-bold uppercase block mb-1.5 tracking-wider">
                  Systems &amp; Architecture
                </span>
                <h3 className="text-lg text-[var(--text)] font-bold mb-2">Python &amp; Data Pipelines</h3>
                <p className="font-sans text-xs text-[var(--text-dim)] leading-relaxed">
                  Certifications covering advanced Python libraries, Data Science basics, and AI/ML algorithms provide a solid analytical grounding. This allows me to collaborate closely with database and engineering teams on deep data logic.
                </p>
              </div>
            </div>

            {/* Live Interactive Machine Learning URL Detector */}
            <UrlSafetySimulator />
          </div>
        </section>

        {/* SECTION 8: SKILLS HUB */}
        <section id="skills" className="py-12 border-t border-[var(--card-border)]">
          <span className="eyebrow">Stop 08 — Skills Hub</span>
          <h2 className="text-2xl md:text-3xl text-[var(--text)] mb-4 font-bold">
            Technical Competencies
          </h2>
          <p className="font-sans text-xs md:text-sm text-[var(--text-dim)] max-w-2xl leading-relaxed mb-8">
            A breakdown of my technical toolkit, representing how comfortably I work in each domain. Expand any bar to view details on where and how it was implemented.
          </p>

          <SkillsHologram />
        </section>

        {/* SECTION 9: ACHIEVEMENT HALL */}
        <section id="achievements" className="py-12 border-t border-[var(--card-border)]">
          <span className="eyebrow">Stop 09 — Achievement Hall</span>
          <h2 className="text-2xl md:text-3xl text-[var(--text)] mb-8 font-bold">
            Professional Certifications
          </h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {ACHIEVEMENTS.map((ach, idx) => (
              <div 
                key={idx} 
                className="bg-[var(--card-bg)] border border-[var(--card-border)] rounded-sm p-4.5 hover:border-[var(--color-coral)]/30 transition-all duration-200 flex flex-col justify-between"
              >
                <div>
                  <div className="w-7 h-7 rounded-sm bg-[var(--line)] flex items-center justify-center text-sm mb-3.5">
                    {ach.emoji}
                  </div>
                  <h4 className="font-mono text-xs font-bold text-[var(--text)] mb-1 leading-snug uppercase tracking-wider">
                    {ach.title}
                  </h4>
                </div>
                <div className="text-[9px] font-mono text-[var(--text-dim)] uppercase mt-3.5 tracking-wider">
                  Issued by: {ach.source}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* SECTION 10: RESUME ROOM */}
        <section id="resume" className="py-12 border-t border-[var(--card-border)]">
          <span className="eyebrow">Stop 10 — Resume Room</span>
          <h2 className="text-2xl md:text-3xl text-[var(--text)] mb-4 font-bold">
            Ready to Print Curriculum Vitae
          </h2>
          
          <ResumeRoom />
        </section>

        {/* SECTION 11: CONTACT CENTER */}
        <section id="contact" className="py-12 border-t border-[var(--card-border)]">
          <span className="eyebrow">Stop 11 — Contact Center</span>
          <h2 className="text-2xl md:text-3xl text-[var(--text)] mb-4 font-bold">
            Say Hello &amp; Collaborate
          </h2>
          <p className="font-sans text-xs md:text-sm text-[var(--text-dim)] max-w-2xl leading-relaxed mb-8">
            I'm currently looking for full-time opportunities or exciting contract projects in Bengaluru or remotely. Let's build something beautiful together.
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            <a 
              href="mailto:divyashankar004@gmail.com"
              className="bg-[var(--card-bg)] border border-[var(--card-border)] rounded-sm p-4 hover:border-[var(--color-coral)] hover:bg-[var(--card-bg)]/80 transition-all duration-200 flex flex-col justify-between group"
            >
              <div className="w-7 h-7 rounded-sm bg-[var(--line)] flex items-center justify-center text-[var(--color-coral)] group-hover:bg-[var(--color-coral)] group-hover:text-white transition-colors duration-200 mb-5">
                <Mail size={14} />
              </div>
              <div>
                <span className="block font-mono text-[9px] text-[var(--text-dim)] uppercase tracking-wider mb-1">EMAIL DIRECT</span>
                <span className="font-mono text-[10px] font-semibold text-[var(--text)] break-all uppercase tracking-wide">divyashankar004@gmail.com</span>
              </div>
            </a>

            <a 
              href="tel:+919980186220"
              className="bg-[var(--card-bg)] border border-[var(--card-border)] rounded-sm p-4 hover:border-[var(--color-coral)] hover:bg-[var(--card-bg)]/80 transition-all duration-200 flex flex-col justify-between group"
            >
              <div className="w-7 h-7 rounded-sm bg-[var(--line)] flex items-center justify-center text-[var(--color-coral)] group-hover:bg-[var(--color-coral)] group-hover:text-white transition-colors duration-200 mb-5">
                <Phone size={14} />
              </div>
              <div>
                <span className="block font-mono text-[9px] text-[var(--text-dim)] uppercase tracking-wider mb-1">CALL MOBILE</span>
                <span className="font-mono text-[10px] font-semibold text-[var(--text)] tracking-wide">+91 99801 86220</span>
              </div>
            </a>

            <a 
              href="https://linkedin.com/in/divya-s-9b1070338" 
              target="_blank" 
              rel="noopener noreferrer"
              className="bg-[var(--card-bg)] border border-[var(--card-border)] rounded-sm p-4 hover:border-[var(--color-teal)] hover:bg-[var(--card-bg)]/80 transition-all duration-200 flex flex-col justify-between group"
            >
              <div className="w-7 h-7 rounded-sm bg-[var(--line)] flex items-center justify-center text-[var(--color-teal)] group-hover:bg-[var(--color-teal)] group-hover:text-white transition-colors duration-200 mb-5">
                <Linkedin size={14} />
              </div>
              <div>
                <span className="block font-mono text-[9px] text-[var(--text-dim)] uppercase tracking-wider mb-1">LINKEDIN PROFILE</span>
                <span className="font-mono text-[10px] font-semibold text-[var(--text)] flex items-center gap-1 uppercase tracking-wide">
                  <span>divya-s-9b1070338</span>
                  <ExternalLink size={10} />
                </span>
              </div>
            </a>

            <div className="bg-[var(--card-bg)] border border-[var(--card-border)] rounded-sm p-4 flex flex-col justify-between">
              <div className="w-7 h-7 rounded-sm bg-[var(--line)] flex items-center justify-center text-[var(--color-teal)] mb-5">
                <MapPin size={14} />
              </div>
              <div>
                <span className="block font-mono text-[9px] text-[var(--text-dim)] uppercase tracking-wider mb-1">LOCATION BASE</span>
                <span className="font-mono text-[10px] font-semibold text-[var(--text)] uppercase tracking-wide">Bengaluru, Karnataka</span>
              </div>
            </div>
          </div>
        </section>

        {/* SECTION 12: SKY DECK */}
        <section id="skydeck" className="py-12 border-t border-[var(--card-border)] text-center">
          <span className="eyebrow inline-flex items-center gap-1.5 justify-center mb-3">
            <Sparkles size={12} className="text-[var(--color-coral)]" />
            <span>Stop 12 — Sky Deck</span>
          </span>
          <h2 className="text-2xl md:text-4xl text-[var(--text)] mb-4 max-w-2xl mx-auto font-bold leading-tight">
            Thank you for making the whole journey.
          </h2>
          <p className="font-sans text-xs md:text-sm text-[var(--text-dim)] max-w-xl mx-auto leading-relaxed mb-8">
            Every single stop along this route — from design systems down to Android compilations — represents my curiosity to build polished experiences.
          </p>
          <div className="flex justify-center">
            <a 
              href="#contact" 
              className="btn-primary"
            >
              Contact me
            </a>
          </div>
        </section>

      </main>

      {/* Footer */}
      <footer className="border-t border-[var(--card-border)] py-8 text-center text-[0.68rem] font-mono text-[var(--text-dim)] relative z-10 bg-[var(--bg)]">
        &copy; {new Date().getFullYear()} DIVYA S // MADE WITH LOVE AND CODE // ALL RIGHTS RESERVED
      </footer>
    </div>
  );
}
