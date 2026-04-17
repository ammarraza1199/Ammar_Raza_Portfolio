
import { motion, useMotionValue, useTransform } from 'framer-motion';
import { Link } from 'react-router-dom';
import { useScrollAnimation, staggerContainer, fadeUpVariant } from '../../hooks/useScrollAnimation';
import { resume } from '../../data/resume';
import { Badge } from '../ui/Badge';
import { ArrowUpRight } from 'lucide-react';

const ProjectCard = ({ project }: { project: any }) => {
  const x = useMotionValue(0);
  const y = useMotionValue(0);

  const rotateX = useTransform(y, [-100, 100], [5, -5]);
  const rotateY = useTransform(x, [-100, 100], [-5, 5]);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    x.set(e.clientX - rect.left - rect.width / 2);
    y.set(e.clientY - rect.top - rect.height / 2);
  };

  const handleMouseLeave = () => {
    x.set(0);
    y.set(0);
  };

  return (
    <motion.div
      style={{ perspective: 1000 }}
      variants={fadeUpVariant}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
    >
      <motion.div
        style={{ rotateX, rotateY }}
        className="h-full transform-gpu"
      >
        <Link to={`/projects/${project.slug}`} className="block h-full group">
          <div className="bg-white/5 backdrop-blur-md border border-white/10 rounded-2xl p-8 h-full shadow-xl relative overflow-hidden transition-all duration-300 group-hover:border-primary/50 group-hover:shadow-[0_0_30px_rgba(0,212,255,0.2)]">
            
            {/* Glow Effect */}
            <div className="absolute -inset-full bg-gradient-to-tr from-primary/10 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 blur-2xl" />

            <div className="relative z-10 flex flex-col h-full">
              <div className="flex justify-between items-start mb-6">
                <h3 className="text-2xl font-display font-bold text-white group-hover:text-primary transition-colors">
                  {project.name}
                </h3>
                <div className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center transform group-hover:bg-primary/20 group-hover:rotate-45 transition-all duration-300 border border-white/10">
                  <ArrowUpRight className="w-5 h-5 text-white/70 group-hover:text-primary" />
                </div>
              </div>

              <p className="text-white/70 font-sans leading-relaxed mb-6 flex-grow">
                {project.tagline}
              </p>

              <div className="mt-auto">
                <div className="flex items-center text-sm font-mono text-secondary mb-4">
                  <span className="mr-2">Impact:</span>
                  <span className="truncate">{project.impact || project.metrics[0]}</span>
                </div>

                <div className="flex flex-wrap gap-2 pt-4 border-t border-white/10">
                  {project.tech.slice(0, 4).map((tech: string, i: number) => (
                    <Badge key={i} variant="outline" className="text-[10px] px-2 py-0.5">
                      {tech}
                    </Badge>
                  ))}
                  {project.tech.length > 4 && (
                    <span className="text-xs text-white/40 flex items-center pl-1 font-mono">
                      +{project.tech.length - 4}
                    </span>
                  )}
                </div>
              </div>

            </div>
          </div>
        </Link>
      </motion.div>
    </motion.div>
  );
};

export const Projects = () => {
  const scrollAnim = useScrollAnimation();

  return (
    <section id="projects" className="py-24 relative z-10 bg-black/20">
      <div className="container mx-auto px-6">
        <motion.div {...scrollAnim} variants={staggerContainer} className="max-w-6xl mx-auto">
          
          <motion.div variants={fadeUpVariant} className="mb-16 text-center">
            <h2 className="text-3xl font-display font-bold text-primary mb-4">04. Engineering Case Studies</h2>
            <div className="w-16 h-1 bg-primary/50 mx-auto mb-6"></div>
            <p className="text-lg text-white/70 font-sans max-w-2xl mx-auto">
              Real-world systems prioritizing architecture, performance, and measurable impact.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {resume.projects.map((project, index) => (
              <ProjectCard key={index} project={project} />
            ))}
          </div>
          
        </motion.div>
      </div>
    </section>
  );
};
