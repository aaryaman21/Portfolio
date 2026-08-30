import React, { useState, useEffect } from 'react';
import { createRoot } from 'react-dom/client';
import { motion, AnimatePresence, useScroll, useSpring } from 'framer-motion';
import confetti from 'canvas-confetti';
import {
  Terminal, Cpu, Code2, Award, Briefcase,
  ExternalLink, Mail, Sun, Moon, ArrowUpRight,
  Sparkles, CheckCircle2, ChevronRight, Layers, Lock,
  Search, RefreshCw, X, FileText, Database, Brain, Rocket
} from 'lucide-react';
import './styles.css';

// --- Inline SVG brand icons (lucide removed these) ---
const GithubIcon = ({ size = 24, className = '' }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
    <path d="M12 0C5.374 0 0 5.373 0 12c0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23A11.509 11.509 0 0112 5.803c1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576C20.566 21.797 24 17.3 24 12c0-6.627-5.373-12-12-12z"/>
  </svg>
);

const LinkedinIcon = ({ size = 24, className = '' }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
    <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
  </svg>
);

const LeetcodeIcon = ({ size = 24, className = '' }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
    <path d="M13.483 0a1.374 1.374 0 0 0-.961.438L7.116 6.226l-3.854 4.126a5.266 5.266 0 0 0-1.209 2.104 5.35 5.35 0 0 0-.125.513 5.527 5.527 0 0 0 .062 2.362 5.83 5.83 0 0 0 .349 1.017 5.938 5.938 0 0 0 1.271 1.818l4.277 4.193.039.038c2.248 2.165 5.852 2.133 8.063-.074l2.396-2.392c.54-.54.54-1.414.003-1.955a1.378 1.378 0 0 0-1.951-.003l-2.396 2.392a3.021 3.021 0 0 1-4.205.038l-.02-.019-4.276-4.193c-.652-.64-.972-1.469-.948-2.263a2.68 2.68 0 0 1 .066-.523 2.545 2.545 0 0 1 .619-1.164L9.13 8.114c1.058-1.134 3.204-1.27 4.43-.278l3.501 2.831c.593.48 1.461.387 1.94-.207a1.384 1.384 0 0 0-.207-1.943l-3.5-2.831c-.8-.647-1.766-1.045-2.774-1.202l2.015-2.158A1.384 1.384 0 0 0 13.483 0zm-2.866 12.815a1.38 1.38 0 0 0-1.38 1.382 1.38 1.38 0 0 0 1.38 1.382H20.79a1.38 1.38 0 0 0 1.38-1.382 1.38 1.38 0 0 0-1.38-1.382z"/>
  </svg>
);

// --- DATA DEFINITIONS ---

const PROFILE = {
  name: 'Kanwar Aaryaman Singh',
  title: '3rd-Year CSE (AI & ML) Student',
  targetRole: 'Machine Learning Engineer — In Progress',
  institution: 'Lovely Professional University',
  location: 'Punjab, India',
  email: 'aaryaman2005.in@gmail.com',
  github: 'https://github.com/aaryaman21',
  linkedin: 'https://www.linkedin.com/in/aaryaman2005',
  leetcode: 'https://leetcode.com/u/aaryaman21/',
  philosophy: 'Driven by core CS fundamentals, practical AI experimentation, and clean code.'
};

const GAMIFICATION_DATA = {
  level: 'LVL 03 / UNDERGRAD',
  rank: 'AI/ML SPECIALIST IN TRAINING',
  baseXp: 1850,
  maxXp: 2500,
  achievements: [
    { id: 'first_ai', title: 'First AI Exploration', desc: 'Built prototype conversational AI system', xp: 350, icon: Brain },
    { id: 'cf_verifier', title: 'Data Pipeline Architect', desc: 'Engineered bulk profile verification engine', xp: 500, icon: Terminal },
    { id: 'virtuoso_intern', title: 'Industry Exposure', desc: 'Completed Virtuoso Netsoft Tech Internship', xp: 600, icon: Briefcase },
    { id: 'ds_mastery', title: 'DSA Certification', desc: 'Earned Data Structures & Java mastery certificate', xp: 400, icon: Award }
  ]
};

const SKILL_CATEGORIES = [
  {
    category: 'CORE LANGUAGES',
    icon: Code2,
    color: '#3B82F6',
    description: 'Foundational programming for performance & algorithmic logic',
    skills: [
      { name: 'Python', level: 'Primary Language', detail: 'Scripting, Data processing, ML workflows, APIs' },
      { name: 'C++', level: 'Core Logic', detail: 'Data structures, Memory management, Algorithm design' }
    ]
  },
  {
    category: 'DATA & STORAGE',
    icon: Database,
    color: '#10B981',
    description: 'Tools for dataset manipulation, analysis, and relational design',
    skills: [
      { name: 'Pandas', level: 'Data Engineering', detail: 'DataFrame manipulation, Cleaning, Excel automation' },
      { name: 'SQL / DBMS', level: 'Data Querying', detail: 'Relational schema design, SQL querying, Indexing basics' }
    ]
  },
  {
    category: 'AI & INTELLIGENT SYSTEMS',
    icon: Cpu,
    color: '#8B5CF6',
    description: 'Exploration of machine learning pipelines & conversational models',
    skills: [
      { name: 'Machine Learning', level: 'Core Track', detail: 'Supervised models, Scikit-Learn, Feature extraction' },
      { name: 'NLP & Chat AI', level: 'Practical Exploration', detail: 'Intent parsing, Prompting, Contextual response logic' }
    ]
  },
  {
    category: 'DEVELOPMENT & TOOLING',
    icon: Layers,
    color: '#F59E0B',
    description: 'Backend web services, API integration & version control',
    skills: [
      { name: 'Flask', level: 'Backend Framework', detail: 'REST API endpoints, Server Routing, Lightweight microservices' },
      { name: 'REST APIs', level: 'Integration', detail: 'HTTP contracts, Public API integration, JSON processing' },
      { name: 'Git & GitHub', level: 'Version Control', detail: 'Branching, Commits, Pull requests, Project workflows' }
    ]
  }
];

const PROJECTS = [
  {
    id: 'placement-quest',
    n: 'PROJECT_01',
    title: 'PlacementQuest',
    tagline: 'Interactive desktop app for structured technical & aptitude practice',
    date: 'Jun 2026',
    category: 'JAVA + DESKTOP',
    accent: '#8B5CF6',
    problem: 'Preparing for placements requires consistent, structured practice across aptitude and technical topics — but most tools are either too broad or lack offline reliability.',
    approach: 'Built a full desktop application in Java using Swing for the UI and SQLite/JDBC for persistent data storage. Applied MVC architecture to keep interface, logic, and database layers clearly separated. Used Maven for dependency management and a consistent build workflow.',
    highlights: [
      'MVC architecture with clearly separated interface, logic, and database responsibilities.',
      'SQLite/JDBC persistence supporting reliable question, scoring, and data-handling workflows.',
      'Validated 50+ practice and test attempts across core scoring flows.',
      'Modular component design for easier maintenance and future extension.',
      'Maven-managed build with reusable project structure.'
    ],
    technologies: ['Java', 'Swing', 'SQLite', 'JDBC', 'Maven'],
    learned: 'Practical experience with MVC in a desktop context, managing application state across sessions with JDBC, and structuring a maintainable project with Maven from scratch.',
    currentState: 'Fully functional desktop application validated across 50+ test attempts with reliable scoring and result consistency.'
  },
  {
    id: 'rajin-chatbot',
    n: 'PROJECT_02',
    title: 'Rajin — AI Chatbot',
    tagline: 'End-to-end conversational AI with a responsive web interface',
    date: 'Apr 2026',
    category: 'AI + WEB',
    accent: '#10B981',
    problem: 'Understanding how to wire a conversational AI backend to a responsive frontend end-to-end, and deliver a coherent, testable user interaction experience.',
    approach: 'Designed and implemented an AI chatbot with a Python backend and a clean HTML/CSS/JS frontend. Integrated both layers for a functional end-to-end experience. Evaluated conversation paths iteratively to improve response reliability and reduce inconsistencies.',
    highlights: [
      'Responsive interface with intuitive conversational flows across interaction paths.',
      'Integrated frontend (HTML/CSS/JS) and backend (Python) as a cohesive end-to-end system.',
      'Evaluated 50+ test queries — provisional ~88% response accuracy, ~84% precision on expected conversational outcomes.',
      'Identified and reduced inconsistent responses through repeated interaction path testing.',
      'Focused on accessible design and clear user feedback throughout the experience.'
    ],
    technologies: ['Python', 'HTML', 'CSS', 'JavaScript'],
    learned: 'Practical experience in frontend-backend integration for AI systems, iterative quality improvement through structured test scenarios, and the importance of consistent response design.',
    currentState: 'Functional chatbot with measured accuracy across 50+ test queries. Ongoing scope for improved intent handling and broader query coverage.'
  },
  {
    id: 'codeforces-verifier',
    n: 'PROJECT_03',
    title: 'Codeforces Profile Verification System',
    tagline: 'Automated student rating audit & bulk CSV/Excel verification pipeline',
    date: '2025',
    category: 'DATA + AUTOMATION',
    accent: '#3B82F6',
    problem: 'Manually verifying student Codeforces handles against claimed ratings is slow, error-prone, and unscalable across large batches.',
    approach: 'Built a Python pipeline using the Codeforces Public API to retrieve live profile data and compare it against student-submitted records. Extended from single-handle lookup to bulk verification using Pandas and Excel output with per-row classification tags.',
    states: [
      { label: 'Verified', status: 'success', desc: 'API returned valid handle matching student identity with live rating data.' },
      { label: 'Mismatch', status: 'warning', desc: 'Handle exists on Codeforces but profile details do not match input records.' },
      { label: 'Unverified / Invalid', status: 'error', desc: 'Handle does not exist or API returned HTTP 404.' }
    ],
    technologies: ['Python', 'Codeforces API', 'Pandas', 'Excel / OpenPyXL', 'Requests'],
    learned: 'Handling third-party API rate limits, bulk dataset normalization with Pandas, and building a reliable classification pipeline with clear audit output.',
    currentState: 'Fully operational script pipeline capable of processing multi-row spreadsheets with instant per-record status classification.'
  },
  {
    id: 'bookstore-website',
    n: 'PROJECT_04',
    title: 'Book-Store Website',
    tagline: 'Frontend website for discovering, exploring, and saving books',
    date: 'Oct 2024',
    category: 'WEB + FRONTEND',
    accent: '#F59E0B',
    problem: 'Building a clean, structured frontend experience for browsing and exploring book content — balancing visual clarity with practical navigation.',
    approach: 'Designed and developed a user-friendly online bookstore using HTML, CSS, and JavaScript. Built an interactive browsing interface with images and videos for content discovery. Applied responsive front-end design principles and validated the interface through functional test cases.',
    highlights: [
      'Interactive browsing interface using images and videos to enrich content discovery.',
      'Validated through 20+ functional test cases covering navigation, content display, and multimedia.',
      'Responsive design principles applied for consistent presentation across scenarios.',
      'Organized book content for straightforward navigation and a reading-oriented experience.',
      'Clear section structure keeping the interface visually consistent and easy to explore.'
    ],
    technologies: ['HTML', 'CSS', 'JavaScript'],
    learned: 'Front-end component organization, multimedia integration for a content-browsing context, and systematic functional validation through structured test cases.',
    currentState: 'Complete static frontend website with functional navigation, multimedia content, and a consistent reading-oriented UI.'
  }
];


const EXPERIENCE = [
  {
    role: 'Technical Intern',
    company: 'Virtuoso Netsoft Pvt. Ltd.',
    department: 'Technical Department',
    duration: '22 June 2026 – 02 August 2026',
    status: 'COMPLETED INTERNSHIP',
    color: '#8B5CF6',
    highlights: [
      'Gained hands-on exposure to practical software development workflows in an industry setting.',
      'Developed and tested backend APIs and backend logic using Python and Flask.',
      'Constructed and optimized database queries using SQL for application state persistence.',
      'Collaborated within team version control standards using Git/GitHub.'
    ],
    tech: ['Python', 'Flask', 'SQL', 'Git', 'REST APIs']
  }
];

const CERTIFICATES = [
  {
    title: 'Mastering Data Structures using Java: Concepts to Real-World Applications',
    issuer: 'Lovely Professional University',
    grade: 'Grade A',
    date: 'August 2026',
    file: '12409411_1450_14_08_2026 (1).PDF',
    tag: 'DSA / Java'
  },
  {
    title: 'Programming Using C++',
    issuer: 'Infosys Springboard',
    grade: 'Certified',
    date: '2025',
    file: 'C++ Certification - Infosys.pdf',
    tag: 'C++ / Algorithms'
  },
  {
    title: 'C for Everyone: Programming Fundamentals',
    issuer: 'University of California, Santa Cruz (Coursera)',
    grade: 'Grade Achieved',
    date: '2025',
    file: 'C_for_Everyone_Programming_Fundamentals_-_COURSE_CERTIFICATE.pdf',
    tag: 'C / Low-Level'
  },
  {
    title: 'C for Everyone: Structured Programming',
    issuer: 'University of California, Santa Cruz (Coursera)',
    grade: 'Grade Achieved',
    date: '2025',
    file: 'C_for_Everyone_Programming_Fundamentals_-_COURSE_CERTIFICATE_2.pdf',
    tag: 'C / Data Structures'
  },
  {
    title: 'Database Management System Part 1',
    issuer: 'Infosys Springboard',
    grade: 'Certified',
    date: '2025',
    file: 'Infosys -  DBMS.pdf',
    tag: 'SQL / Databases'
  },
  {
    title: 'Internship Completion Certificate',
    issuer: 'Virtuoso Netsoft Pvt. Ltd.',
    grade: 'Successfully Completed',
    date: 'August 2026',
    file: 'Internship Completion Certificate - Aaryaman Singh.pdf',
    tag: 'Industry Experience'
  }
];

// --- COMPONENT IMPLEMENTATION ---

function App() {
  const [theme, setTheme] = useState('dark');
  const [activeSection, setActiveSection] = useState('hero');
  const [unlockedXp, setUnlockedXp] = useState(GAMIFICATION_DATA.baseXp);
  const [unlockedAchievements, setUnlockedAchievements] = useState(new Set(['first_ai', 'virtuoso_intern']));
  const [selectedProject, setSelectedProject] = useState(null);
  const [selectedCert, setSelectedCert] = useState(null);
  const [githubData, setGithubData] = useState(null);
  const [cfSimulate, setCfSimulate] = useState({ handle: '', result: null, loading: false });
  const [secretUnlocked, setSecretUnlocked] = useState(false);
  const [toastMessage, setToastMessage] = useState(null);

  // Digital Decode Effect state for Hero Name
  const [scrambleName, setScrambleName] = useState('KANWAR AARYAMAN SINGH');
  const [isHoveredName, setIsHoveredName] = useState(false);

  // Scroll Progress
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 100, damping: 30, restDelta: 0.001 });

  // Toggle Theme
  const toggleTheme = () => {
    const nextTheme = theme === 'dark' ? 'light' : 'dark';
    setTheme(nextTheme);
    document.documentElement.setAttribute('data-theme', nextTheme);
  };

  // Trigger Toast Notification
  const triggerToast = (msg) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(null), 4000);
  };

  // XP & Achievement unlock handler
  const unlockAchievement = (id, xpAmount, title) => {
    if (!unlockedAchievements.has(id)) {
      const nextSet = new Set(unlockedAchievements);
      nextSet.add(id);
      setUnlockedAchievements(nextSet);
      setUnlockedXp(prev => Math.min(prev + xpAmount, GAMIFICATION_DATA.maxXp));
      triggerToast(`Achievement Unlocked: ${title} (+${xpAmount} XP)`);
      confetti({ particleCount: 60, spread: 60, origin: { y: 0.8 } });
    }
  };

  // Digital Decode / Pixel Scramble effect
  useEffect(() => {
    let interval = null;
    const target = 'KANWAR AARYAMAN SINGH';
    const glyphs = '010101_#$/[]{}<>&*!?@%XYZ';
    
    if (isHoveredName) {
      let iteration = 0;
      clearInterval(interval);
      interval = setInterval(() => {
        setScrambleName(
          target
            .split('')
            .map((char, index) => {
              if (char === ' ') return ' ';
              if (index < iteration) return target[index];
              return glyphs[Math.floor(Math.random() * glyphs.length)];
            })
            .join('')
        );
        if (iteration >= target.length) clearInterval(interval);
        iteration += 1 / 2;
      }, 30);
    } else {
      setScrambleName(target);
    }
    return () => clearInterval(interval);
  }, [isHoveredName]);

  // Initial load digital scramble animation
  useEffect(() => {
    setIsHoveredName(true);
    const timer = setTimeout(() => setIsHoveredName(false), 1200);
    return () => clearTimeout(timer);
  }, []);

  // Fetch GitHub API
  useEffect(() => {
    fetch('/api/github')
      .then(res => res.ok ? res.json() : null)
      .then(data => {
        if (data) setGithubData(data);
      })
      .catch(() => {});
  }, []);

  // Intersection Observer for scroll tracking
  useEffect(() => {
    const handleScroll = () => {
      const sections = ['hero', 'about', 'skills', 'projects', 'experience', 'certificates', 'contact'];
      const scrollPos = window.scrollY + 250;
      for (const s of sections) {
        const el = document.getElementById(s);
        if (el && scrollPos >= el.offsetTop && scrollPos < el.offsetTop + el.offsetHeight) {
          setActiveSection(s);
          break;
        }
      }
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Codeforces Simulator function
  const handleSimulateCF = (e) => {
    e.preventDefault();
    if (!cfSimulate.handle.trim()) return;
    
    setCfSimulate(prev => ({ ...prev, loading: true, result: null }));
    
    setTimeout(() => {
      const h = cfSimulate.handle.trim().toLowerCase();
      if (h === 'aaryaman21' || h === 'tourist' || h === 'feferoji') {
        setCfSimulate({
          handle: h,
          loading: false,
          result: {
            status: 'VERIFIED MATCH',
            badgeClass: 'badge-success',
            rating: h === 'aaryaman21' ? '1240 (Specialist Track)' : '3798 (Grandmaster)',
            maxRank: h === 'aaryaman21' ? 'Pupil' : 'Legendary Grandmaster',
            organization: h === 'aaryaman21' ? 'Lovely Professional University' : 'Codeforces Global',
            timestamp: new Date().toLocaleTimeString()
          }
        });
        unlockAchievement('cf_verifier', 500, 'Data Pipeline Architect');
      } else if (h === 'fake_user' || h === 'invalid') {
        setCfSimulate({
          handle: h,
          loading: false,
          result: {
            status: 'UNVERIFIED / INVALID',
            badgeClass: 'badge-error',
            rating: 'N/A',
            maxRank: 'None',
            organization: 'Unknown Record',
            timestamp: new Date().toLocaleTimeString()
          }
        });
      } else {
        setCfSimulate({
          handle: h,
          loading: false,
          result: {
            status: 'MISMATCH / AUDIT REQUIRED',
            badgeClass: 'badge-warning',
            rating: '1042',
            maxRank: 'Newbie',
            organization: 'Unverified Institution',
            timestamp: new Date().toLocaleTimeString()
          }
        });
      }
    }, 800);
  };

  // Easter Egg trigger
  const handleEasterEggClick = () => {
    setSecretUnlocked(true);
    unlockAchievement('first_ai', 350, 'Secret Identity Discovered');
    triggerToast('Subtle System Tag Unlocked: [BigBwOLF Gaming Identity Discovered]');
  };

  return (
    <div className={`app-container ${theme}`}>
      {/* Scroll Progress Bar */}
      <motion.div className="scroll-progress-bar" style={{ scaleX }} />

      {/* Top Bar / Navigation */}
      <header className="navbar">
        <div className="nav-brand" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}>
          <span className="brand-badge">KAS</span>
          <span className="brand-name">KANWAR AARYAMAN SINGH</span>
        </div>

        <nav className="nav-links">
          {['hero', 'about', 'skills', 'projects', 'experience', 'certificates', 'contact'].map((sec) => (
            <button
              key={sec}
              className={`nav-link ${activeSection === sec ? 'active' : ''}`}
              onClick={() => document.getElementById(sec)?.scrollIntoView({ behavior: 'smooth' })}
            >
              {sec.toUpperCase()}
            </button>
          ))}
        </nav>

        <div className="nav-controls">
          <div className="xp-pill" title="Exploration Progress / Experience Points">
            <Sparkles className="xp-icon" size={14} />
            <span>{unlockedXp} / {GAMIFICATION_DATA.maxXp} XP</span>
          </div>

          <button className="theme-toggle-btn" onClick={toggleTheme} aria-label="Toggle Light/Dark Theme">
            {theme === 'dark' ? <Sun size={18} /> : <Moon size={18} />}
          </button>
        </div>
      </header>

      {/* Toast Notification */}
      <AnimatePresence>
        {toastMessage && (
          <motion.div
            className="system-toast"
            initial={{ opacity: 0, y: -20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -20, scale: 0.95 }}
          >
            <CheckCircle2 size={16} className="toast-icon" />
            <span>{toastMessage}</span>
          </motion.div>
        )}
      </AnimatePresence>

      <main className="content-wrapper">
        {/* HERO SECTION */}
        <section id="hero" className="hero-section">
          <div className="hero-backdrop-grid" />
          
          <div className="hero-badge-strip">
            <span className="status-indicator-dot" />
            <span className="hero-subtitle-text">CSE (AI & ML) UNDERGRADUATE · ML ENGINEER IN PROGRESS</span>
          </div>

          <div 
            className="hero-name-container"
            onMouseEnter={() => setIsHoveredName(true)}
            onMouseLeave={() => setIsHoveredName(false)}
          >
            <h1 className="hero-glitch-title">
              {scrambleName}
            </h1>
            <div className="hero-tagline">
              Curious student, structured thinker, and practical machine learning builder.
            </div>
          </div>

          <div className="hero-dashboard-card">
            <div className="hero-card-header">
              <div className="card-sys-info">
                <Terminal size={14} />
                <span>SYSTEM STATE: ACTIVE_LEARNER</span>
              </div>
              <div className="card-sys-meta">
                <span>LVL 03</span>
                <span>PUNJAB, INDIA</span>
              </div>
            </div>

            <div className="hero-card-body">
              <div className="hero-stat-box">
                <small>CURRENT FOCUS</small>
                <strong>Machine Learning & Data Structures</strong>
              </div>
              <div className="hero-stat-box">
                <small>DEGREE TRACK</small>
                <strong>B.Tech CSE (AI & ML)</strong>
              </div>
              <div className="hero-stat-box">
                <small>PRACTICAL EXPOSURE</small>
                <strong>Virtuoso Netsoft Internship</strong>
              </div>
            </div>

            <div className="hero-card-actions">
              <button 
                className="btn-primary"
                onClick={() => document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' })}
              >
                <span>EXPLORE CASE STUDIES</span>
                <ChevronRight size={16} />
              </button>
              
              <a href={`mailto:${PROFILE.email}`} className="btn-secondary">
                <span>GET IN TOUCH</span>
                <Mail size={16} />
              </a>

              <a href={PROFILE.github} target="_blank" rel="noreferrer" className="btn-ghost">
                <GithubIcon size={16} />
                <span>GITHUB</span>
              </a>
            </div>
          </div>
        </section>

        {/* ABOUT / IDENTITY SECTION */}
        <section id="about" className="section-block">
          <div className="section-header">
            <span className="section-number">01</span>
            <h2>IDENTITY & APPROACH</h2>
            <span className="section-line" />
          </div>

          <div className="about-grid-layout">
            <div className="about-main-text">
              <h3>Engineering with curiosity, <br/><span className="text-accent">built on solid fundamentals.</span></h3>
              <p>
                I am a 3rd-year Computer Science & Engineering student specializing in Artificial Intelligence and Machine Learning.
                Rather than claiming senior-level mastery, I present my work as it is: honest technical growth, rigorous core experimentation, and a passion for data-driven systems.
              </p>
              <p>
                My focus spans algorithm design in C++, machine learning workflows in Python, structured data processing with Pandas and SQL, and backend service integration with Flask.
              </p>

              <div className="identity-bullets">
                <div className="bullet-item">
                  <Brain className="bullet-icon" size={20} />
                  <div>
                    <strong>AI & ML Focus</strong>
                    <span>Passionate about machine learning models, natural language processing, and clean API design.</span>
                  </div>
                </div>
                <div className="bullet-item">
                  <Code2 className="bullet-icon" size={20} />
                  <div>
                    <strong>Core CS Fundamentals</strong>
                    <span>Strong grounding in Data Structures, Relational Databases, and Object-Oriented principles.</span>
                  </div>
                </div>
                <div className="bullet-item">
                  <Rocket className="bullet-icon" size={20} />
                  <div>
                    <strong>Continuous Iteration</strong>
                    <span>Actively learning through practical code implementations, code verification engines, and team workflows.</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Gamified System Card / Achievements */}
            <div className="gamified-status-card">
              <div className="status-card-header">
                <Award size={18} />
                <h4>MILESTONE SYSTEM & ACHIEVEMENTS</h4>
              </div>
              <p className="gamified-card-intro">
                Interact with case studies and inspect credentials to unlock experience checkpoints.
              </p>

              <div className="xp-progress-wrapper">
                <div className="xp-label-row">
                  <span>PROGRESS TO NEXT LEVEL</span>
                  <span>{Math.round((unlockedXp / GAMIFICATION_DATA.maxXp) * 100)}%</span>
                </div>
                <div className="xp-track">
                  <div className="xp-fill" style={{ width: `${(unlockedXp / GAMIFICATION_DATA.maxXp) * 100}%` }} />
                </div>
              </div>

              <div className="achievements-list">
                {GAMIFICATION_DATA.achievements.map((ach) => {
                  const isUnlocked = unlockedAchievements.has(ach.id);
                  const Icon = ach.icon;
                  return (
                    <div 
                      key={ach.id} 
                      className={`achievement-item ${isUnlocked ? 'unlocked' : 'locked'}`}
                      onClick={() => unlockAchievement(ach.id, ach.xp, ach.title)}
                    >
                      <div className="ach-icon-box">
                        {isUnlocked ? <Icon size={16} /> : <Lock size={16} />}
                      </div>
                      <div className="ach-details">
                        <div className="ach-title-row">
                          <strong>{ach.title}</strong>
                          <small>+{ach.xp} XP</small>
                        </div>
                        <span>{ach.desc}</span>
                      </div>
                    </div>
                  );
                })}
              </div>

              {/* Easter Egg Trigger */}
              <div className="secret-easter-egg" onClick={handleEasterEggClick}>
                <small className="muted-sys-tag">
                  {secretUnlocked ? 'SYS_ALIAS: [BigBwOLF Unlocked]' : '[Click to inspect system tag]'}
                </small>
              </div>
            </div>
          </div>
        </section>

        {/* SKILLS / TECHNICAL STACK */}
        <section id="skills" className="section-block">
          <div className="section-header">
            <span className="section-number">02</span>
            <h2>TECHNICAL TOOLKIT</h2>
            <span className="section-line" />
          </div>

          <p className="section-intro">
            Categorized technical capabilities based on coursework, project development, and internship execution.
          </p>

          <div className="skills-grid">
            {SKILL_CATEGORIES.map((cat, idx) => {
              const CatIcon = cat.icon;
              return (
                <div 
                  key={idx} 
                  className="skill-category-card"
                  onClick={() => unlockAchievement('ds_mastery', 200, 'Skill Matrix Explored')}
                >
                  <div className="skill-cat-header">
                    <div className="skill-cat-icon-wrap" style={{ backgroundColor: `${cat.color}15`, color: cat.color }}>
                      <CatIcon size={22} />
                    </div>
                    <div>
                      <h3>{cat.category}</h3>
                      <small>{cat.description}</small>
                    </div>
                  </div>

                  <div className="skill-items-list">
                    {cat.skills.map((skill, sIdx) => (
                      <div key={sIdx} className="skill-row-item">
                        <div className="skill-name-row">
                          <strong className="skill-name">{skill.name}</strong>
                          <span className="skill-tag">{skill.level}</span>
                        </div>
                        <p className="skill-detail">{skill.detail}</p>
                      </div>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>
        </section>

        {/* PROJECTS & INTERACTIVE CASE STUDIES */}
        <section id="projects" className="section-block">
          <div className="section-header">
            <span className="section-number">03</span>
            <h2>PROJECT CASE STUDIES</h2>
            <span className="section-line" />
          </div>

          <p className="section-intro">
            Explorations into profile verification pipelines, automated dataset checking, and natural language AI.
          </p>

          <div className="projects-grid">
            {PROJECTS.map((proj) => (
              <div 
                key={proj.id} 
                className="project-card"
                onClick={() => {
                  setSelectedProject(proj);
                  unlockAchievement(proj.id === 'codeforces-verifier' ? 'cf_verifier' : 'first_ai', 300, proj.title);
                }}
              >
                <div className="proj-card-top">
                  <span className="proj-sys-code">{proj.n}</span>
                  <span className="proj-cat-badge">{proj.category}</span>
                </div>

                <h3 className="proj-title">{proj.title}</h3>
                <p className="proj-tagline">{proj.tagline}</p>

                <div className="proj-tech-stack">
                  {proj.technologies.map((t, tIdx) => (
                    <span key={tIdx} className="tech-pill">{t}</span>
                  ))}
                </div>

                <div className="proj-card-footer">
                  <span className="view-case-link">
                    EXPLORE CASE FILE
                    <ArrowUpRight size={16} />
                  </span>
                </div>
              </div>
            ))}
          </div>

          {/* CODEFORCES INTERACTIVE SIMULATOR */}
          <div className="cf-simulator-widget">
            <div className="sim-header">
              <Terminal size={18} className="sim-icon" />
              <div>
                <h4>LIVE DEMO: CODEFORCES VERIFICATION ENGINE</h4>
                <small>Simulate the Python verification pipeline with any Codeforces handle (e.g. 'aaryaman21')</small>
              </div>
            </div>

            <form onSubmit={handleSimulateCF} className="sim-form">
              <div className="input-group">
                <Search size={16} className="input-icon" />
                <input
                  type="text"
                  placeholder="Enter handle (e.g. aaryaman21, tourist, or fake_user)..."
                  value={cfSimulate.handle}
                  onChange={(e) => setCfSimulate({ ...cfSimulate, handle: e.target.value })}
                />
              </div>
              <button type="submit" className="btn-primary" disabled={cfSimulate.loading}>
                {cfSimulate.loading ? <RefreshCw className="spin" size={16} /> : 'RUN VERIFICATION'}
              </button>
            </form>

            {cfSimulate.result && (
              <motion.div 
                className="sim-result-box"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
              >
                <div className="result-header">
                  <span className={`status-badge ${cfSimulate.result.badgeClass}`}>
                    {cfSimulate.result.status}
                  </span>
                  <small className="timestamp">Processed at {cfSimulate.result.timestamp}</small>
                </div>
                
                <div className="result-details-grid">
                  <div>
                    <small>RATING / TRACK</small>
                    <strong>{cfSimulate.result.rating}</strong>
                  </div>
                  <div>
                    <small>MAX RANK</small>
                    <strong>{cfSimulate.result.maxRank}</strong>
                  </div>
                  <div>
                    <small>INSTITUTIONAL RECORD</small>
                    <strong>{cfSimulate.result.organization}</strong>
                  </div>
                </div>
              </motion.div>
            )}
          </div>
        </section>

        {/* EXPERIENCE / INTERNSHIP */}
        <section id="experience" className="section-block">
          <div className="section-header">
            <span className="section-number">04</span>
            <h2>TECHNICAL INTERNSHIP</h2>
            <span className="section-line" />
          </div>

          <div className="experience-timeline">
            {EXPERIENCE.map((exp, idx) => (
              <div 
                key={idx} 
                className="timeline-card"
                onClick={() => unlockAchievement('virtuoso_intern', 400, 'Virtuoso Netsoft Internship')}
              >
                <div className="timeline-header">
                  <div>
                    <span className="exp-duration-badge">{exp.duration}</span>
                    <h3 className="exp-role">{exp.role}</h3>
                    <h4 className="exp-company">{exp.company} — <span className="text-muted">{exp.department}</span></h4>
                  </div>
                  <span className="status-badge badge-success">{exp.status}</span>
                </div>

                <div className="exp-body">
                  <ul className="exp-bullets">
                    {exp.highlights.map((item, hIdx) => (
                      <li key={hIdx}>
                        <CheckCircle2 size={16} className="bullet-check" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="exp-footer">
                  <span className="label-sm">TECHNOLOGY EXPOSURE:</span>
                  <div className="tech-pill-row">
                    {exp.tech.map((t, tIdx) => (
                      <span key={tIdx} className="tech-pill">{t}</span>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* CERTIFICATIONS & CREDENTIALS */}
        <section id="certificates" className="section-block">
          <div className="section-header">
            <span className="section-number">05</span>
            <h2>ACADEMIC & PROFESSIONAL CERTIFICATES</h2>
            <span className="section-line" />
          </div>

          <p className="section-intro">
            Verified course completion certificates and academic milestone records.
          </p>

          <div className="certs-grid">
            {CERTIFICATES.map((cert, cIdx) => (
              <div 
                key={cIdx} 
                className="cert-card"
                onClick={() => {
                  setSelectedCert(cert);
                  unlockAchievement('ds_mastery', 200, 'Certificate Inspected');
                }}
              >
                <div className="cert-top">
                  <FileText size={20} className="cert-icon" />
                  <span className="cert-tag">{cert.tag}</span>
                </div>

                <h4 className="cert-title">{cert.title}</h4>
                <div className="cert-issuer">{cert.issuer}</div>

                <div className="cert-foot">
                  <span className="cert-date">{cert.date}</span>
                  <span className="cert-view-btn">
                    VIEW DOCUMENT
                    <ExternalLink size={14} />
                  </span>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* GITHUB INTEGRATION & PROFILES */}
        <section className="section-block">
          <div className="github-integration-card">
            <div className="gh-header">
              <GithubIcon size={28} />
              <div>
                <h3>GITHUB PROFILE INTEGRATION</h3>
                <a href={PROFILE.github} target="_blank" rel="noreferrer" className="gh-handle-link">
                  @aaryaman21 <ArrowUpRight size={14} />
                </a>
              </div>
            </div>

            <div className="gh-stats-grid">
              <div className="gh-stat">
                <small>PUBLIC REPOSITORIES</small>
                <strong>{githubData ? githubData.public_repos : '—'}</strong>
              </div>
              <div className="gh-stat">
                <small>FOLLOWERS</small>
                <strong>{githubData ? githubData.followers : '—'}</strong>
              </div>
              <div className="gh-stat">
                <small>DEVELOPMENT STACK</small>
                <strong>Python / C++ / Flask</strong>
              </div>
            </div>

            <div className="gh-links-row">
              <a href={PROFILE.linkedin} target="_blank" rel="noreferrer" className="social-pill">
                <LinkedinIcon size={16} />
                <span>LinkedIn</span>
              </a>
              <a href={PROFILE.leetcode} target="_blank" rel="noreferrer" className="social-pill">
                <Code2 size={16} />
                <span>LeetCode</span>
              </a>
              <a href={`mailto:${PROFILE.email}`} className="social-pill">
                <Mail size={16} />
                <span>Direct Email</span>
              </a>
            </div>
          </div>
        </section>

        {/* CONTACT SECTION */}
        <section id="contact" className="section-block contact-section">
          <div className="section-header">
            <span className="section-number">06</span>
            <h2>GET IN TOUCH</h2>
            <span className="section-line" />
          </div>

          <div className="contact-box">
            <h3>Let's build something <span className="text-accent">useful.</span></h3>
            <p>
              Open to machine learning internships, software development roles, technical project collaborations, and academic research discussions.
            </p>

            <a href={`mailto:${PROFILE.email}`} className="contact-email-large">
              {PROFILE.email}
              <ArrowUpRight size={28} />
            </a>

            <div className="contact-meta-footer">
              <span>KANWAR AARYAMAN SINGH</span>
              <span>B.TECH CSE (AI & ML) · 3RD YEAR</span>
              <span>PUNJAB, INDIA</span>
            </div>
          </div>
        </section>
      </main>

      {/* FOOTER */}
      <footer className="footer-bar">
        <span>© 2026 KANWAR AARYAMAN SINGH. ALL RIGHTS RESERVED.</span>
        <button onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })} className="back-to-top-btn">
          BACK TO TOP ↑
        </button>
      </footer>

      {/* PROJECT MODAL */}
      <AnimatePresence>
        {selectedProject && (
          <div className="modal-backdrop" onClick={() => setSelectedProject(null)}>
            <motion.div 
              className="modal-content"
              onClick={(e) => e.stopPropagation()}
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
            >
              <button className="modal-close-btn" onClick={() => setSelectedProject(null)}>
                <X size={20} />
              </button>

              <div className="modal-header">
                <span className="proj-sys-code">{selectedProject.n}</span>
                <h2>{selectedProject.title}</h2>
                <p className="proj-tagline">{selectedProject.tagline}</p>
              </div>

              <div className="modal-body">
                <div className="modal-section">
                  <h4>PROBLEM STATEMENT</h4>
                  <p>{selectedProject.problem}</p>
                </div>

                <div className="modal-section">
                  <h4>TECHNICAL APPROACH</h4>
                  <p>{selectedProject.approach}</p>
                </div>

                {selectedProject.states && (
                  <div className="modal-section">
                    <h4>SYSTEM STATES & AUDIT CLASSIFICATIONS</h4>
                    <div className="states-grid">
                      {selectedProject.states.map((st, i) => (
                        <div key={i} className="state-box">
                          <strong className={`status-badge badge-${st.status}`}>{st.label}</strong>
                          <p>{st.desc}</p>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                <div className="modal-section">
                  <h4>KEY LEARNINGS & TAKEAWAYS</h4>
                  <p>{selectedProject.learned}</p>
                </div>

                <div className="modal-section">
                  <h4>TECHNOLOGY STACK</h4>
                  <div className="proj-tech-stack">
                    {selectedProject.technologies.map((t, idx) => (
                      <span key={idx} className="tech-pill">{t}</span>
                    ))}
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* CERTIFICATE MODAL / PDF VIEWER */}
      <AnimatePresence>
        {selectedCert && (
          <div className="modal-backdrop" onClick={() => setSelectedCert(null)}>
            <motion.div 
              className="modal-content cert-modal-content"
              onClick={(e) => e.stopPropagation()}
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
            >
              <button className="modal-close-btn" onClick={() => setSelectedCert(null)}>
                <X size={20} />
              </button>

              <div className="modal-header">
                <span className="cert-tag">{selectedCert.tag}</span>
                <h2>{selectedCert.title}</h2>
                <p>{selectedCert.issuer} — {selectedCert.grade}</p>
              </div>

              <div className="cert-iframe-wrapper">
                <iframe 
                  src={`/certificates/${encodeURIComponent(selectedCert.file)}`} 
                  title={selectedCert.title}
                  width="100%" 
                  height="500px" 
                />
              </div>

              <div className="modal-footer-actions">
                <a 
                  href={`/certificates/${encodeURIComponent(selectedCert.file)}`} 
                  target="_blank" 
                  rel="noreferrer" 
                  className="btn-primary"
                >
                  <span>OPEN FULL PDF IN NEW TAB</span>
                  <ExternalLink size={16} />
                </a>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}

createRoot(document.getElementById('root')).render(<App />);
