import { Stop, EducationItem, ProjectItem, SkillItem, AchievementItem, ContactItem } from './types';

export const STOPS: Stop[] = [
  { id: 'hero', label: 'Creative Workspace', description: 'Hero intro to Divya S' },
  { id: 'learning', label: 'Learning Hub', description: 'Education & Internship timeline' },
  { id: 'hologram', label: '3D Hologram Deck', description: 'Interactive 3D projects space' },
  { id: 'frontend', label: 'Frontend Studio', description: 'Web dev projects' },
  { id: 'design', label: 'Design Studio', description: 'Figma UI/UX designs' },
  { id: 'mobile', label: 'Mobile App Studio', description: 'Native Android apps' },
  { id: 'innovation', label: 'Innovation Lab', description: 'AI, Python & Firebase' },
  { id: 'skills', label: 'Skills Hub', description: 'Technical & Design capability' },
  { id: 'achievements', label: 'Achievement Hall', description: 'Certificates & Workshops' },
  { id: 'resume', label: 'Resume Room', description: 'Full Resume PDF options' },
  { id: 'contact', label: 'Contact Center', description: 'Get in touch' },
  { id: 'skydeck', label: 'Sky Deck', description: 'Outro and summary' }
];

export const EDUCATION: EducationItem[] = [
  {
    year: '2023 — 2026',
    title: 'B.E. Computer Science and Design',
    institution: 'BGS College of Engineering and Technology',
    gpa: '8.04',
    description: 'Focused on design-led computer science — where interface thinking sits alongside rigorous software architecture and systems engineering.'
  },
  {
    year: '2020 — 2023',
    title: 'Diploma, Computer Science and Engineering',
    institution: 'East West Polytechnic',
    gpa: '8.08',
    description: 'The foundation for everything that followed: solid programming fundamentals, database design, and systems-level core basics.'
  },
  {
    year: 'Internship',
    title: 'Mind Matrix (CL Infotech Pvt. Ltd.)',
    institution: 'Android App Development using Generative AI',
    description: 'Completed a technical internship focused on native Android app development using modern architectures and Generative AI to deliver intelligent mobile solutions.',
    overview: 'Completed an internship focused on Android application development using modern technologies and Generative AI. Worked on designing user-friendly interfaces, developing Android applications with Jetpack Compose, integrating Firebase services, and exploring AI-powered features using Google AI Studio.',
    responsibilities: [
      'Designed modern Android UI using Material Design principles.',
      'Developed responsive Android applications using Kotlin and Jetpack Compose.',
      'Integrated Firebase Authentication and Firebase Realtime Database.',
      'Used Google AI Studio to experiment with Generative AI features.',
      'Built reusable UI components and libraries.',
      'Followed clean MVVM architecture patterns.',
      'Debugged and optimized native Android application performance.',
      'Collaborated closely on application planning and milestone implementation.',
      'Improved end-user experience through rigorous iterative UI refinements.'
    ],
    technologies: [
      'Kotlin',
      'Jetpack Compose',
      'Android Studio',
      'Firebase',
      'Material Design 3',
      'Google AI Studio',
      'Git',
      'Figma'
    ],
    skillsGained: [
      'Android Development',
      'UI/UX Design',
      'Mobile App Architecture',
      'Firebase Integration',
      'AI-powered App Development',
      'Problem Solving',
      'Team Collaboration',
      'Product Thinking'
    ],
    learningOutcomes: [
      'Designing intuitive and fluid Android interfaces.',
      'Building scalable, production-ready Android applications.',
      'Understanding the complete application development lifecycle.',
      'Applying Material Design guidelines and standards.',
      'Creating highly reusable interface components.',
      'Improving mobile app performance and resource usage.',
      'Exploring AI-assisted and generative development flows.'
    ]
  }
];

export const PROJECTS: ProjectItem[] = [
  {
    id: 'f1',
    title: 'Weather Forecast Website',
    description: 'A responsive weather portal displaying real-time meteorological conditions from the OpenWeather API optimized for all device widths.',
    tags: ['HTML5', 'CSS3', 'JavaScript', 'OpenWeather API'],
    category: 'frontend',
    overview: 'A responsive web application that displays real-time weather information using the OpenWeather API.',
    features: [
      'Live weather updates',
      'City search',
      'Temperature tracking',
      'Humidity display',
      'Wind speed analytics',
      'Dynamic weather icons',
      'Responsive design layouts'
    ],
    challenges: [
      'API integration under varying network latency.',
      'Error handling for non-existent cities.',
      'Responsive screen sizing for tables and widgets.'
    ],
    outcome: 'Built a clean weather application capable of displaying accurate weather information in real time.'
  },
  {
    id: 'f2',
    title: 'ReadSphere',
    description: 'A clean online digital reading ecosystem and catalog designed and hand-crafted for high readability and responsive interactions.',
    tags: ['HTML5', 'CSS3', 'JavaScript', 'Figma'],
    category: 'frontend',
    overview: 'ReadSphere is a responsive web platform that allows users to browse and read digital content in a clean and distraction-free environment.',
    features: [
      'Responsive reading layout',
      'Immersive reading interface',
      'Category browsing',
      'Instant search functionality',
      'Clean readable typography',
      'Modern, uncluttered UI'
    ],
    designProcess: [
      'User Flow analysis',
      'Figma Wireframes',
      'Interactive Prototype',
      'Responsive Design grids',
      'Final Frontend Development'
    ],
    challenges: [
      'Creating responsive fluid layouts for multi-device sizing.',
      'Maintaining absolute reading readability on small viewports.',
      'Optimizing mobile scrolling performance.'
    ],
    outcome: 'Developed a responsive reading platform providing a seamless user experience across multiple devices.'
  },
  {
    id: 'd1',
    title: 'Online Doctor Appointment Application',
    description: 'A comprehensive healthcare booking solution designed in Figma mapping doctor discovery, scheduling slots, and patient workflows.',
    tags: ['Figma', 'Wireframing', 'Prototyping', 'User Flow Design', 'Design Thinking'],
    category: 'design',
    overview: 'Designed a healthcare appointment booking application that allows users to browse doctors, select available appointment slots, and manage bookings through an easy-to-use interface.',
    features: [
      'Detailed doctor listings',
      'Frictionless appointment booking',
      'Smart doctor search filters',
      'Appointment confirmation screen states',
      'User-friendly step navigation',
      'Modern healthcare dashboard layout'
    ],
    designProcess: [
      'User Personas formulation',
      'User Journey mapping',
      'Low-fidelity Wireframes',
      'High-fidelity UI Design',
      'Interactive Prototype Testing'
    ],
    challenges: [
      'Simplifying complex clinical appointment bookings into single steps.',
      'Making healthcare navigation highly intuitive for age-diverse users.',
      'Improving color accessibility for critical patient details.'
    ],
    outcome: 'Created a healthcare interface focused on improving usability and reducing booking complexity.'
  },
  {
    id: 'm1',
    title: 'Kavya Kanaja',
    description: 'A native mobile application bringing local Kannada literature to pocket screens built with Kotlin and Jetpack Compose.',
    tags: ['Kotlin', 'Jetpack Compose', 'Material Design 3', 'Figma'],
    category: 'mobile',
    overview: 'Kavya Kanaja is a mobile application designed to preserve and promote Kannada literature by providing an engaging platform for reading Kannada poems. The application focuses on creating a clean reading experience while encouraging users to explore regional literature.',
    features: [
      'Beautiful native home screen',
      'Structured poem categories',
      'Daily featured literary piece',
      'Personal favorites bookmark section',
      'Poet profile biographies',
      'Search filters for poems',
      'Fluid responsive interface',
      'Material Design 3 system',
      'Smooth viewport navigation',
      'Clean localized typography'
    ],
    designProcess: [
      'User Research & feedback',
      'Wireframing scaffolds',
      'Low-Fidelity structural design',
      'High-Fidelity UI styling',
      'Interactive Prototype verification',
      'Usability improvements based on user trials'
    ],
    challenges: [
      'Organizing large poem collections efficiently.',
      'Designing readable typography for non-latin script rendering.',
      'Maintaining smooth navigation stacks.',
      'Creating an intuitive, culturally warm user experience.'
    ],
    outcome: 'Successfully developed a modern Android application with an attractive UI focused on improving the reading experience for Kannada literature enthusiasts.'
  },
  {
    id: 'ml1',
    title: 'Malicious URL Detection',
    description: 'An intelligent machine learning web application analyzing URL characteristics to instantly classify safety against phishing and web threats.',
    tags: ['Python', 'Machine Learning', 'Data Preprocessing', 'Feature Extraction'],
    category: 'ml',
    overview: 'Developed a machine learning-based web application that detects whether a URL is safe or malicious by analyzing various URL characteristics. The project helps users identify phishing websites, spam links, and potentially harmful URLs before accessing them, improving online security.',
    objective: 'To build an intelligent system capable of classifying URLs as Legitimate or Malicious, helping users avoid phishing attacks and unsafe websites.',
    features: [
      'URL safety prediction',
      'Real-time URL analysis',
      'User-friendly prediction interface',
      'Instant safe/malicious prediction results',
      'Feature-based URL classification',
      'Machine learning-powered detection',
      'Simple and responsive web interface',
      'Fast prediction performance'
    ],
    workflow: [
      'User Enters URL',
      'Data Preprocessing',
      'Feature Extraction',
      'Machine Learning Model Classification',
      'Prediction State Determination',
      'Safe / Malicious Output Presentation'
    ]
  }
];

export const SKILLS: SkillItem[] = [
  // UI/UX Design
  {
    name: 'User Research',
    pct: 88,
    blurb: 'Analyzing user behaviors, conducting surveys, and distilling feedback to drive empathetic, research-backed design decisions.',
    category: 'UI/UX Design'
  },
  {
    name: 'Wireframing',
    pct: 92,
    blurb: 'Mapping skeletal screen layouts and information hierarchies to build strong layout scaffolds in Figma.',
    category: 'UI/UX Design'
  },
  {
    name: 'Prototyping',
    pct: 94,
    blurb: 'Creating highly interactive, clickable prototypes with precise micro-interactions to simulate realistic product flows.',
    category: 'UI/UX Design'
  },
  {
    name: 'User Flow Design',
    pct: 90,
    blurb: 'Optimizing patient booking and reader navigation pathways to eliminate step-by-step user friction.',
    category: 'UI/UX Design'
  },
  {
    name: 'Responsive Design',
    pct: 95,
    blurb: 'Ensuring fluid adaptations and typographic integrity across compact mobile screens up to wide desktops.',
    category: 'UI/UX Design'
  },
  {
    name: 'Design Thinking',
    pct: 90,
    blurb: 'Applying user-centric problem-solving frameworks to ideate, prototype, and iteratively validate product features.',
    category: 'UI/UX Design'
  },

  // Front-End-Developer
  {
    name: 'HTML5',
    pct: 95,
    blurb: 'Structuring semantic, accessible web documents with standard markup elements for modern browser engines.',
    category: 'Front-End Developer'
  },
  {
    name: 'CSS3',
    pct: 92,
    blurb: 'Styling modern layouts with CSS variables, custom grids, flexboxes, and tailored visual transitions.',
    category: 'Front-End Developer'
  },
  {
    name: 'JavaScript',
    pct: 90,
    blurb: 'Implementing responsive interfaces, asynchronous API calls, and local state management logic.',
    category: 'Front-End Developer'
  },

  // Programming Languages
  {
    name: 'Python',
    pct: 80,
    blurb: 'Writing clean, algorithmic scripts for data parsing, pipeline analysis, and machine learning structures.',
    category: 'Programming Languages'
  },

  // Development Tools
  {
    name: 'Android Studio',
    pct: 85,
    blurb: 'Developing native apps using Kotlin, Jetpack Compose, and Android SDK workflows during research internships.',
    category: 'Development Tools'
  },
  {
    name: 'Firebase',
    pct: 80,
    blurb: 'Configuring cloud persistence, remote database sync, and user authentication systems for secure data states.',
    category: 'Development Tools'
  },
  {
    name: 'Google AI Studio',
    pct: 85,
    blurb: 'Integrating generative AI models, structured prompt chains, and text processing workflows into mobile UIs.',
    category: 'Development Tools'
  },

  // Tools
  {
    name: 'Figma',
    pct: 95,
    blurb: 'Constructing unified design systems, reusable components, and high-fidelity layouts for web and native platforms.',
    category: 'Tools'
  },
  {
    name: 'Canva',
    pct: 88,
    blurb: 'Creating professional visual collaterals, social media graphics, and creative assets for diverse branding needs.',
    category: 'Tools'
  },

  // Soft Skills
  {
    name: 'Communication',
    pct: 92,
    blurb: 'Articulating complex UI specs and system designs to engineering, marketing, and product stakeholders.',
    category: 'Soft Skills'
  },
  {
    name: 'Problem Solving',
    pct: 88,
    blurb: 'Debugging architectural deadlocks and layout regressions with proactive, structured root-cause analysis.',
    category: 'Soft Skills'
  },
  {
    name: 'Team Collaboration',
    pct: 92,
    blurb: 'Working seamlessly inside multidisciplinary teams, contributing to active agile sprints and code reviews.',
    category: 'Soft Skills'
  },
  {
    name: 'Creativity',
    pct: 90,
    blurb: 'Synthesizing elegant visual layouts and interactive systems out of simple, minimal wireframes.',
    category: 'Soft Skills'
  },
  {
    name: 'Time Management',
    pct: 85,
    blurb: 'Prioritizing milestone deliverables across rigorous engineering curricula and rapid internship sprints.',
    category: 'Soft Skills'
  },
  {
    name: 'Attention to Detail',
    pct: 94,
    blurb: 'Fine-tuning line-spacings, border alignments, and visual contrast margins to ensure polished final builds.',
    category: 'Soft Skills'
  }
];

export const ACHIEVEMENTS: AchievementItem[] = [
  { emoji: '🤖', title: 'Android App Development using Generative AI', source: 'Mind Matrix CL Infotech' },
  { emoji: '📊', title: 'Basics of Data Science', source: 'YJ Infotech Solution' },
  { emoji: '🎨', title: 'UI/UX Design using Figma', source: 'Professional Design Certification' },
  { emoji: '🧠', title: 'Artificial Intelligence and Machine Learning', source: 'Zetacoding Innovative Solutions' },
  { emoji: '✨', title: 'Generative AI Tech Workshop', source: 'Accurate Info Solution' },
  { emoji: '🐍', title: 'Basics of Python Language', source: 'Infosys Springboard · 19 Sept 2024' },
  { emoji: '📚', title: 'Deep Dive into Python Libraries with Data Projects', source: 'GIGA Skill Technologies' }
];

export const CONTACTS: ContactItem[] = [
  { label: 'Email', value: 'divyashankar004@gmail.com', href: 'mailto:divyashankar004@gmail.com' },
  { label: 'Phone', value: '+91 99801 86220', href: 'tel:+919980186220' },
  { label: 'LinkedIn', value: 'divya-s-9b1070338', href: 'https://linkedin.com/in/divya-s-9b1070338' },
  { label: 'Location', value: 'Bengaluru, Karnataka' }
];
