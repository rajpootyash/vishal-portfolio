import React, { useState } from 'react';
import {
  Mail, Phone, MapPin, Linkedin, Github, ExternalLink,
  Server, Database, Cpu, Layout, ChevronRight, Code2,
  Layers, MessageSquare, Briefcase, Sun, Moon, Menu, X
} from 'lucide-react';

export default function App() {
  const [activeTab, setActiveTab] = useState('enterprise');
  const [isDark, setIsDark] = useState(true);
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  // Reusable theme classes for the main layout to keep JSX clean
  const theme = {
    bg: isDark ? 'bg-slate-950' : 'bg-slate-50',
    text: isDark ? 'text-slate-200' : 'text-slate-700',
    heading: isDark ? 'text-white' : 'text-slate-900',
    muted: isDark ? 'text-slate-400' : 'text-slate-600',
    border: isDark ? 'border-slate-800' : 'border-slate-200',
    nav: isDark ? 'bg-slate-950/80' : 'bg-white/80',
    menuBg: isDark ? 'bg-slate-900' : 'bg-white',
  };

  const toggleMenu = () => setIsMenuOpen(!isMenuOpen);
  const profileImage = new URL('/Vishal.jpeg', import.meta.url).href;

  return (
    // overflow-x-hidden prevents background blurs from breaking mobile width
    <div className={`min-h-screen overflow-x-hidden font-sans selection:bg-cyan-500/30 transition-colors duration-500 ${theme.bg} ${theme.text}`}>

      {/* Navbar */}
      <nav className={`fixed top-0 w-full z-50 backdrop-blur-md border-b transition-colors duration-500 ${theme.nav} ${theme.border}`}>
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-4 flex justify-between items-center">
          <div className="text-xl font-bold tracking-tighter bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent z-50">
            VT.
          </div>

          {/* Desktop Nav */}
          <div className={`hidden md:flex space-x-8 text-sm font-medium ${theme.muted}`}>
            <a href="#about" className="hover:text-cyan-500 transition-colors">About</a>
            <a href="#experience" className="hover:text-cyan-500 transition-colors">Experience</a>
            <a href="#projects" className="hover:text-cyan-500 transition-colors">Projects</a>
            <a href="#skills" className="hover:text-cyan-500 transition-colors">Skills</a>
          </div>

          <div className="flex items-center gap-3 sm:gap-4 z-50">
            {/* Theme Toggle Button */}
            <button
              onClick={() => setIsDark(!isDark)}
              className={`p-2 rounded-full transition-all duration-300 ${isDark ? 'bg-slate-800 text-amber-400 hover:bg-slate-700' : 'bg-slate-200 text-slate-700 hover:bg-slate-300 hover:shadow-inner'}`}
              aria-label="Toggle Theme"
            >
              {isDark ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
            </button>

            <a href="#contact" className={`hidden sm:block px-5 py-2 border rounded-full text-sm font-medium transition-all ${isDark ? 'bg-cyan-500/10 text-cyan-400 border-cyan-500/20 hover:bg-cyan-500 hover:text-slate-950' : 'bg-cyan-50 text-cyan-700 border-cyan-200 hover:bg-cyan-600 hover:text-white'}`}>
              Let's Talk
            </a>

            {/* Mobile Menu Toggle */}
            <button
              onClick={toggleMenu}
              className={`md:hidden p-2 rounded-lg transition-colors ${isDark ? 'text-slate-300 hover:bg-slate-800' : 'text-slate-700 hover:bg-slate-200'}`}
            >
              {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>

        {/* Mobile Menu Dropdown */}
        <div className={`md:hidden absolute top-full left-0 w-full border-b transition-all duration-300 ease-in-out ${isMenuOpen ? 'opacity-100 visible' : 'opacity-0 invisible pointer-events-none'} ${theme.menuBg} ${theme.border}`}>
          <div className={`flex flex-col px-6 py-4 space-y-4 font-medium ${theme.text}`}>
            <a href="#about" onClick={toggleMenu} className="hover:text-cyan-500">About</a>
            <a href="#experience" onClick={toggleMenu} className="hover:text-cyan-500">Experience</a>
            <a href="#projects" onClick={toggleMenu} className="hover:text-cyan-500">Projects</a>
            <a href="#skills" onClick={toggleMenu} className="hover:text-cyan-500">Skills</a>
            <a href="#contact" onClick={toggleMenu} className="text-cyan-500 font-bold pt-2 border-t border-current/10">Let's Talk</a>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="pt-32 pb-16 sm:pb-20 px-4 sm:px-6 max-w-6xl mx-auto relative flex flex-col items-center text-center">
        {/* Adjusted blur sizes for mobile */}
        <div className={`absolute top-20 left-1/2 -translate-x-1/2 w-[300px] md:w-[600px] h-[300px] md:h-[400px] blur-[100px] md:blur-[120px] rounded-full pointer-events-none transition-colors duration-500 ${isDark ? 'bg-cyan-500/10' : 'bg-cyan-300/20'}`}></div>

        <div className={`inline-flex items-center space-x-2 px-3 py-1 rounded-full border text-xs sm:text-sm mb-6 animate-fade-in-up transition-colors ${isDark ? 'bg-slate-900 border-slate-800 text-cyan-400' : 'bg-cyan-50 border-cyan-200 text-cyan-700 shadow-sm'}`}>
          <span className="relative flex h-2 w-2">
            <span className={`animate-ping absolute inline-flex h-full w-full rounded-full opacity-75 ${isDark ? 'bg-cyan-400' : 'bg-cyan-500'}`}></span>
            <span className={`relative inline-flex rounded-full h-2 w-2 ${isDark ? 'bg-cyan-500' : 'bg-cyan-600'}`}></span>
          </span>
          <span>Available for new opportunities</span>
        </div>

        {/* Scaled typography for mobile */}
        <h1 className="text-4xl sm:text-5xl md:text-7xl font-extrabold tracking-tight mb-6 z-10 transition-colors">
          Hi, I'm <span className={theme.heading}>Vishal Trivedi</span>
          <br className="hidden md:block" />
          <span className="block mt-2 md:inline md:mt-0 bg-gradient-to-r from-cyan-400 via-blue-500 to-indigo-500 bg-clip-text text-transparent">
            Full Stack .Net & AI Engineer
          </span>
        </h1>

        <p className={`text-base sm:text-lg md:text-xl max-w-2xl mb-8 sm:mb-10 z-10 leading-relaxed px-2 sm:px-0 transition-colors ${theme.muted}`}>
          Architecting scalable backend systems, distributed architectures, and high-performance web applications.
          Pioneering the integration of LLMs and agent-based AI into enterprise platforms.
        </p>

        <div className="flex items-center justify-center mb-8 z-10">
          <div className="w-44 h-44 rounded-full overflow-hidden border-4 border-cyan-400/30 shadow-2xl">
            <img src={profileImage} alt="Vishal Trivedi" className="w-full h-full object-cover" />
          </div>
        </div>

        <div className="flex flex-col sm:flex-row w-full sm:w-auto gap-4 z-10 px-4 sm:px-0">
          <a href="#projects" className={`px-8 py-3.5 sm:py-3 font-semibold rounded-lg transition-all flex items-center justify-center gap-2 ${isDark ? 'bg-white text-slate-950 hover:bg-slate-200' : 'bg-slate-900 text-white hover:bg-slate-800 hover:shadow-lg'}`}>
            View My Work <ChevronRight className="w-4 h-4" />
          </a>
          <a href="mailto:tvishal412200@gmail.com" className={`px-8 py-3.5 sm:py-3 font-semibold rounded-lg border transition-all flex items-center justify-center gap-2 ${isDark ? 'bg-slate-900 text-white border-slate-800 hover:border-slate-700' : 'bg-white text-slate-900 border-slate-300 hover:bg-slate-50 hover:shadow-sm'}`}>
            <Mail className="w-4 h-4" /> Contact Me
          </a>
        </div>
      </section>

      {/* Experience Showcase */}
      <section id="experience" className={`py-16 sm:py-20 border-y transition-colors duration-500 px-4 sm:px-6 ${isDark ? 'bg-slate-900/50 border-slate-800' : 'bg-slate-100/50 border-slate-200'}`}>
        <div className="max-w-4xl mx-auto">
          <h2 className={`text-2xl sm:text-3xl font-bold mb-10 sm:mb-12 flex items-center gap-3 ${theme.heading}`}>
            <Briefcase className={isDark ? "text-cyan-400" : "text-cyan-600"} /> Professional Experience
          </h2>

          <div className={`relative pl-6 sm:pl-8 border-l ${isDark ? 'border-slate-800' : 'border-slate-300'}`}>
            <div className={`absolute w-4 h-4 rounded-full -left-[8.5px] top-1 ${isDark ? 'bg-cyan-500 shadow-[0_0_15px_rgba(6,182,212,0.6)]' : 'bg-cyan-500 shadow-[0_0_10px_rgba(6,182,212,0.4)] ring-4 ring-slate-100/50'}`}></div>

            <div className="mb-2 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
              <h3 className={`text-xl sm:text-2xl font-bold transition-colors ${theme.heading}`}>Full Stack Developer</h3>
              <span className={`font-mono text-xs sm:text-sm self-start sm:self-auto px-3 py-1 rounded-full border transition-colors ${isDark ? 'bg-cyan-950/30 text-cyan-400 border-cyan-900/50' : 'bg-cyan-50 text-cyan-700 border-cyan-200'}`}>
                2023 - Present
              </span>
            </div>
            <div className={`text-base sm:text-lg font-medium mb-6 transition-colors ${theme.muted}`}>Technosys Services Pvt. Ltd.</div>

            <div className={`space-y-4 text-sm sm:text-base transition-colors ${isDark ? 'text-slate-300' : 'text-slate-600'}`}>
              <div className="flex gap-3">
                <ChevronRight className={`w-5 h-5 shrink-0 mt-0.5 ${isDark ? 'text-blue-500' : 'text-blue-600'}`} />
                <p>Designed and implemented scalable REST API architectures serving high-volume government and enterprise platforms.</p>
              </div>
              <div className="flex gap-3">
                <ChevronRight className={`w-5 h-5 shrink-0 mt-0.5 ${isDark ? 'text-blue-500' : 'text-blue-600'}`} />
                <p>
                  <strong className={theme.heading}>Reduced API response latency by ~35%</strong> through query optimization, indexing strategies, and Dapper-based data access.
                </p>
              </div>
              <div className="flex gap-3">
                <ChevronRight className={`w-5 h-5 shrink-0 mt-0.5 ${isDark ? 'text-blue-500' : 'text-blue-600'}`} />
                <p>
                  <strong className={theme.heading}>Improved SQL Server performance by ~40%</strong> via schema refinement and optimized joins.
                </p>
              </div>
              <div className="flex gap-3">
                <ChevronRight className={`w-5 h-5 shrink-0 mt-0.5 ${isDark ? 'text-blue-500' : 'text-blue-600'}`} />
                <p>Integrated <strong className={theme.heading}>RabbitMQ</strong> for asynchronous event-driven processing and <strong className={theme.heading}>Hangfire</strong> for background job orchestration.</p>
              </div>
              <div className="flex gap-3">
                <ChevronRight className={`w-5 h-5 shrink-0 mt-0.5 ${isDark ? 'text-blue-500' : 'text-blue-600'}`} />
                <p>Built real-time notification systems using <strong className={theme.heading}>SignalR</strong> and architected backend services for biometric/face recognition-based attendance systems.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Projects Section */}
      <section id="projects" className="py-16 sm:py-24 px-4 sm:px-6 max-w-6xl mx-auto">
        <div className="text-center mb-10 sm:mb-16">
          <h2 className={`text-2xl sm:text-3xl md:text-4xl font-bold mb-4 transition-colors ${theme.heading}`}>Featured Engineering</h2>
          <p className={`text-sm sm:text-base max-w-2xl mx-auto transition-colors ${theme.muted}`}>A selection of high-impact enterprise systems and cutting-edge AI integrations I've architected and built.</p>
        </div>

        {/* Responsive Project Tabs */}
        <div className="flex justify-center mb-10 sm:mb-12">
          <div className={`flex flex-col sm:flex-row w-full sm:w-auto p-1 rounded-xl border transition-colors ${isDark ? 'bg-slate-900 border-slate-800' : 'bg-slate-200/50 border-slate-300'}`}>
            <button
              onClick={() => setActiveTab('enterprise')}
              className={`px-4 sm:px-6 py-3 sm:py-2.5 rounded-lg text-sm sm:text-base font-medium transition-all ${activeTab === 'enterprise'
                ? (isDark ? 'bg-slate-800 text-white shadow-sm' : 'bg-white text-slate-900 shadow-sm border border-slate-200')
                : (isDark ? 'text-slate-400 hover:text-white' : 'text-slate-600 hover:text-slate-900')
                }`}
            >
              Enterprise Systems
            </button>
            <button
              onClick={() => setActiveTab('ai')}
              className={`px-4 sm:px-6 py-3 sm:py-2.5 mt-1 sm:mt-0 rounded-lg text-sm sm:text-base font-medium transition-all ${activeTab === 'ai'
                ? (isDark ? 'bg-gradient-to-r from-indigo-500/20 to-cyan-500/20 text-cyan-400 shadow-sm border border-cyan-500/20' : 'bg-gradient-to-r from-indigo-50 to-cyan-50 text-cyan-700 shadow-sm border border-cyan-200')
                : (isDark ? 'text-slate-400 hover:text-white' : 'text-slate-600 hover:text-slate-900')
                }`}
            >
              AI & LLM Platforms
            </button>
          </div>
        </div>

        {/* Projects Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">

          {activeTab === 'enterprise' && (
            <>
              <ProjectCard
                isDark={isDark}
                title="Distributed Email Platform"
                subtitle="Gmail-like System with Campaign Engine"
                description="Architected a full-stack email system with inbox, drafts, and threaded conversations. Implemented asynchronous message queues for scalable processing."
                tags={['React', 'ASP.NET Core', 'SQL Server', 'RabbitMQ', 'Hangfire', 'SignalR']}
                icon={<Mail className={`w-6 h-6 ${isDark ? 'text-blue-400' : 'text-blue-600'}`} />}
                highlights={[
                  "Designed async queue system via RabbitMQ",
                  "Background retry & scheduling via Hangfire",
                  "Real-time delivery status via SignalR"
                ]}
              />
              <ProjectCard
                isDark={isDark}
                title="Workforce Deployment Platform"
                subtitle="Kumbh Authority • kumbh25.in"
                description="Designed backend architecture for large-scale personnel deployment, duty tracking, and location-restricted attendance validation."
                tags={['REST APIs', 'Face Recognition', 'Location Auth', 'Security']}
                icon={<MapPin className={`w-6 h-6 ${isDark ? 'text-emerald-400' : 'text-emerald-600'}`} />}
                highlights={[
                  "Face Recognition REST API integration",
                  "Scalable duty allocation model",
                  "Secure audit tracking"
                ]}
                link="http://kumbh25.in/"
              />
              <ProjectCard
                isDark={isDark}
                title="Inspection & Reporting System"
                subtitle="UP Education Dept • otm.technosysservice.org"
                description="Architected a mobile-integrated inspection platform with structured reporting pipelines and an analytics-ready schema."
                tags={['Architecture', 'Analytics', 'Data Pipelines', 'React']}
                icon={<Layout className={`w-6 h-6 ${isDark ? 'text-amber-400' : 'text-amber-600'}`} />}
                highlights={[
                  "Mobile-integrated reporting pipelines",
                  "Student & teacher management modules",
                  "Analytics-ready database schema"
                ]}
                link="http://otm.technosysservice.org/"
              />
              <ProjectCard
                isDark={isDark}
                title="Event Management System"
                subtitle="Sports Federation (SGFI)"
                description="Designed an end-to-end athlete registration, tournament scheduling, and result publishing platform."
                tags={['Dapper', 'SQL Optimization', 'Multi-tenant']}
                icon={<Layers className={`w-6 h-6 ${isDark ? 'text-purple-400' : 'text-purple-600'}`} />}
                highlights={[
                  "Optimized queries using Dapper",
                  "Indexed query execution",
                  "Multi-role access system"
                ]}
              />
            </>
          )}

          {activeTab === 'ai' && (
            <>
              <ProjectCard
                isDark={isDark}
                title="AI Resume Intelligence Engine"
                subtitle="LLM Integration & Prompt Engineering"
                description="Designed an LLM-powered engine with structured scoring, keyword alignment analysis, and semantic resume-to-job comparison."
                tags={['LLMs', 'Prompt Engineering', 'Semantic Analysis', 'Data Persistence']}
                icon={<Cpu className={`w-6 h-6 ${isDark ? 'text-cyan-400' : 'text-cyan-600'}`} />}
                highlights={[
                  "Semantic comparison using prompt engineering",
                  "Structured feedback generation pipeline",
                  "Multi-resume benchmarking"
                ]}
                isAi={true}
              />
              <ProjectCard
                isDark={isDark}
                title="LLM Database Agent System"
                subtitle="Natural Language to SQL"
                description="Agent-based AI architecture where agents represent relational tables to infer multi-table reasoning and generate safe SQL."
                tags={['Agent Architecture', 'NL→SQL', 'Schema Injection', 'Security']}
                icon={<Database className={`w-6 h-6 ${isDark ? 'text-cyan-400' : 'text-cyan-600'}`} />}
                highlights={[
                  "Schema-aware NL to SQL generation",
                  "Validation layer preventing unsafe execution",
                  "Multi-table join inference logic"
                ]}
                isAi={true}
              />
              <ProjectCard
                isDark={isDark}
                title="AI Smart Learning Platform"
                subtitle="Generative EdTech Workflow"
                description="Architected an AI content generation pipeline triggered by PDF uploads to create learning paths, quizzes, and teaching guides."
                tags={['AI Orchestration', 'Multi-stage Workflow', 'Generative UI']}
                icon={<Code2 className={`w-6 h-6 ${isDark ? 'text-cyan-400' : 'text-cyan-600'}`} />}
                highlights={[
                  "Multi-stage LLM workflow (Quizzes, Guides, Images)",
                  "Human-in-the-loop editing cycle",
                  "Secure prompt management & version control"
                ]}
                isAi={true}
              />
              <ProjectCard
                isDark={isDark}
                title="AI SMS Conversational System"
                subtitle="Twilio + LLM Orchestration"
                description="Webhook-driven conversational AI system managing contextual prompt construction and conversational state over SMS."
                tags={['Twilio', 'Webhooks', 'Context Management', 'State Handling']}
                icon={<MessageSquare className={`w-6 h-6 ${isDark ? 'text-cyan-400' : 'text-cyan-600'}`} />}
                highlights={[
                  "Backend orchestration layer",
                  "Conversational state handling",
                  "Response normalization pipeline"
                ]}
                isAi={true}
              />
            </>
          )}

        </div>
      </section>

      {/* Skills Matrix */}
      <section id="skills" className={`py-16 sm:py-20 border-t transition-colors duration-500 px-4 sm:px-6 ${isDark ? 'bg-slate-900/30 border-slate-800' : 'bg-slate-100/50 border-slate-200'}`}>
        <div className="max-w-6xl mx-auto">
          <h2 className={`text-2xl sm:text-3xl font-bold mb-10 sm:mb-12 text-center transition-colors ${theme.heading}`}>Technical Arsenal</h2>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8">
            <SkillCategory
              isDark={isDark}
              title="Backend Architecture"
              icon={<Server className={`w-5 h-5 ${isDark ? 'text-blue-500' : 'text-blue-600'}`} />}
              skills={['C# / .NET Core', 'ASP.NET MVC', 'REST / Minimal APIs', 'RabbitMQ', 'Hangfire', 'SignalR']}
            />
            <SkillCategory
              isDark={isDark}
              title="Frontend Ecosystem"
              icon={<Layout className={`w-5 h-5 ${isDark ? 'text-emerald-500' : 'text-emerald-600'}`} />}
              skills={['React.js', 'TypeScript', 'Redux / Zustand', 'Dexie.js', 'React Router', 'Recharts / React Flow']}
            />
            <SkillCategory
              isDark={isDark}
              title="Data & Storage"
              icon={<Database className={`w-5 h-5 ${isDark ? 'text-amber-500' : 'text-amber-600'}`} />}
              skills={['SQL Server', 'PostgreSQL', 'Dapper ORM', 'Schema Optimization', 'Indexing Strategies']}
            />
            <SkillCategory
              isDark={isDark}
              title="AI & LLM Integration"
              icon={<Cpu className={`w-5 h-5 ${isDark ? 'text-cyan-500' : 'text-cyan-600'}`} />}
              skills={['Prompt Engineering', 'Agent-Based Architecture', 'Schema Injection', 'NL → SQL', 'Python', 'LLM Orchestration']}
            />
          </div>
        </div>
      </section>

      {/* Footer / Contact */}
      <footer id="contact" className={`py-16 border-t px-4 sm:px-6 transition-colors duration-500 ${isDark ? 'bg-slate-950 border-slate-800' : 'bg-slate-50 border-slate-200'}`}>
        <div className="max-w-4xl mx-auto text-center">
          <h2 className={`text-2xl sm:text-3xl font-bold mb-6 transition-colors ${theme.heading}`}>Ready to build something impactful?</h2>
          <p className={`text-sm sm:text-base mb-10 transition-colors ${theme.muted}`}>
            Whether you need a robust distributed backend or cutting-edge AI integration, I have the experience to deliver scalable solutions.
          </p>

          <div className="flex flex-col sm:flex-row flex-wrap justify-center gap-4 sm:gap-6 mb-12">
            <ContactPill isDark={isDark} icon={<Mail />} text="tvishal412200@gmail.com" href="mailto:tvishal412200@gmail.com" />
            <ContactPill isDark={isDark} icon={<Phone />} text="+91 7380668808" href="tel:+917380668808" />
            <ContactPill isDark={isDark} icon={<MapPin />} text="Lucknow, India" />
            <ContactPill isDark={isDark} icon={<Linkedin />} text="LinkedIn" href="https://linkedin.com" />
          </div>

          <div className={`text-sm transition-colors ${isDark ? 'text-slate-600' : 'text-slate-400'}`}>
            © {new Date().getFullYear()} Vishal Trivedi. All rights reserved.
          </div>
        </div>
      </footer>
    </div>
  );
}

/* Sub-components */

function ProjectCard({ title, subtitle, description, tags, icon, highlights, link, isAi = false, isDark }) {
  const bgClass = isDark
    ? (isAi ? 'bg-slate-900 border-cyan-500/30 hover:shadow-[0_10px_30px_-10px_rgba(6,182,212,0.3)] hover:border-cyan-400/50' : 'bg-slate-900 border-slate-800 hover:border-slate-600')
    : (isAi ? 'bg-white border-cyan-200 shadow-sm hover:shadow-md hover:border-cyan-400' : 'bg-white border-slate-200 shadow-sm hover:shadow-md hover:border-slate-400');

  const iconBgClass = isAi
    ? (isDark ? 'bg-cyan-500/10' : 'bg-cyan-50')
    : (isDark ? 'bg-slate-800' : 'bg-slate-100');

  const tagClass = isAi
    ? (isDark ? 'bg-cyan-950/30 text-cyan-300 border-cyan-900/50' : 'bg-cyan-50 text-cyan-700 border-cyan-200')
    : (isDark ? 'bg-slate-800 text-slate-300 border-slate-700' : 'bg-slate-100 text-slate-700 border-slate-200');

  return (
    <div className={`p-5 sm:p-6 rounded-2xl border transition-all duration-300 hover:-translate-y-1 flex flex-col h-full ${bgClass}`}>
      <div className="flex justify-between items-start mb-4">
        <div className={`p-3 rounded-lg transition-colors ${iconBgClass}`}>
          {icon}
        </div>
        {link && (
          <a href={link} target="_blank" rel="noreferrer" className={`transition-colors p-2 -mr-2 -mt-2 ${isDark ? 'text-slate-400 hover:text-white' : 'text-slate-400 hover:text-slate-900'}`}>
            <ExternalLink className="w-5 h-5" />
          </a>
        )}
      </div>

      <h3 className={`text-lg sm:text-xl font-bold mb-1 transition-colors ${isDark ? 'text-white' : 'text-slate-900'}`}>{title}</h3>
      <p className={`text-sm font-medium mb-3 sm:mb-4 transition-colors ${isDark ? 'text-blue-400' : 'text-blue-600'}`}>{subtitle}</p>
      <p className={`mb-5 sm:mb-6 text-sm leading-relaxed transition-colors ${isDark ? 'text-slate-400' : 'text-slate-600'}`}>{description}</p>

      <ul className="space-y-2 mb-6">
        {highlights.map((highlight, idx) => (
          <li key={idx} className={`text-sm flex items-start gap-2 transition-colors ${isDark ? 'text-slate-300' : 'text-slate-600'}`}>
            <span className={`w-1.5 h-1.5 rounded-full mt-1.5 shrink-0 ${isAi ? (isDark ? 'bg-cyan-500' : 'bg-cyan-600') : (isDark ? 'bg-blue-500' : 'bg-blue-600')}`} />
            {highlight}
          </li>
        ))}
      </ul>

      <div className="flex flex-wrap gap-2 mt-auto pt-4">
        {tags.map((tag, idx) => (
          <span key={idx} className={`text-xs px-2.5 py-1 rounded-md font-medium border transition-colors ${tagClass}`}>
            {tag}
          </span>
        ))}
      </div>
    </div>
  );
}

function SkillCategory({ title, icon, skills, isDark }) {
  return (
    <div className={`p-5 sm:p-6 rounded-2xl border transition-colors duration-500 ${isDark ? 'bg-slate-900/50 border-slate-800' : 'bg-white border-slate-200 shadow-sm'}`}>
      <div className="flex items-center gap-3 mb-5 sm:mb-6">
        {icon}
        <h3 className={`text-base sm:text-lg font-bold transition-colors ${isDark ? 'text-white' : 'text-slate-900'}`}>{title}</h3>
      </div>
      <div className="flex flex-wrap gap-2">
        {skills.map((skill, idx) => (
          <span key={idx} className={`text-xs sm:text-sm px-3 py-1.5 rounded-lg border transition-colors ${isDark ? 'bg-slate-800/80 text-slate-300 border-slate-700' : 'bg-slate-50 text-slate-700 border-slate-200'}`}>
            {skill}
          </span>
        ))}
      </div>
    </div>
  );
}

function ContactPill({ icon, text, href, isDark }) {
  const content = (
    <>
      {React.cloneElement(icon, { className: "w-4 h-4 shrink-0" })}
      <span className="truncate">{text}</span>
    </>
  );

  const baseClasses = `flex items-center justify-center gap-2 px-4 py-3 sm:py-2 border rounded-xl sm:rounded-full text-sm font-medium transition-all duration-300 ${isDark
    ? 'bg-slate-900 border-slate-800 text-slate-300 hover:bg-slate-800 hover:text-white hover:border-slate-700'
    : 'bg-white border-slate-200 text-slate-700 shadow-sm hover:bg-slate-50 hover:text-slate-900 hover:border-slate-400'
    }`;

  if (href) {
    return (
      <a href={href} target={href.startsWith('http') ? "_blank" : "_self"} rel="noreferrer" className={baseClasses}>
        {content}
      </a>
    );
  }

  return (
    <div className={baseClasses}>
      {content}
    </div>
  );
}