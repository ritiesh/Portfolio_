import { useState, useEffect } from 'react';

// Custom SVG Icons
const Menu = ({ size = 24 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <line x1="3" y1="6" x2="21" y2="6"></line>
    <line x1="3" y1="12" x2="21" y2="12"></line>
    <line x1="3" y1="18" x2="21" y2="18"></line>
  </svg>
);

const X = ({ size = 24 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <line x1="18" y1="6" x2="6" y2="18"></line>
    <line x1="6" y1="6" x2="18" y2="18"></line>
  </svg>
);

const ExternalLink = ({ size = 24 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"></path>
    <polyline points="15 3 21 3 21 9"></polyline>
    <line x1="10" y1="14" x2="21" y2="3"></line>
  </svg>
);

const Github = ({ size = 24 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor">
    <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v 3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"/>
  </svg>
);

const Linkedin = ({ size = 24 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor">
    <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.475-2.236-1.986-2.236-1.081 0-1.722.722-2.004 1.418-.103.249-.129.597-.129.946v5.441h-3.554s.016-8.789 0-9.692h3.554v1.371c.429-.661 1.196-1.6 2.905-1.6 2.121 0 3.71 1.388 3.71 4.374v5.547zM5.337 8.855c-1.144 0-1.915-.759-1.915-1.71 0-.955.77-1.71 1.954-1.71 1.188 0 1.915.755 1.937 1.71 0 .951-.749 1.71-1.976 1.71zm1.581 11.597H3.635V9.759h3.283v10.693zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.225 0z"/>
  </svg>
);

const Mail = ({ size = 24 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <rect x="2" y="4" width="20" height="16" rx="2"></rect>
    <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"></path>
  </svg>
);

const Code2 = ({ size = 24 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <path d="M10 11L3 17M21 6L14 12"></path>
    <polyline points="21 6 15 0 3 12 9 18 21 6"></polyline>
  </svg>
);

const Database = ({ size = 24 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <ellipse cx="12" cy="5" rx="9" ry="3"></ellipse>
    <path d="M3 5V19a9 3 0 0 0 18 0V5"></path>
    <ellipse cx="12" cy="19" rx="9" ry="3"></ellipse>
  </svg>
);

const Zap = ({ size = 24 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"></polygon>
  </svg>
);

const Portfolio = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('home');
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (id) => {
    setActiveSection(id);
    setIsMenuOpen(false);
    const element = document.getElementById(id);
    element?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="bg-white text-gray-900 overflow-hidden">
      {/* Navigation */}
      <nav className={`fixed w-full top-0 z-50 transition-all duration-300 ${isScrolled ? 'bg-white shadow-lg' : 'bg-transparent'}`}>
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex justify-between items-center">
          <div className="text-2xl font-bold bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent">
            RV
          </div>
          
          {/* Desktop Menu */}
          <div className="hidden md:flex space-x-8">
            {['home', 'about', 'projects', 'skills', 'contact'].map((item) => (
              <button
                key={item}
                onClick={() => scrollToSection(item)}
                className={`capitalize font-medium transition-colors ${activeSection === item ? 'text-indigo-600' : 'text-gray-700 hover:text-indigo-600'}`}
              >
                {item}
              </button>
            ))}
          </div>

          {/* Mobile Menu Button */}
          <button
            className="md:hidden"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <div className="md:hidden bg-white border-t border-gray-200 px-4 py-4 space-y-3">
            {['home', 'about', 'projects', 'skills', 'contact'].map((item) => (
              <button
                key={item}
                onClick={() => scrollToSection(item)}
                className="block w-full text-left capitalize font-medium text-gray-700 hover:text-indigo-600"
              >
                {item}
              </button>
            ))}
          </div>
        )}
      </nav>

      {/* Hero Section */}
      <section id="home" className="min-h-screen flex items-center justify-center relative overflow-hidden pt-20 bg-gradient-to-br from-indigo-50 via-white to-purple-50">
        {/* Animated Background */}
        <div className="absolute inset-0 -z-10">
          <div className="absolute top-20 left-10 w-72 h-72 bg-indigo-300 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob"></div>
          <div className="absolute top-40 right-10 w-72 h-72 bg-purple-300 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob animation-delay-2000"></div>
          <div className="absolute -bottom-8 left-20 w-72 h-72 bg-pink-300 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob animation-delay-4000"></div>
        </div>

        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center z-10">
          <div className="mb-8 animate-fade-in">
            <div className="inline-block px-4 py-2 bg-indigo-100 rounded-full mb-6">
              <span className="text-indigo-700 font-semibold text-sm">Welcome to my portfolio</span>
            </div>
          </div>

          <h1 className="text-6xl sm:text-7xl font-bold mb-6 leading-tight animate-fade-in-delay-1">
            Ritiesh <span className="bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent">Varatharajan</span>
          </h1>

          <p className="text-xl sm:text-2xl text-gray-600 mb-8 animate-fade-in-delay-2 max-w-2xl mx-auto">
            Full-Stack Software Engineer crafting scalable solutions with React, Spring Boot & modern databases
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center mb-12 animate-fade-in-delay-3">
            <button
              onClick={() => scrollToSection('projects')}
              className="px-8 py-4 bg-gradient-to-r from-indigo-600 to-purple-600 text-white rounded-lg font-semibold hover:shadow-xl transition-all hover:scale-105"
            >
              View My Work
            </button>
            <button
              onClick={() => scrollToSection('contact')}
              className="px-8 py-4 border-2 border-indigo-600 text-indigo-600 rounded-lg font-semibold hover:bg-indigo-50 transition-all"
            >
              Get in Touch
            </button>
          </div>

          <div className="flex justify-center gap-6 animate-fade-in-delay-4">
            <a href="https://github.com/ritiesh" target="_blank" rel="noopener noreferrer" className="p-3 bg-white rounded-full shadow-lg hover:shadow-xl transition-all hover:scale-110">
              <Github size={24} className="text-gray-700" />
            </a>
            <a href="https://linkedin.com/in/RitieshVaratharajan" target="_blank" rel="noopener noreferrer" className="p-3 bg-white rounded-full shadow-lg hover:shadow-xl transition-all hover:scale-110">
              <Linkedin size={24} className="text-indigo-600" />
            </a>
            <a href="mailto:ritieshvaratharajan12@gmail.com" className="p-3 bg-white rounded-full shadow-lg hover:shadow-xl transition-all hover:scale-110">
              <Mail size={24} className="text-purple-600" />
            </a>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-20 px-4 sm:px-6 lg:px-8 bg-white">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-4xl font-bold mb-4 text-center">About Me</h2>
          <div className="h-1 w-20 bg-gradient-to-r from-indigo-600 to-purple-600 mx-auto mb-12"></div>

          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <p className="text-gray-700 text-lg mb-6 leading-relaxed">
                I'm a results-driven Software Engineer with hands-on experience in full-stack development. Currently at <span className="font-semibold text-indigo-600">Tata Consultancy Services (TCS)</span>, I'm building scalable REST APIs and database solutions in the insurance domain.
              </p>
              <p className="text-gray-700 text-lg mb-6 leading-relaxed">
                With a strong foundation in Data Structures, Algorithms, and Object-Oriented Programming, I've solved 100+ problems on competitive programming platforms. My passion lies in creating efficient, maintainable code that solves real-world problems.
              </p>
              <p className="text-gray-700 text-lg leading-relaxed">
                I graduated with a <span className="font-semibold">B.Tech in Information Technology (CGPA: 9.1/10.0)</span> from Bannari Amman Institute of Technology and have been recognized as a finalist in BITHACKS Hackathon.
              </p>
            </div>

            <div className="bg-gradient-to-br from-indigo-50 to-purple-50 p-8 rounded-xl border border-indigo-100">
              <div className="space-y-6">
                <div className="flex items-start gap-4">
                  <div className="p-3 bg-indigo-600 rounded-lg mt-1">
                    <Code2 size={20} className="text-white" />
                  </div>
                  <div>
                    <h3 className="font-bold text-gray-900 mb-1">Full-Stack Developer</h3>
                    <p className="text-gray-600 text-sm">React, Spring Boot, REST APIs</p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="p-3 bg-purple-600 rounded-lg mt-1">
                    <Database size={20} className="text-white" />
                  </div>
                  <div>
                    <h3 className="font-bold text-gray-900 mb-1">Database Expert</h3>
                    <p className="text-gray-600 text-sm">PostgreSQL, MySQL, Data Optimization</p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="p-3 bg-pink-600 rounded-lg mt-1">
                    <Zap size={20} className="text-white" />
                  </div>
                  <div>
                    <h3 className="font-bold text-gray-900 mb-1">Problem Solver</h3>
                    <p className="text-gray-600 text-sm">100+ DSA problems solved</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Projects Section */}
      <section id="projects" className="py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-gray-50 to-indigo-50">
        <div className="max-w-5xl mx-auto">
          <h2 className="text-4xl font-bold mb-4 text-center">Featured Projects</h2>
          <div className="h-1 w-20 bg-gradient-to-r from-indigo-600 to-purple-600 mx-auto mb-12"></div>

          <div className="grid md:grid-cols-2 gap-8">
            {/* Project 1 */}
            <div className="bg-white rounded-xl shadow-lg hover:shadow-2xl transition-all overflow-hidden group border border-gray-100">
              <div className="h-48 bg-gradient-to-br from-indigo-600 to-purple-600 relative overflow-hidden">
                <div className="absolute inset-0 opacity-20">
                  <div className="absolute top-5 left-5 w-40 h-40 bg-white rounded-full blur-3xl"></div>
                </div>
              </div>

              <div className="p-8">
                <h3 className="text-2xl font-bold mb-2 text-gray-900">AI-Powered Document Assistant</h3>
                <p className="text-gray-600 mb-4">A full-stack application for PDF upload and intelligent chat-based document querying</p>

                <div className="mb-4">
                  <p className="text-sm font-semibold text-gray-700 mb-3">Tech Stack:</p>
                  <div className="flex flex-wrap gap-2">
                    {['React.js', 'Spring Boot', 'JWT', 'Docker', 'PostgreSQL'].map((tech) => (
                      <span key={tech} className="px-3 py-1 bg-indigo-100 text-indigo-700 rounded-full text-xs font-semibold">
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>

                <ul className="text-sm text-gray-700 space-y-2 mb-6">
                  <li>✓ Engineered responsive frontend with real-time chat interface</li>
                  <li>✓ Built secure REST APIs with Spring Security & JWT authentication</li>
                  <li>✓ Deployed on Render and Netlify with Docker containerization</li>
                </ul>

                <a href="https://docmindfrontend.netlify.app/" className="inline-flex items-center gap-2 text-indigo-600 font-semibold hover:gap-4 transition-all">
                  View Project <ExternalLink size={16} />
                </a>
              </div>
            </div>

            {/* Project 2 */}
            <div className="bg-white rounded-xl shadow-lg hover:shadow-2xl transition-all overflow-hidden group border border-gray-100">
              <div className="h-48 bg-gradient-to-br from-purple-600 to-pink-600 relative overflow-hidden">
                <div className="absolute inset-0 opacity-20">
                  <div className="absolute bottom-0 right-0 w-40 h-40 bg-white rounded-full blur-3xl"></div>
                </div>
              </div>

              <div className="p-8">
                <h3 className="text-2xl font-bold mb-2 text-gray-900">Budget Mind – Expense Tracker</h3>
                <p className="text-gray-600 mb-4">A comprehensive expense tracking app with AI-driven financial insights</p>

                <div className="mb-4">
                  <p className="text-sm font-semibold text-gray-700 mb-3">Tech Stack:</p>
                  <div className="flex flex-wrap gap-2">
                    {['React.js', 'Redux', 'Spring Boot', 'Docker', 'PostgreSQL'].map((tech) => (
                      <span key={tech} className="px-3 py-1 bg-purple-100 text-purple-700 rounded-full text-xs font-semibold">
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>

                <ul className="text-sm text-gray-700 space-y-2 mb-6">
                  <li>✓ Built dynamic SPA with React & Redux for state management</li>
                  <li>✓ Designed secure transaction management with Spring Boot REST APIs</li>
                  <li>✓ Integrated AI insights and deployed via Docker containers</li>
                </ul>

                <a href="https://cheery-meerkat-b28a5c.netlify.app/" className="inline-flex items-center gap-2 text-purple-600 font-semibold hover:gap-4 transition-all">
                  View Project <ExternalLink size={16} />
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Skills Section */}
      <section id="skills" className="py-20 px-4 sm:px-6 lg:px-8 bg-white">
        <div className="max-w-5xl mx-auto">
          <h2 className="text-4xl font-bold mb-4 text-center">Technical Skills</h2>
          <div className="h-1 w-20 bg-gradient-to-r from-indigo-600 to-purple-600 mx-auto mb-12"></div>

          <div className="grid md:grid-cols-3 gap-8">
            {/* Languages */}
            <div className="bg-gradient-to-br from-indigo-50 to-indigo-100 p-8 rounded-xl border border-indigo-200">
              <h3 className="text-xl font-bold mb-6 text-indigo-900">Languages</h3>
              <div className="space-y-3">
                {['C++', 'Java', 'JavaScript', 'SQL', 'HTML/CSS'].map((skill) => (
                  <div key={skill} className="flex items-center gap-3">
                    <div className="w-2 h-2 bg-indigo-600 rounded-full"></div>
                    <span className="text-gray-800 font-medium">{skill}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Frontend */}
            <div className="bg-gradient-to-br from-purple-50 to-purple-100 p-8 rounded-xl border border-purple-200">
              <h3 className="text-xl font-bold mb-6 text-purple-900">Frontend</h3>
              <div className="space-y-3">
                {['React.js', 'Redux', 'CSS', 'Responsive Design', 'Tailwind CSS'].map((skill) => (
                  <div key={skill} className="flex items-center gap-3">
                    <div className="w-2 h-2 bg-purple-600 rounded-full"></div>
                    <span className="text-gray-800 font-medium">{skill}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Backend & Tools */}
            <div className="bg-gradient-to-br from-pink-50 to-pink-100 p-8 rounded-xl border border-pink-200">
              <h3 className="text-xl font-bold mb-6 text-pink-900">Backend & Tools</h3>
              <div className="space-y-3">
                {['Spring Boot', 'REST APIs', 'PostgreSQL', 'Git', 'Docker'].map((skill) => (
                  <div key={skill} className="flex items-center gap-3">
                    <div className="w-2 h-2 bg-pink-600 rounded-full"></div>
                    <span className="text-gray-800 font-medium">{skill}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Experience Highlight */}
          <div className="mt-12 bg-gradient-to-r from-indigo-600 to-purple-600 rounded-xl p-8 text-white">
            <div className="grid md:grid-cols-3 gap-8">
              <div>
                <div className="text-4xl font-bold mb-2">100+</div>
                <p className="text-indigo-100">DSA Problems Solved on LeetCode</p>
              </div>
              <div>
                <div className="text-4xl font-bold mb-2">2+</div>
                <p className="text-indigo-100">Full-Stack Projects Deployed</p>
              </div>
              <div>
                <div className="text-4xl font-bold mb-2">Aug 2024</div>
                <p className="text-indigo-100">Junior Software Developer at TCS</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-gray-50 to-indigo-50">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-4xl font-bold mb-4">Let's Connect</h2>
          <div className="h-1 w-20 bg-gradient-to-r from-indigo-600 to-purple-600 mx-auto mb-8"></div>

          <p className="text-xl text-gray-700 mb-12">
            I'm always interested in hearing about new projects and opportunities.
          </p>

          <div className="flex flex-col sm:flex-row gap-6 justify-center mb-12">
            <a
              href="mailto:ritieshvaratharajan12@gmail.com"
              className="px-8 py-4 bg-gradient-to-r from-indigo-600 to-purple-600 text-white rounded-lg font-semibold hover:shadow-xl transition-all hover:scale-105"
            >
              Send me an Email
            </a>
            <a
              href="https://linkedin.com/in/RitieshVaratharajan"
              target="_blank"
              rel="noopener noreferrer"
              className="px-8 py-4 border-2 border-indigo-600 text-indigo-600 rounded-lg font-semibold hover:bg-indigo-50 transition-all"
            >
              Connect on LinkedIn
            </a>
          </div>

          <div className="flex justify-center gap-8 pb-12">
            <a href="https://github.com/ritiesh" target="_blank" rel="noopener noreferrer" className="text-gray-700 hover:text-indigo-600 transition-colors">
              <Github size={32} />
            </a>
            <a href="https://linkedin.com/in/RitieshVaratharajan" target="_blank" rel="noopener noreferrer" className="text-gray-700 hover:text-indigo-600 transition-colors">
              <Linkedin size={32} />
            </a>
            <a href="mailto:ritieshvaratharajan12@gmail.com" className="text-gray-700 hover:text-indigo-600 transition-colors">
              <Mail size={32} />
            </a>
          </div>

          <p className="text-gray-600">
            Phone: +91 9344644169
          </p>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-gray-300 py-8 px-4 sm:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto text-center">
          <p>© 2024 Ritiesh Varatharajan. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
};

export default Portfolio;