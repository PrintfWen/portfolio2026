import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import BackgroundShader from './BackgroundShader';

gsap.registerPlugin(ScrollTrigger);

function Header() {
  const [isOpen, setIsOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('home');

  useEffect(() => {
    const handleScroll = () => {
      const sections = ['home', 'projects', 'about', 'contact'];
      let current = 'home';
      
      for (const section of sections) {
        const el = document.getElementById(section);
        if (el) {
          const rect = el.getBoundingClientRect();
          // We consider it "active" if the top of the section is within the top 30% of the viewport
          // Or if we've scrolled past it and the bottom is still visible.
          if (rect.top <= window.innerHeight * 0.3 && rect.bottom >= 100) {
            current = section;
          }
        }
      }
      setActiveSection(current);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();

    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header className="header">
      <nav className="container header-nav">
        <div className="headline-md" style={{ letterSpacing: '-0.05em' }}>Printf(WEN)</div>
        <ul className="nav-links label-md">
          <li><a href="#home" className={activeSection === 'home' ? 'active' : ''}>Home</a></li>
          <li><a href="#projects" className={activeSection === 'projects' ? 'active' : ''}>Projects</a></li>
          <li><a href="#about" className={activeSection === 'about' ? 'active' : ''}>About</a></li>
          <li><a href="#contact" className={activeSection === 'contact' ? 'active' : ''}>Contact</a></li>
        </ul>
        <button 
          className="material-symbols-outlined mobile-menu-btn" 
          onClick={() => setIsOpen(!isOpen)}
        >
          {isOpen ? 'close' : 'menu'}
        </button>
      </nav>
      <div className={`mobile-nav-overlay ${isOpen ? 'open' : ''}`}>
        <a href="#home" onClick={() => setIsOpen(false)} style={activeSection === 'home' ? { borderBottom: '2px solid var(--primary)' } : {}}>Home</a>
        <a href="#projects" onClick={() => setIsOpen(false)} style={activeSection === 'projects' ? { borderBottom: '2px solid var(--primary)' } : {}}>Projects</a>
        <a href="#about" onClick={() => setIsOpen(false)} style={activeSection === 'about' ? { borderBottom: '2px solid var(--primary)' } : {}}>About</a>
        <a href="#contact" onClick={() => setIsOpen(false)} style={activeSection === 'contact' ? { borderBottom: '2px solid var(--primary)' } : {}}>Contact</a>
      </div>
    </header>
  );
}

function Hero() {
  const heroRef = useRef(null);

  useEffect(() => {
    const el = heroRef.current;
    // Enhanced animation: slight scale, easing back out, larger Y translation for better visibility
    gsap.fromTo(el.querySelectorAll('.hero-animate'), 
      { y: 80, opacity: 0, scale: 0.95 },
      { y: 0, opacity: 1, scale: 1, duration: 1.2, stagger: 0.15, ease: 'back.out(1.2)', delay: 0.3 }
    );
  }, []);

  return (
    <section id="home" className="container section" style={{ minHeight: '80vh', display: 'flex', alignItems: 'center' }} ref={heroRef}>
      <div className="grid-12" style={{ alignItems: 'center', width: '100%' }}>
        <div className="col-7">
          <h1 className="headline-xl hero-animate" style={{ marginBottom: '24px' }}>
            I'm Wendell Rei Blancaflor.
          </h1>
          <p className="body-lg hero-animate" style={{ maxWidth: '600px', marginBottom: '40px' }}>
            A Software Engineer specializing in full-stack web development, robust architecture, and scalable applications. I build performant, functional, and user-centric digital products.
          </p>
          <div className="hero-animate button-group" style={{ display: 'flex', gap: '16px', flexWrap: 'wrap' }}>
            <a href="#projects" className="btn-primary">View Work</a>
            <a href="#contact" className="btn-outline">Get in Touch</a>
          </div>
        </div>
        <div className="col-5 hero-img-container">
          <div className="hero-animate" style={{ width: '280px', height: '280px', borderRadius: '50%', overflow: 'hidden', border: '4px solid var(--surface-container)', boxShadow: '0 20px 40px rgba(0,0,0,0.1)' }}>
            <img src="/Profile.jpg" alt="Profile" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
          </div>
        </div>
      </div>
    </section>
  );
}

function Projects() {
  const sectionRef = useRef(null);

  useEffect(() => {
    const cards = sectionRef.current.querySelectorAll('.project-card');
    cards.forEach((card, i) => {
      // Enhanced animation: slight rotation, scaling, and more pronounced slide up
      gsap.fromTo(card,
        { y: 120, opacity: 0, rotation: 2, scale: 0.95 },
        {
          y: 0, opacity: 1, rotation: 0, scale: 1, duration: 1.2, ease: 'power4.out',
          scrollTrigger: {
            trigger: card,
            start: 'top 85%',
            toggleActions: 'play none none reverse'
          }
        }
      );
    });
  }, []);

  return (
    <section id="projects" className="container section" ref={sectionRef}>
      <h2 className="headline-lg" style={{ marginBottom: '48px', borderBottom: '1px solid rgba(197, 198, 205, 0.3)', paddingBottom: '16px' }}>Selected Works</h2>
      <div className="grid-2">
        <a href="#" className="project-card">
          <div className="project-image">
            <img src="https://lh3.googleusercontent.com/aida-public/AB6AXuDbwLLT8ekQ7cwtUHFs09IZvvUTlx8bNgUhm6lkU_dzhxcOKH5HgmJneJEdMyKWy5c_qqaaZMsxuxKByXZ85bcu8gYBbsr_AFc8f1fO7DzEi6fCSzo4ofuaComu6e9AROhdJqALK3b37xU16vy2teScm8jAPJyiA66LB5s7hmriquvZXOF9uzGzIeaEtPeIjfKcjEQLKVsunp1r7KevKcX21-4XLGsUyeOiza3RGlY2MHG0iEB1dxtW46nPg_jlRTX960jXgVy81KD7" alt="Full-Stack Platform" />
          </div>
          <div className="project-content">
            <div>
              <h3 className="headline-md" style={{ marginBottom: '8px' }}>Full-Stack Platform</h3>
              <p className="body-md" style={{ marginBottom: '16px' }}>A scalable web application featuring real-time data synchronization, secure authentication, and a robust backend API.</p>
            </div>
            <div className="tag-group" style={{ display: 'flex', gap: '8px' }}>
              <span className="tag">React</span>
              <span className="tag">Node.js</span>
            </div>
          </div>
        </a>
        <a href="#" className="project-card">
          <div className="project-image">
            <img src="https://lh3.googleusercontent.com/aida-public/AB6AXuCSrpj6ZcQkbtFgTA3AOTnjHtDoq5jMBLHd56nwskFWXzjRzGiTnsl3TL5myLvZfu4-iwF3mkjwYHoHDsSEIMmszikE5QJyr-hMoeHXpRi1_lb4PuaZC70cfA85wpjVSRUdLj_WtAxErs1RbIaynycMqHSeUgqUXfOcYdTa8oVbtDiw7uT6GG-_CoX-AeQqPNblKSmvTDMLY2o6BklNa2mI2F5bK6bwYu4ZBEQLG77nz3PEm05PYByUZwRy01S-eW7vis5Td1h41b6W" alt="Developer Tools API" />
          </div>
          <div className="project-content">
            <div>
              <h3 className="headline-md" style={{ marginBottom: '8px' }}>Developer Tools API</h3>
              <p className="body-md" style={{ marginBottom: '16px' }}>A high-performance RESTful API designed to accelerate developer workflows with extensive documentation and seamless integration.</p>
            </div>
            <div className="tag-group" style={{ display: 'flex', gap: '8px' }}>
              <span className="tag">Backend</span>
              <span className="tag">Database Design</span>
            </div>
          </div>
        </a>
      </div>
    </section>
  );
}

function About() {
  const sectionRef = useRef(null);

  useEffect(() => {
    // Enhanced animation: sliding in from the left slightly with stagger
    gsap.fromTo(sectionRef.current.querySelectorAll('.about-anim'),
      { x: -40, opacity: 0 },
      {
        x: 0, opacity: 1, duration: 1.2, stagger: 0.15, ease: 'power3.out',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 80%',
        }
      }
    );
  }, []);

  return (
    <section id="about" className="container section" ref={sectionRef}>
      <div style={{ maxWidth: '800px', margin: '0 auto', display: 'flex', flexDirection: 'column', alignItems: 'center', textAlign: 'center' }}>
        <h2 className="headline-lg about-anim" style={{ marginBottom: '32px', borderBottom: '1px solid rgba(197, 198, 205, 0.3)', paddingBottom: '16px', width: '100%' }}>About Me</h2>
        <p className="body-lg about-anim" style={{ marginBottom: '32px', lineHeight: 1.8 }}>
          I am a Software Engineer with a passion for building complex web applications from the ground up. I believe that great software is born from writing clean, maintainable code and prioritizing architectural excellence. My process is deeply rooted in understanding both user requirements and system performance, translating them into robust, scalable, and secure digital platforms.
        </p>
        <h3 className="headline-md about-anim" style={{ marginBottom: '24px' }}>Core Competencies</h3>
        <ul style={{ borderTop: '1px solid rgba(197, 198, 205, 0.3)', width: '100%' }} className="about-anim">
          {['Frontend Development', 'Backend Architecture', 'Database Design', 'API Integration'].map(item => (
            <li key={item} className="about-list-item body-md">
              <span>{item}</span>
              <span className="material-symbols-outlined">arrow_forward</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

function Contact() {
  const sectionRef = useRef(null);

  useEffect(() => {
    // Enhanced animation: scaling and sliding up for the contact box
    gsap.fromTo(sectionRef.current.querySelector('.contact-box'),
      { y: 80, opacity: 0, scale: 0.95 },
      {
        y: 0, opacity: 1, scale: 1, duration: 1.2, ease: 'power3.out',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 85%',
        }
      }
    );
  }, []);

  return (
    <section id="contact" className="container section" ref={sectionRef}>
      <div className="contact-box">
        <div style={{ textAlign: 'center', maxWidth: '600px', margin: '0 auto 48px' }}>
          <h2 className="headline-lg" style={{ marginBottom: '16px' }}>Let's work together.</h2>
          <p className="body-md">Currently accepting new projects for Q4. Drop a line to discuss your next digital endeavor.</p>
        </div>
        <form style={{ maxWidth: '500px', margin: '0 auto', display: 'flex', flexDirection: 'column', gap: '24px' }}>
          <div>
            <label className="input-label" htmlFor="name">Name</label>
            <input className="input-field" id="name" type="text" placeholder="Jane Doe" />
          </div>
          <div>
            <label className="input-label" htmlFor="email">Email</label>
            <input className="input-field" id="email" type="email" placeholder="jane@example.com" />
          </div>
          <div>
            <label className="input-label" htmlFor="message">Message</label>
            <textarea className="input-field" id="message" rows="4" placeholder="How can I help you?" style={{ resize: 'none' }}></textarea>
          </div>
          <div style={{ textAlign: 'center', marginTop: '16px' }}>
            <button type="submit" className="btn-primary" style={{ padding: '16px 40px' }}>
              Send Message
              <span className="material-symbols-outlined" style={{ fontSize: '18px' }}>send</span>
            </button>
          </div>
        </form>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="footer">
      <div className="container footer-content">
        <div className="headline-md">Printf(WEN)</div>
        <p className="label-sm text-on-surface-variant">© 2024 Wendell Rei Blancaflor. All rights reserved.</p>
        <ul style={{ display: 'flex', gap: '24px' }} className="label-sm">
          <li><a href="#">LinkedIn</a></li>
          <li><a href="#">GitHub</a></li>
          <li><a href="#">Dribbble</a></li>
        </ul>
      </div>
    </footer>
  );
}

export default function App() {
  return (
    <>
      <BackgroundShader />
      <Header />
      <main style={{ paddingTop: '80px' }}>
        <Hero />
        <Projects />
        <About />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
