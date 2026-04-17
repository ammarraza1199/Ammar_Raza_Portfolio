
import { motion } from 'framer-motion';
import { useScrollAnimation, staggerContainer, fadeUpVariant } from '../../hooks/useScrollAnimation';
import { resume } from '../../data/resume';
import { Card } from '../ui/Card';
import { Trophy, Award } from 'lucide-react';

export const Achievements = () => {
  const scrollAnim = useScrollAnimation();

  return (
    <section id="achievements" className="py-24 relative z-10 bg-black/20">
      <div className="container mx-auto px-6 max-w-5xl">
        <motion.div {...scrollAnim} variants={staggerContainer}>
          
          <motion.div variants={fadeUpVariant} className="mb-12">
            <h2 className="text-3xl font-display font-bold text-primary mb-4">06. Certifications & Achievements</h2>
            <div className="w-16 h-1 bg-primary/50 mb-6"></div>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            
            {/* Certifications */}
            <motion.div variants={fadeUpVariant} className="space-y-6">
              <div className="flex items-center text-xl font-display font-semibold text-white/90 mb-4">
                <Award className="w-6 h-6 mr-3 text-secondary" />
                Certifications
              </div>
              <div className="grid gap-4">
                {resume.achievements.certifications.map((cert, index) => (
                  <Card key={index} hoverGlow className="p-4 flex items-center bg-white/5 border-secondary/20 hover:border-secondary/50">
                    <div className="w-2 h-2 rounded-full bg-secondary mr-4 pulse-slow"></div>
                    <span className="text-white/80 font-sans">{cert}</span>
                  </Card>
                ))}
              </div>
            </motion.div>

            {/* Achievements */}
            <motion.div variants={fadeUpVariant} className="space-y-6">
              <div className="flex items-center text-xl font-display font-semibold text-white/90 mb-4">
                <Trophy className="w-6 h-6 mr-3 text-primary" />
                Awards & Recognition
              </div>
              <div className="grid gap-4">
                {resume.achievements.awards.map((award, index) => {
                  const [icon, text] = award.split(' ', 1).concat(award.substring(award.indexOf(' ') + 1));
                  return (
                    <Card key={index} hoverGlow className="p-4 flex flex-col md:flex-row items-start md:items-center bg-white/5 border-primary/20 hover:border-primary/50">
                      <span className="text-2xl mr-4 mb-2 md:mb-0">{icon}</span>
                      <span className="text-white/80 font-sans leading-relaxed flex-grow">{text}</span>
                    </Card>
                  );
                })}
              </div>
            </motion.div>

          </div>
          
        </motion.div>
      </div>
    </section>
  );
};
