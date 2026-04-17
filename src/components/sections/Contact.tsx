import { motion } from 'framer-motion';
import { useScrollAnimation, staggerContainer, fadeUpVariant } from '../../hooks/useScrollAnimation';
import { resume } from '../../data/resume';
import { Card } from '../ui/Card';
import { Mail } from 'lucide-react';

const Github = (props: React.SVGProps<SVGSVGElement>) => (
  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}><path d="M15 22v-4a4.8 4.8 0 0 0-1-3.2c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4"/><path d="M9 18c-4.51 2-5-2-7-2"/></svg>
);

const Linkedin = (props: React.SVGProps<SVGSVGElement>) => (
  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"/><rect width="4" height="12" x="2" y="9"/><circle cx="4" cy="4" r="2"/></svg>
);

export const Contact = () => {
  const scrollAnim = useScrollAnimation();

  return (
    <section id="contact" className="py-24 relative z-10 overflow-hidden">
      {/* Decorative background glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-primary/5 rounded-full blur-[100px] pointer-events-none" />

      <div className="container mx-auto px-6 max-w-5xl relative z-10">
        <motion.div {...scrollAnim} variants={staggerContainer} className="text-center mb-20">
          <motion.h2 variants={fadeUpVariant} className="text-3xl font-display font-bold text-primary mb-4">
            07. Get In Touch
          </motion.h2>
          <motion.div variants={fadeUpVariant} className="w-16 h-1 bg-primary/50 mx-auto mb-6"></motion.div>
          <motion.p variants={fadeUpVariant} className="text-lg text-white/70 font-sans max-w-2xl mx-auto">
            I'm currently looking for new opportunities. Whether you have a question or just want to say hi, feel free to reach out to me!
          </motion.p>
        </motion.div>

        <motion.div 
          {...scrollAnim}
          variants={staggerContainer}
          className="grid grid-cols-1 md:grid-cols-3 gap-8"
        >
          {/* Email Card */}
          <motion.div variants={fadeUpVariant}>
            <a href={`mailto:${resume.personal.email}`} className="block group h-full">
              <Card hoverGlow className="h-full border-white/10 group-hover:border-primary/50 p-8 transition-all duration-300">
                <div className="flex items-center gap-5 mb-6">
                  <div className="w-12 h-12 rounded-full bg-white/5 border border-white/10 flex items-center justify-center group-hover:bg-primary/20 group-hover:border-primary/50 group-hover:scale-110 transition-all duration-300 shrink-0">
                    <Mail className="w-6 h-6 text-white/70 group-hover:text-primary transition-colors" />
                  </div>
                  <h3 className="text-2xl font-display font-bold text-white group-hover:text-primary transition-colors">Email</h3>
                </div>
                <p className="text-white/50 font-mono text-sm break-all pl-2">{resume.personal.email}</p>
              </Card>
            </a>
          </motion.div>

          {/* LinkedIn Card */}
          <motion.div variants={fadeUpVariant}>
            <a href={resume.personal.linkedin} target="_blank" rel="noopener noreferrer" className="block group h-full">
              <Card hoverGlow className="h-full border-white/10 group-hover:border-[#0077b5]/50 p-8 transition-all duration-300">
                <div className="flex items-center gap-5 mb-6">
                  <div className="w-12 h-12 rounded-full bg-white/5 border border-white/10 flex items-center justify-center group-hover:bg-[#0077b5]/20 group-hover:border-[#0077b5]/50 group-hover:scale-110 transition-all duration-300 shrink-0">
                    <Linkedin className="w-6 h-6 text-white/70 group-hover:text-[#0077b5] transition-colors" />
                  </div>
                  <h3 className="text-2xl font-display font-bold text-white group-hover:text-[#0077b5] transition-colors">LinkedIn</h3>
                </div>
                <p className="text-white/50 font-mono text-sm break-all pl-2">ammar-raza-06346a26b</p>
              </Card>
            </a>
          </motion.div>

          {/* GitHub Card */}
          <motion.div variants={fadeUpVariant}>
            <a href={resume.personal.github} target="_blank" rel="noopener noreferrer" className="block group h-full">
              <Card hoverGlow className="h-full border-white/10 group-hover:border-white/50 p-8 transition-all duration-300">
                <div className="flex items-center gap-5 mb-6">
                  <div className="w-12 h-12 rounded-full bg-white/5 border border-white/10 flex items-center justify-center group-hover:bg-white/20 group-hover:border-white/50 group-hover:scale-110 transition-all duration-300 shrink-0">
                    <Github className="w-6 h-6 text-white/70 group-hover:text-white transition-colors" />
                  </div>
                  <h3 className="text-2xl font-display font-bold text-white group-hover:text-white transition-colors">GitHub</h3>
                </div>
                <p className="text-white/50 font-mono text-sm break-all pl-2">ammarraza1199</p>
              </Card>
            </a>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};
