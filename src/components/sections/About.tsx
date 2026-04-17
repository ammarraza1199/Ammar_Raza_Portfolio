
import { motion } from 'framer-motion';
import { useScrollAnimation, fadeUpVariant, staggerContainer } from '../../hooks/useScrollAnimation';
import { resume } from '../../data/resume';
import { useCountUp } from '../../hooks/useCountUp';
import { Card } from '../ui/Card';
import { Code, Brain, Server } from 'lucide-react';

const icons: Record<string, React.ReactNode> = {
  Code: <Code className="w-8 h-8 text-primary" />,
  Brain: <Brain className="w-8 h-8 text-secondary" />,
  Server: <Server className="w-8 h-8 text-primary/80" />
};

export const About = () => {
  const scrollAnim = useScrollAnimation();

  return (
    <section id="about" className="py-24 relative z-10">
      <div className="container mx-auto px-6">
        <motion.div {...scrollAnim} variants={staggerContainer} className="flex flex-col gap-12">
          
          <motion.div variants={fadeUpVariant} className="max-w-3xl">
            <h2 className="text-3xl font-display font-bold mb-6 text-primary">01. About Me</h2>
            <p className="text-lg text-white/80 leading-relaxed font-sans">
              {resume.personal.summary}
            </p>
          </motion.div>

          {/* Focus Areas */}
          <motion.div variants={staggerContainer} className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-8">
            {resume.focusAreas.map((area, index) => (
              <motion.div variants={fadeUpVariant} key={index}>
                <Card hoverGlow className="h-full border-primary/20">
                  <div className="mb-4 bg-white/5 w-16 h-16 rounded-full flex items-center justify-center border border-white/10 group-hover:border-primary/30 transition-colors">
                    {icons[area.icon]}
                  </div>
                  <h3 className="text-xl font-display font-semibold mb-2">{area.title}</h3>
                  <p className="text-sm text-white/60">{area.desc}</p>
                </Card>
              </motion.div>
            ))}
          </motion.div>

          {/* Metrics */}
          <motion.div variants={staggerContainer} className="grid grid-cols-2 md:grid-cols-4 gap-6 mt-12 bg-white/5 border border-white/10 rounded-2xl p-8 shadow-inner">
            {resume.metrics.map((metric, index) => {
              const { count, ref } = useCountUp(metric.value, 2.5);
              return (
                <motion.div variants={fadeUpVariant} key={index} className="flex flex-col items-center justify-center text-center">
                  <div className="text-4xl md:text-5xl font-mono font-bold text-transparent bg-clip-text bg-gradient-to-r from-primary to-secondary mb-2" ref={ref}>
                    {metric.prefix}{count}{metric.suffix}
                  </div>
                  <div className="text-xs md:text-sm text-white/50 uppercase tracking-widest">{metric.label}</div>
                </motion.div>
              );
            })}
          </motion.div>
          
        </motion.div>
      </div>
    </section>
  );
};
