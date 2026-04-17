import { useEffect } from 'react';
import { Hero } from '../components/sections/Hero';
import { About } from '../components/sections/About';
import { TechStack } from '../components/sections/TechStack';
import { Experience } from '../components/sections/Experience';
import { Projects } from '../components/sections/Projects';
import { Education } from '../components/sections/Education';
import { Achievements } from '../components/sections/Achievements';
import { Contact } from '../components/sections/Contact';

export default function Home() {
  useEffect(() => {
    // Basic custom cursor dot
    const cursor = document.createElement('div');
    cursor.className = 'custom-cursor';
    document.body.appendChild(cursor);

    const updateCursor = (e: MouseEvent) => {
      cursor.style.left = `${e.clientX}px`;
      cursor.style.top = `${e.clientY}px`;
    };

    window.addEventListener('mousemove', updateCursor);

    return () => {
      window.removeEventListener('mousemove', updateCursor);
      document.body.removeChild(cursor);
    };
  }, []);

  return (
    <>
      <style>{`
        .custom-cursor {
          position: fixed;
          width: 24px;
          height: 24px;
          border-radius: 50%;
          background: rgba(0, 212, 255, 0.4);
          pointer-events: none;
          z-index: 9999;
          transform: translate(-50%, -50%);
          transition: width 0.2s, height 0.2s, background-color 0.2s;
          mix-blend-mode: screen;
          box-shadow: 0 0 20px rgba(0, 212, 255, 0.5);
        }
        
        a:hover ~ .custom-cursor,
        button:hover ~ .custom-cursor {
          width: 40px;
          height: 40px;
          background: rgba(124, 58, 237, 0.4);
          box-shadow: 0 0 20px rgba(124, 58, 237, 0.5);
        }
      `}</style>
      <main className="relative bg-background overflow-hidden text-foreground">
        {/* Subtle grid line background pattern */}
        <div className="fixed inset-0 bg-grid opacity-20 pointer-events-none z-0"></div>
        <div className="fixed inset-0 bg-gradient-to-b from-transparent via-background/80 to-background pointer-events-none z-0"></div>
        
        <Hero />
        <About />
        <TechStack />
        <Experience />
        <Projects />
        <Education />
        <Achievements />
        <Contact />
        
        <footer className="py-8 text-center text-white/40 font-mono text-sm border-t border-white/5 relative z-10 bg-black/40">
          <p>© {new Date().getFullYear()} Ammar Raza. Built with React & Framer Motion.</p>
        </footer>
      </main>
    </>
  );
}
