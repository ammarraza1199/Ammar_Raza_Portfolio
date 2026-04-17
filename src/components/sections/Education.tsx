
import { motion } from 'framer-motion';
import { useScrollAnimation, staggerContainer, fadeUpVariant } from '../../hooks/useScrollAnimation';
import { resume } from '../../data/resume';
import { Card } from '../ui/Card';
import { GraduationCap } from 'lucide-react';

export const Education = () => {
  const scrollAnim = useScrollAnimation();

  return (
    <section id="education" className="py-24 relative z-10">
      <div className="container mx-auto px-6 max-w-4xl">
        <motion.div {...scrollAnim} variants={staggerContainer}>
          
          <motion.div variants={fadeUpVariant} className="mb-12">
            <h2 className="text-3xl font-display font-bold text-primary mb-4">05. Education</h2>
            <div className="w-16 h-1 bg-primary/50 mb-6"></div>
          </motion.div>

          <div className="space-y-8">
            {resume.education.map((edu, index) => (
              <motion.div variants={fadeUpVariant} key={index}>
                <Card hoverGlow className="flex flex-col md:flex-row gap-6 items-start">
                  <div className="bg-primary/10 p-4 rounded-xl border border-primary/20 shrink-0">
                    <GraduationCap className="w-8 h-8 text-primary" />
                  </div>
                  
                  <div className="flex-grow">
                    <div className="flex flex-wrap items-end justify-between mb-2">
                      <h3 className="text-2xl font-display font-bold text-white mb-1 md:mb-0">
                        {edu.degree}
                      </h3>
                      <span className="text-secondary font-mono bg-secondary/10 px-3 py-1 rounded-full border border-secondary/20 text-sm">
                        CGPA: {edu.cgpa}
                      </span>
                    </div>
                    
                    <h4 className="text-lg text-primary/80 font-medium mb-1">
                      {edu.institution}
                    </h4>
                    
                    <div className="flex items-center text-white/50 text-sm font-mono mb-6">
                      <span className="mr-4">{edu.duration}</span>
                      <span>{edu.location}</span>
                    </div>

                    <p className="text-white/70 font-sans">
                      <strong className="text-white/90 font-medium">Relevant Coursework:</strong>{' '}
                      {edu.coursework}
                    </p>
                  </div>
                </Card>
              </motion.div>
            ))}
          </div>
          
        </motion.div>
      </div>
    </section>
  );
};
