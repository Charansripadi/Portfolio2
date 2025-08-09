import React, { useState, useEffect } from 'react';
import { Menu, X, Github, Linkedin, Mail, ExternalLink, Award, Code, GraduationCap, Briefcase, Star, Calendar, MapPin, ChevronDown } from 'lucide-react';

function Header() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navItems = [
    { href: '#about', label: 'About' },
    { href: '#projects', label: 'Projects' },
    { href: '#education', label: 'Education' },
    { href: '#skills', label: 'Skills' },
    { href: '#certifications', label: 'Certifications' },
  ];

  return (
    <header className={`fixed w-full top-0 z-50 transition-all duration-300 ${
      scrolled 
        ? 'bg-white/80 backdrop-blur-xl shadow-lg border-b border-slate-200/50' 
        : 'bg-white/60 backdrop-blur-md'
    }`}>
      <div className="max-w-7xl mx-auto px-6 py-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-4">
            <div className="relative">
              <div className="absolute inset-0 bg-gradient-to-r from-indigo-600 to-purple-600 rounded-full blur-md opacity-70"></div>
              <div className="relative w-12 h-12 bg-gradient-to-r from-indigo-600 to-purple-600 rounded-full flex items-center justify-center text-white font-bold text-lg shadow-lg">
                CS
              </div>
            </div>
            <div>
              <div className="text-lg font-bold bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent">
                Sri Charan Sripadi
              </div>
              <div className="text-sm text-slate-600">
                AI & ML Engineer • Data Scientist
              </div>
            </div>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-8">
            {navItems.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="text-slate-700 hover:text-indigo-600 font-medium transition-colors duration-200 relative group"
              >
                {item.label}
                <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-gradient-to-r from-indigo-600 to-purple-600 group-hover:w-full transition-all duration-300"></span>
              </a>
            ))}
            <a
              href="#contact"
              className="px-6 py-2 bg-gradient-to-r from-indigo-600 to-purple-600 text-white rounded-full hover:shadow-lg hover:scale-105 transition-all duration-200"
            >
              Contact
            </a>
          </nav>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="lg:hidden w-10 h-10 flex items-center justify-center rounded-lg bg-slate-100 hover:bg-slate-200 transition-colors"
          >
            {isOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>

        {/* Mobile Navigation */}
        <div className={`lg:hidden transition-all duration-300 overflow-hidden ${
          isOpen ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0'
        }`}>
          <nav className="pt-4 pb-2 space-y-2">
            {navItems.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setIsOpen(false)}
                className="block px-4 py-2 text-slate-700 hover:text-indigo-600 hover:bg-slate-50 rounded-lg transition-all duration-200"
              >
                {item.label}
              </a>
            ))}
            <a
              href="#contact"
              onClick={() => setIsOpen(false)}
              className="block mx-4 mt-4 px-4 py-2 bg-gradient-to-r from-indigo-600 to-purple-600 text-white text-center rounded-lg"
            >
              Contact
            </a>
          </nav>
        </div>
      </div>
    </header>
  );
}

function Hero() {
  const [currentRole, setCurrentRole] = useState(0);
  const roles = ['AI Engineer', 'ML Specialist', 'Data Scientist', 'Software Developer'];

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentRole((prev) => (prev + 1) % roles.length);
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  return (
    <section id="about" className="relative min-h-screen flex items-center bg-gradient-to-br from-slate-50 via-white to-indigo-50 overflow-hidden">
      {/* Animated background elements */}
      <div className="absolute inset-0">
        <div className="absolute top-20 left-10 w-72 h-72 bg-indigo-300 rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-blob"></div>
        <div className="absolute top-40 right-10 w-72 h-72 bg-purple-300 rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-blob animation-delay-2000"></div>
        <div className="absolute bottom-20 left-1/2 w-72 h-72 bg-pink-300 rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-blob animation-delay-4000"></div>
      </div>

      <div className="relative max-w-7xl mx-auto px-6 py-32 grid lg:grid-cols-2 gap-16 items-center">
        <div className="space-y-8">
          <div className="space-y-4">
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-indigo-100 text-indigo-700 rounded-full text-sm font-medium">
              <Star className="w-4 h-4" />
              Available for opportunities
            </div>
            
            <h1 className="text-5xl lg:text-6xl font-bold leading-tight">
              Hi, I'm{' '}
              <span className="bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-600 bg-clip-text text-transparent">
                Sri Charan
              </span>
            </h1>
            
            <div className="text-2xl lg:text-3xl text-slate-600">
              <span>Passionate </span>
              <span className="font-bold text-indigo-600 transition-all duration-500">
                {roles[currentRole]}
              </span>
            </div>
          </div>

          <p className="text-lg text-slate-600 leading-relaxed max-w-2xl">
            Transforming complex data into intelligent solutions. I specialize in building scalable AI systems, 
            developing machine learning models, and creating innovative applications that make a real-world impact.
          </p>

          <div className="flex flex-col sm:flex-row gap-4">
            <a
              href="#projects"
              className="group px-8 py-4 bg-gradient-to-r from-indigo-600 to-purple-600 text-white rounded-xl hover:shadow-xl hover:scale-105 transition-all duration-300 font-medium text-center"
            >
              View My Work
              <ExternalLink className="inline-block w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
            </a>
            <a
              href="#contact"
              className="px-8 py-4 border-2 border-indigo-600 text-indigo-600 rounded-xl hover:bg-indigo-600 hover:text-white transition-all duration-300 font-medium text-center"
            >
              Get In Touch
            </a>
          </div>

          <div className="flex items-center gap-6 pt-4">
            <div className="text-center">
              <div className="text-2xl font-bold text-indigo-600">148+</div>
              <div className="text-sm text-slate-600">Problems Solved</div>
            </div>
            <div className="w-px h-12 bg-slate-300"></div>
            <div className="text-center">
              <div className="text-2xl font-bold text-indigo-600">9.4</div>
              <div className="text-sm text-slate-600">GPA</div>
            </div>
            <div className="w-px h-12 bg-slate-300"></div>
            <div className="text-center">
              <div className="text-2xl font-bold text-indigo-600">2+</div>
              <div className="text-sm text-slate-600">Certifications</div>
            </div>
          </div>
        </div>

        <div className="relative">
          <div className="relative w-full max-w-md mx-auto">
            {/* Main project showcase card */}
            <div className="relative bg-white/70 backdrop-blur-sm rounded-3xl p-8 shadow-2xl border border-slate-200/50 transform hover:scale-105 transition-all duration-500">
              <div className="absolute inset-0 bg-gradient-to-br from-indigo-50 to-purple-50 rounded-3xl"></div>
              <div className="relative space-y-6">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 bg-gradient-to-r from-indigo-500 to-purple-600 rounded-xl flex items-center justify-center">
                    <Code className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <div className="text-sm text-indigo-600 font-medium">Featured Project</div>
                    <div className="text-slate-800 font-semibold">Driver Drowsiness Detection</div>
                  </div>
                </div>
                
                <div className="space-y-3">
                  <div className="flex items-center gap-2 text-sm text-slate-600">
                    <Award className="w-4 h-4" />
                    Real-time AI monitoring system
                  </div>
                  <div className="text-sm text-slate-600">
                    Advanced CNN + RNN architecture for detecting driver drowsiness with early warning alerts to prevent accidents.
                  </div>
                </div>

                <div className="flex flex-wrap gap-2">
                  {['PyTorch', 'OpenCV', 'Deep Learning'].map((tech) => (
                    <span key={tech} className="px-3 py-1 bg-indigo-100 text-indigo-700 text-xs font-medium rounded-full">
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            {/* Floating elements */}
            <div className="absolute -top-4 -right-4 w-20 h-20 bg-gradient-to-r from-purple-400 to-pink-400 rounded-2xl opacity-80 animate-float"></div>
            <div className="absolute -bottom-4 -left-4 w-16 h-16 bg-gradient-to-r from-indigo-400 to-blue-400 rounded-2xl opacity-80 animate-float animation-delay-2000"></div>
          </div>
        </div>
      </div>

      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
        <ChevronDown className="w-6 h-6 text-slate-400" />
      </div>
    </section>
  );
}

function ProjectCard({ title, summary, tech, highlights, featured = false }) {
  return (
    <div className={`group relative bg-white rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-500 overflow-hidden border border-slate-100 ${
      featured ? 'ring-2 ring-indigo-200 transform hover:scale-105' : 'hover:scale-102'
    }`}>
      <div className="absolute inset-0 bg-gradient-to-br from-indigo-50/50 to-purple-50/50 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
      
      <div className="relative p-8">
        <div className="flex items-start justify-between mb-4">
          <div className="flex-1">
            <h3 className="text-xl font-bold text-slate-800 group-hover:text-indigo-600 transition-colors duration-300">
              {title}
            </h3>
            {featured && (
              <div className="inline-flex items-center gap-1 mt-2 px-2 py-1 bg-indigo-100 text-indigo-700 text-xs font-medium rounded-full">
                <Star className="w-3 h-3" />
                Featured
              </div>
            )}
          </div>
          <ExternalLink className="w-5 h-5 text-slate-400 group-hover:text-indigo-600 transform group-hover:scale-110 transition-all duration-300" />
        </div>

        <p className="text-slate-600 mb-6 leading-relaxed">{summary}</p>

        <div className="flex flex-wrap gap-2 mb-6">
          {tech.map((t, i) => (
            <span key={i} className="px-3 py-1 bg-slate-100 text-slate-700 text-sm rounded-full hover:bg-indigo-100 hover:text-indigo-700 transition-colors duration-200">
              {t}
            </span>
          ))}
        </div>

        <div className="space-y-2">
          {highlights.map((h, idx) => (
            <div key={idx} className="flex items-start gap-2 text-sm text-slate-600">
              <div className="w-1.5 h-1.5 bg-indigo-400 rounded-full mt-2 flex-shrink-0"></div>
              <span>{h}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function Projects() {
  const items = [
    {
      title: "Driver Drowsiness Detection with Eye Tracking",
      summary: "Real-time AI-powered monitoring system that analyzes eye movement patterns and facial features to detect drowsiness and alert drivers before accidents occur.",
      tech: ["PyTorch", "OpenCV", "Dlib", "Python", "Deep Learning"],
      highlights: [
        "Achieved 94% accuracy in drowsiness detection",
        "Real-time processing with optimized CNN + RNN architecture",
        "Early warning system with audio-visual alerts",
        "Deployed on edge devices for automotive integration"
      ],
      featured: true
    },
    {
      title: "Speech Emotion Recognition System",
      summary: "Advanced AI system that analyzes vocal patterns and acoustic features to classify human emotions from voice inputs with high accuracy.",
      tech: ["TensorFlow", "Python", "Librosa", "Scikit-learn"],
      highlights: [
        "Multi-class emotion classification (happy, sad, angry, neutral, etc.)",
        "Enhances human-computer interaction capabilities",
        "Applications in mental health monitoring and virtual assistants",
        "Feature extraction using MFCC and spectral analysis"
      ],
      featured: false
    }
  ];

  return (
    <section id="projects" className="py-20 bg-slate-50">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-slate-800 mb-4">
            Featured <span className="bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent">Projects</span>
          </h2>
          <p className="text-xl text-slate-600 max-w-2xl mx-auto">
            Innovative solutions that showcase my expertise in AI, machine learning, and software development
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-8">
          {items.map((project, i) => (
            <ProjectCard key={i} {...project} />
          ))}
        </div>

        <div className="text-center mt-12">
          <a
            href="#contact"
            className="inline-flex items-center gap-2 px-8 py-3 bg-gradient-to-r from-indigo-600 to-purple-600 text-white rounded-xl hover:shadow-lg hover:scale-105 transition-all duration-300"
          >
            <Github className="w-4 h-4" />
            View More on GitHub
          </a>
        </div>
      </div>
    </section>
  );
}

function Education() {
  return (
    <section id="education" className="py-20">
      <div className="max-w-4xl mx-auto px-6">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-slate-800 mb-4">Education</h2>
          <p className="text-slate-600">Academic foundation in artificial intelligence and data science</p>
        </div>

        <div className="relative">
          <div className="absolute left-8 top-8 bottom-8 w-0.5 bg-gradient-to-b from-indigo-600 to-purple-600"></div>
          
          <div className="relative bg-white rounded-2xl p-8 shadow-lg hover:shadow-xl transition-all duration-300 border border-slate-100 ml-16">
            <div className="absolute -left-20 top-8 w-4 h-4 bg-gradient-to-r from-indigo-600 to-purple-600 rounded-full"></div>
            
            <div className="flex items-start gap-4">
              <div className="w-12 h-12 bg-gradient-to-r from-indigo-100 to-purple-100 rounded-xl flex items-center justify-center flex-shrink-0">
                <GraduationCap className="w-6 h-6 text-indigo-600" />
              </div>
              
              <div className="flex-1">
                <div className="flex items-start justify-between mb-2">
                  <h3 className="text-xl font-bold text-slate-800">
                    B.Tech in Artificial Intelligence and Data Science
                  </h3>
                  <div className="flex items-center gap-2 text-sm text-slate-500">
                    <Calendar className="w-4 h-4" />
                    2021 - 2025
                  </div>
                </div>
                
                <div className="flex items-center gap-2 text-slate-600 mb-3">
                  <MapPin className="w-4 h-4" />
                  KL University
                </div>
                
                <div className="inline-flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-emerald-50 to-green-50 border border-emerald-200 rounded-full">
                  <Star className="w-4 h-4 text-emerald-600" />
                  <span className="font-semibold text-emerald-700">GPA: 9.4 / 10.0</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function SkillBar({ skill, level, icon: Icon }) {
  const [animated, setAnimated] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setAnimated(true), 500);
    return () => clearTimeout(timer);
  }, []);

  return (
    <div className="group">
      <div className="flex items-center justify-between mb-2">
        <div className="flex items-center gap-2">
          <Icon className="w-4 h-4 text-indigo-600" />
          <span className="font-medium text-slate-700">{skill}</span>
        </div>
        <span className="text-sm text-slate-500">{level}%</span>
      </div>
      <div className="h-2 bg-slate-200 rounded-full overflow-hidden">
        <div
          className={`h-full bg-gradient-to-r from-indigo-600 to-purple-600 rounded-full transition-all duration-1000 ease-out ${
            animated ? `w-[${level}%]` : 'w-0'
          }`}
          style={{ width: animated ? `${level}%` : '0%' }}
        ></div>
      </div>
    </div>
  );
}

function Skills() {
  const categories = [
    {
      title: "Programming Languages",
      icon: Code,
      skills: [
        { name: "Python", level: 90 },
        { name: "JavaScript", level: 85 },
        { name: "Java", level: 80 },
        { name: "C++", level: 75 },
        { name: "SQL", level: 85 }
      ]
    },
    {
      title: "AI/ML Frameworks",
      icon: Briefcase,
      skills: [
        { name: "TensorFlow", level: 88 },
        { name: "PyTorch", level: 85 },
        { name: "OpenCV", level: 82 },
        { name: "Scikit-learn", level: 90 },
        { name: "Dlib", level: 78 }
      ]
    },
    {
      title: "Technologies & Tools",
      icon: Award,
      skills: [
        { name: "Machine Learning", level: 92 },
        { name: "Deep Learning", level: 88 },
        { name: "Computer Vision", level: 85 },
        { name: "Web Development", level: 80 },
        { name: "Data Analysis", level: 88 }
      ]
    }
  ];

  return (
    <section id="skills" className="py-20 bg-slate-50">
      <div className="max-w-6xl mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-3xl font-bold text-slate-800 mb-4">Technical Skills</h2>
          <p className="text-slate-600 max-w-2xl mx-auto">
            A comprehensive overview of my technical expertise and proficiency levels
          </p>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          {categories.map((category, idx) => (
            <div
              key={idx}
              className="bg-white rounded-2xl p-8 shadow-lg hover:shadow-xl transition-all duration-300 border border-slate-100"
            >
              <div className="flex items-center gap-3 mb-6">
                <div className="w-10 h-10 bg-gradient-to-r from-indigo-100 to-purple-100 rounded-lg flex items-center justify-center">
                  <category.icon className="w-5 h-5 text-indigo-600" />
                </div>
                <h3 className="text-lg font-bold text-slate-800">{category.title}</h3>
              </div>
              
              <div className="space-y-4">
                {category.skills.map((skill, skillIdx) => (
                  <SkillBar
                    key={skillIdx}
                    skill={skill.name}
                    level={skill.level}
                    icon={category.icon}
                  />
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function LeetCodeStats() {
  return (
    <section className="py-16">
      <div className="max-w-4xl mx-auto px-6">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-slate-800 mb-4">Coding Practice</h2>
          <p className="text-slate-600">Consistent problem-solving and algorithmic thinking</p>
        </div>

        <a
          href="https://leetcode.com/u/klu_2100080144/"
          target="_blank"
          rel="noopener noreferrer"
          className="group block bg-white rounded-2xl p-8 shadow-lg hover:shadow-xl transition-all duration-300 border border-slate-100 hover:border-indigo-200"
        >
          <div className="flex items-center gap-6">
            <div className="w-16 h-16 bg-gradient-to-r from-orange-100 to-yellow-100 rounded-2xl flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
              <Code className="w-8 h-8 text-orange-600" />
            </div>
            
            <div className="flex-1">
              <div className="flex items-center gap-3 mb-2">
                <h3 className="text-xl font-bold text-slate-800">LeetCode Profile</h3>
                <ExternalLink className="w-4 h-4 text-slate-400 group-hover:text-indigo-600 transition-colors" />
              </div>
              
              <div className="grid grid-cols-2 gap-4 mb-3">
                <div>
                  <div className="text-2xl font-bold text-indigo-600">148+</div>
                  <div className="text-sm text-slate-600">Problems Solved</div>
                </div>
                <div>
                  <div className="text-2xl font-bold text-indigo-600">2</div>
                  <div className="text-sm text-slate-600">Languages Used</div>
                </div>
              </div>
              
              <div className="text-sm text-slate-500">
                Python: 134 • C++: 14
              </div>
            </div>
          </div>
        </a>
      </div>
    </section>
  );
}

function Certifications() {
  const items = [
    {
      title: "TensorFlow Developer Certificate",
      issuer: "Google",
      link: "https://www.credential.net/83613edd-5ad7-44da-ab5e-368d94f597c2#acc.wPBHDM9r",
      icon: Award,
      color: "from-blue-500 to-indigo-600"
    },
    {
      title: "Oracle Certified Foundations Associate",
      issuer: "Oracle",
      link: "https://catalog-education.oracle.com/ords/certview/sharebadge?id=3A08BA2C10C056F6D7F62FB12CBF050BF9C45C015B7A247718F139CC1E5C8A2B",
      icon: Award,
      color: "from-red-500 to-orange-600"
    }
  ];

  return (
    <section id="certifications" className="py-20 bg-slate-50">
      <div className="max-w-4xl mx-auto px-6">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-slate-800 mb-4">Certifications</h2>
          <p className="text-slate-600">Professional certifications validating my expertise</p>
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          {items.map((item, idx) => (
            <a
              key={idx}
              href={item.link}
              target="_blank"
              rel="noopener noreferrer"
              className="group bg-white rounded-2xl p-8 shadow-lg hover:shadow-xl transition-all duration-300 border border-slate-100 hover:border-indigo-200 hover:scale-105"
            >
              <div className="flex items-start gap-4">
                <div className={`w-12 h-12 bg-gradient-to-r ${item.color} rounded-xl flex items-center justify-center group-hover:scale-110 transition-transform duration-300`}>
                  <item.icon className="w-6 h-6 text-white" />
                </div>
                
                <div className="flex-1">
                  <div className="flex items-start justify-between mb-2">
                    <h3 className="font-bold text-slate-800 group-hover:text-indigo-600 transition-colors duration-300">
                      {item.title}
                    </h3>
                    <ExternalLink className="w-4 h-4 text-slate-400 group-hover:text-indigo-600 transition-colors flex-shrink-0 ml-2" />
                  </div>
                  <p className="text-slate-600 text-sm">{item.issuer}</p>
                </div>
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}

function Contact() {
  const contactMethods = [
    {
      type: 'Email',
      value: 'sricharan.sripadi@gmail.com',
      href: 'mailto:sricharan.sripadi@gmail.com',
      icon: Mail,
      color: 'from-red-500 to-pink-600'
    },
    {
      type: 'LinkedIn',
      value: 'linkedin.com/in/charan-sripadi',
      href: 'https://linkedin.com/in/charan-sripadi-063146265',
      icon: Linkedin,
      color: 'from-blue-600 to-blue-700'
    },
    {
      type: 'GitHub',
      value: 'github.com/charansripadi',
      href: 'https://github.com/charansripadi',
      icon: Github,
      color: 'from-gray-700 to-gray-900'
    }
  ];

  return (
    <section id="contact" className="py-20">
      <div className="max-w-4xl mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-3xl font-bold text-slate-800 mb-4">
            Let's <span className="bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent">Connect</span>
          </h2>
          <p className="text-slate-600 text-lg max-w-2xl mx-auto">
            I'm always open to discussing new opportunities, innovative projects, and interesting collaborations. 
            Let's create something amazing together!
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          {contactMethods.map((method, idx) => (
            <a
              key={idx}
              href={method.href}
              target={method.href.startsWith('http') ? '_blank' : '_self'}
              rel={method.href.startsWith('http') ? 'noopener noreferrer' : ''}
              className="group bg-white rounded-2xl p-8 shadow-lg hover:shadow-xl transition-all duration-300 border border-slate-100 hover:border-indigo-200 text-center hover:scale-105"
            >
              <div className={`inline-flex w-16 h-16 bg-gradient-to-r ${method.color} rounded-2xl items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300`}>
                <method.icon className="w-8 h-8 text-white" />
              </div>
              <h3 className="font-bold text-slate-800 mb-2">{method.type}</h3>
              <p className="text-slate-600 text-sm group-hover:text-indigo-600 transition-colors duration-300">
                {method.value}
              </p>
            </a>
          ))}
        </div>

        <div className="text-center mt-12">
          <div className="inline-flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-indigo-50 to-purple-50 border border-indigo-200 rounded-full">
            <Star className="w-4 h-4 text-indigo-600" />
            <span className="text-indigo-700 font-medium">Available for new opportunities</span>
          </div>
        </div>
      </div>
    </section>
  );
}

export default function App() {
  useEffect(() => {
    // Smooth scrolling for anchor links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
      anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
          target.scrollIntoView({
            behavior: 'smooth',
            block: 'start'
          });
        }
      });
    });
  }, []);

  return (
    <div className="min-h-screen bg-white text-slate-800">
      <Header />
      <Hero />
      <Projects />
      <Education />
      <Skills />
      <LeetCodeStats />
      <Certifications />
      <Contact />
      
      <footer className="bg-slate-900 text-white py-12">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <div className="flex justify-center items-center gap-3 mb-4">
            <div className="w-8 h-8 bg-gradient-to-r from-indigo-600 to-purple-600 rounded-lg flex items-center justify-center text-white font-bold">
              CS
            </div>
            <span className="font-semibold">Sri Charan Sripadi</span>
          </div>
          <p className="text-slate-400 mb-6">
            Transforming ideas into intelligent solutions through AI and technology
          </p>
          <div className="text-sm text-slate-500">
            © {new Date().getFullYear()} Sri Charan Sripadi. Built with React, Tailwind CSS & lots of ☕
          </div>
        </div>
      </footer>
    </div>
  );
}