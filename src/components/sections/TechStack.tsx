
import { motion } from 'framer-motion';
import { useScrollAnimation, staggerContainer, fadeUpVariant } from '../../hooks/useScrollAnimation';
import { resume } from '../../data/resume';
import { Badge } from '../ui/Badge';

export const TechStack = () => {
  const scrollAnim = useScrollAnimation();

  return (
    <section id="techstack" className="py-24 relative z-10 bg-black/20">
      <div className="container mx-auto px-6">
        <motion.div {...scrollAnim} variants={staggerContainer} className="max-w-4xl mx-auto">
          
          <motion.div variants={fadeUpVariant} className="mb-12">
            <h2 className="text-3xl font-display font-bold text-primary mb-4">02. Technical Arsenal</h2>
            <div className="w-16 h-1 bg-primary/50 mb-6"></div>
            <p className="text-lg text-white/70 font-sans">
              Technologies and tools I use to build scalable, production-grade systems.
            </p>
          </motion.div>

          {Object.entries(resume.techStack).map(([category, skills], index) => (
            <motion.div variants={fadeUpVariant} key={index} className="mb-8">
              <h3 className="text-xl font-display font-semibold text-white/90 mb-4">{category}</h3>
              <div className="flex flex-wrap gap-3">
                {skills.map((skill, sIndex) => (
                  <Badge 
                    key={sIndex} 
                    variant={index % 2 === 0 ? "primary" : "secondary"}
                    className="hover:scale-105 hover:shadow-[0_0_15px_rgba(0,212,255,0.4)] transition-all duration-300 px-4 py-1.5"
                  >
                    {skill}
                  </Badge>
                ))}
              </div>
            </motion.div>
          ))}
          
        </motion.div>
      </div>
    </section>
  );
};
