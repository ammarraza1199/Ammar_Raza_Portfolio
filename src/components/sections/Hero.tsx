
import { motion } from 'framer-motion';
import { useTypewriter } from '../../hooks/useTypewriter';
import { Button } from '../ui/Button';
import { resume } from '../../data/resume';
import { ChevronDown, Download, Mail } from 'lucide-react';
import { staggerContainer, fadeUpVariant } from '../../hooks/useScrollAnimation';

export const Hero = () => {
  const titles = [
    "Full Stack Engineer",
    "AI Systems Developer",
    "React & FastAPI Specialist"
  ];
  const typedTitle = useTypewriter(titles, 80, 50, 2000);

  const nameLetters = Array.from(resume.personal.name);

  const container = {
    hidden: { opacity: 0 },
    visible: (i = 1) => ({
      opacity: 1,
      transition: { staggerChildren: 0.05, delayChildren: 0.1 * i },
    }),
  };

  const child = {
    visible: { opacity: 1, y: 0, transition: { type: 'spring' as const, damping: 12, stiffness: 100 } },
    hidden: { opacity: 0, y: 20 },
  };

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section id="hero" className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background decorations */}
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-primary/20 rounded-full blur-[128px] pointer-events-none" />
      <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-secondary/20 rounded-full blur-[128px] pointer-events-none" />

      {/* Floating particles - simple CSS representation */}
      <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-20 mix-blend-overlay pointer-events-none"></div>

      <div className="container mx-auto px-6 relative z-10 flex flex-col items-center text-center">
        <motion.div
          variants={container}
          initial="hidden"
          animate="visible"
          className="flex mb-4 overflow-hidden"
        >
          {nameLetters.map((char, index) => (
            <motion.span
              variants={child}
              key={index}
              className="text-5xl md:text-7xl font-display font-bold text-foreground tracking-tight"
            >
              {char === " " ? "\u00A0" : char}
            </motion.span>
          ))}
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5, duration: 0.8 }}
          className="h-12 mb-6"
        >
          <h2 className="text-2xl md:text-3xl font-mono text-primary flex items-center justify-center">
            <span className="opacity-70 mr-2">&lt;</span>
            {typedTitle}
            <span className="w-[3px] h-8 bg-primary ml-1 animate-pulse" />
            <span className="opacity-70 ml-2">/&gt;</span>
          </h2>
        </motion.div>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1, duration: 0.8 }}
          className="max-w-2xl text-lg text-muted-foreground text-center mb-10 text-white/70"
        >
          {resume.personal.tagline}
        </motion.p>

        <motion.div
          variants={staggerContainer}
          initial="hidden"
          animate="visible"
          className="flex flex-wrap items-center justify-center gap-4"
        >
          <motion.div variants={fadeUpVariant} custom={1.2}>
            <Button onClick={() => scrollToSection('projects')} size="lg" className="group">
              View Projects
              <ChevronDown className="ml-2 w-4 h-4 group-hover:translate-y-1 transition-transform" />
            </Button>
          </motion.div>
          
          <motion.div variants={fadeUpVariant} custom={1.3}>
            <Button variant="outline" size="lg" as="a" href={resume.personal.downloadUrl} download className="group">
              Download Resume
              <Download className="ml-2 w-4 h-4 group-hover:translate-y-1 transition-transform" />
            </Button>
          </motion.div>
          
          <motion.div variants={fadeUpVariant} custom={1.4}>
            <Button variant="ghost" size="lg" onClick={() => scrollToSection('contact')}>
              Get in Touch
              <Mail className="ml-2 w-4 h-4" />
            </Button>
          </motion.div>
        </motion.div>
      </div>

      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2, duration: 1 }}
        className="absolute bottom-10 left-1/2 transform -translate-x-1/2 animate-bounce-slow"
      >
        <ChevronDown className="w-8 h-8 text-primary/50" />
      </motion.div>
    </section>
  );
};
