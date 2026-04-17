import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { resume } from '../../data/resume';
import { Card } from '../ui/Card';
import { Badge } from '../ui/Badge';
import { Briefcase } from 'lucide-react';

export const Experience = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start center", "end center"]
  });

  const lineHeight = useTransform(scrollYProgress, [0, 1], ["0%", "100%"]);

  return (
    <section id="experience" className="py-24 relative z-10" ref={containerRef}>
      <div className="container mx-auto px-6 max-w-5xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-16"
        >
          <h2 className="text-3xl font-display font-bold text-primary mb-4">03. Professional Experience</h2>
          <div className="w-16 h-1 bg-primary/50"></div>
        </motion.div>

        <div className="relative">
          {/* Animated vertical line */}
          <div className="absolute left-4 md:left-1/2 top-0 bottom-0 w-1 bg-white/10 rounded overflow-hidden">
            <motion.div 
              style={{ height: lineHeight }} 
              className="w-full bg-gradient-to-b from-primary via-secondary to-primary origin-top"
            />
          </div>

          <div className="flex flex-col gap-12">
            {resume.experience.map((exp, index) => {
              const isEven = index % 2 === 0;
              return (
                <div key={index} className={`relative flex items-center justify-between w-full ${isEven ? 'md:flex-row-reverse' : 'md:flex-row'}`}>
                  
                  {/* Timeline Node */}
                  <motion.div 
                    initial={{ scale: 0 }}
                    whileInView={{ scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.2 }}
                    className="absolute left-4 md:left-1/2 w-4 h-4 bg-background border-2 border-primary rounded-full transform -translate-x-1.5 md:-translate-x-2 flex items-center justify-center z-10 shadow-[0_0_10px_rgba(0,212,255,0.5)]"
                  >
                  </motion.div>

                  {/* Empty space for alternating layout */}
                  <div className="hidden md:block w-[45%]"></div>

                  {/* Content Card */}
                  <motion.div
                    initial={{ opacity: 0, x: isEven ? 50 : -50 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true, margin: "-100px" }}
                    transition={{ duration: 0.5, ease: "easeOut" }}
                    className="w-full pl-12 md:pl-0 md:w-[45%]"
                  >
                    <Card hoverGlow className="p-6">
                      <div className="flex items-start justify-between mb-4">
                        <div>
                          <h3 className="text-xl font-display font-semibold text-white mb-1">{exp.role}</h3>
                          <div className="flex items-center text-primary font-mono text-sm">
                            <Briefcase className="w-4 h-4 mr-2" />
                            {exp.company}
                          </div>
                        </div>
                        <div className="text-right flex flex-col items-end">
                          <span className="text-xs font-mono text-white/50 bg-white/5 py-1 px-3 rounded-full mb-1 border border-white/5">
                            {exp.duration}
                          </span>
                          <span className="text-xs text-secondary/80 font-mono">
                            {exp.location}
                          </span>
                        </div>
                      </div>

                      <ul className="mt-6 mb-6 space-y-3">
                        {exp.contributions.map((item, i) => (
                          <li key={i} className="flex text-sm text-white/70 leading-relaxed font-sans items-start">
                            <span className="text-primary mr-2 text-lg leading-none mt-0.5">▸</span>
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>

                      <div className="flex flex-wrap gap-2 mt-4 pt-4 border-t border-white/10">
                        {exp.tech.map((tech, i) => (
                          <Badge key={i} variant="outline" className="text-[10px] px-2 py-0.5">
                            {tech}
                          </Badge>
                        ))}
                      </div>
                    </Card>
                  </motion.div>

                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};
