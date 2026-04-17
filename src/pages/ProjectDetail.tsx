import { useEffect } from 'react';
import { useParams, Link, Navigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { resume } from '../data/resume';
import { Button } from '../components/ui/Button';
import { Badge } from '../components/ui/Badge';
import { ArrowLeft, ExternalLink, Activity, Network, Code2, AlertTriangle } from 'lucide-react';
import { Mermaid } from '../components/ui/Mermaid';

export default function ProjectDetail() {
  const { slug } = useParams<{ slug: string }>();
  
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [slug]);

  const project = resume.projects.find(p => p.slug === slug) as any;

  if (!project) {
    return <Navigate to="/404" replace />;
  }

  const fadeIn = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6 } }
  };

  const stagger = {
    visible: { transition: { staggerChildren: 0.1 } }
  };

  return (
    <div className="min-h-screen bg-background text-foreground relative overflow-x-hidden pt-12 pb-24">
      {/* Background elements */}
      <div className="fixed inset-0 bg-grid opacity-20 pointer-events-none z-0"></div>
      <div className="fixed top-0 left-1/2 -translate-x-1/2 w-[800px] h-[500px] bg-primary/10 rounded-full blur-[120px] pointer-events-none z-0"></div>

      <div className="container mx-auto px-6 max-w-4xl relative z-10">
        
        <motion.div initial="hidden" animate="visible" variants={stagger} className="mb-12">
          <motion.div variants={fadeIn} className="mb-12">
            <Button as={Link} to="/#projects" variant="ghost" className="pl-0 text-white/50 hover:text-white group">
              <ArrowLeft className="w-4 h-4 mr-2 group-hover:-translate-x-1 transition-transform" />
              Back to Portfolio
            </Button>
          </motion.div>

          <motion.div variants={fadeIn} className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-8 mt-4">
            <div>
              <h1 className="text-4xl md:text-5xl font-display font-bold text-white mb-4 tracking-tight">
                {project.name}
              </h1>
              <p className="text-xl text-primary font-mono max-w-2xl">
                {project.tagline}
              </p>
            </div>
            
            {project.liveDemo && project.liveDemo !== "#" && (
              <Button as="a" href={project.liveDemo} target="_blank" rel="noopener noreferrer" className="shrink-0 group">
                Live Demo
                <ExternalLink className="w-4 h-4 ml-2 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
              </Button>
            )}
          </motion.div>

          <motion.div variants={fadeIn} className="flex flex-wrap gap-2 mb-12 pb-8 border-b border-white/10">
            {project.tech.map((tech: string, i: number) => (
              <Badge key={i} variant="primary" className="px-3 py-1 text-sm bg-primary/10">
                {tech}
              </Badge>
            ))}
          </motion.div>
        </motion.div>

        <motion.div initial="hidden" animate="visible" variants={stagger} className="space-y-16">
          
          {/* Overview & Problem */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
            <motion.div variants={fadeIn}>
              <h2 className="text-2xl font-display font-semibold text-white mb-4 flex items-center">
                <Activity className="w-6 h-6 mr-3 text-secondary" />
                Overview
              </h2>
              <p className="text-lg text-white/70 font-sans leading-relaxed">
                {project.overview}
              </p>
            </motion.div>
            
            <motion.div variants={fadeIn}>
              <h2 className="text-2xl font-display font-semibold text-white mb-4 flex items-center">
                <AlertTriangle className="w-6 h-6 mr-3 text-red-400" />
                The Problem
              </h2>
              <div className="bg-red-500/5 border border-red-500/20 rounded-xl p-6">
                <p className="text-lg text-white/80 font-sans leading-relaxed">
                  {project.problem}
                </p>
              </div>
            </motion.div>
          </div>

          {/* Solution & Architecture */}
          <motion.div variants={fadeIn} className="bg-white/5 border border-white/10 rounded-2xl p-8 relative overflow-hidden">
            <div className="absolute top-0 right-0 w-64 h-64 bg-primary/10 rounded-full blur-[80px] -translate-y-1/2 translate-x-1/2"></div>
            
            <h2 className="text-2xl font-display font-semibold text-white mb-6 flex items-center relative z-10">
              <Network className="w-6 h-6 mr-3 text-primary" />
              Solution Architecture
            </h2>
            
            <p className="text-lg text-white/80 font-sans mb-8 leading-relaxed relative z-10">
              {project.solution}
            </p>
            
            {project.architecture && (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 relative z-10">
                {project.architecture.map((item: string, i: number) => {
                  const [key, val] = item.split(': ');
                  return (
                    <div key={i} className="bg-background/50 border border-white/5 p-4 rounded-lg">
                      <span className="block text-primary text-sm font-mono mb-1">{key}</span>
                      <span className="text-white/80 font-sans">{val || item}</span>
                    </div>
                  );
                })}
              </div>
            )}
          </motion.div>

          {/* Technical Details & Challenges */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
            
            <motion.div variants={fadeIn}>
              <h2 className="text-2xl font-display font-semibold text-white mb-6 flex items-center">
                <Code2 className="w-6 h-6 mr-3 text-white/80" />
                Key Metrics
              </h2>
              <ul className="space-y-4">
                {project.metrics.map((metric: string, i: number) => (
                  <li key={i} className="flex items-start bg-white/5 p-4 rounded-lg border border-white/5">
                    <span className="text-primary mr-3 mt-1 font-bold">✓</span>
                    <span className="text-white/80 leading-relaxed font-sans">{metric}</span>
                  </li>
                ))}
              </ul>
            </motion.div>

            {(project.technical || project.challenges) && (
              <motion.div variants={fadeIn} className="space-y-12">
                {project.technical && (
                  <div>
                    <h2 className="text-2xl font-display font-semibold text-white mb-6">Technical Implementation</h2>
                    <ul className="space-y-3">
                      {project.technical.map((tech: string, i: number) => (
                        <li key={i} className="flex items-start text-white/70 font-sans">
                          <span className="text-secondary mr-2">▸</span>
                          {tech}
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
                
                {project.challenges && (
                  <div>
                    <h2 className="text-xl font-display font-semibold text-white mb-4">Challenges Overcome</h2>
                    <p className="text-white/70 font-sans leading-relaxed border-l-2 border-primary/50 pl-4 py-1 bg-gradient-to-r from-primary/5 to-transparent">
                      {project.challenges}
                    </p>
                  </div>
                )}
              </motion.div>
            )}
            
          </div>
          
          {/* Diagrams Section */}
          {project.mermaid && (
            <motion.div variants={fadeIn} className="space-y-12">
              <div className="w-full h-px bg-gradient-to-r from-transparent via-white/10 to-transparent my-12" />
              
              <h2 className="text-3xl font-display font-bold text-white mb-8 text-center">System Design & Workflows</h2>
              
              <div className="grid grid-cols-1 gap-12">
                {project.mermaid.architecture && (
                  <div className="space-y-4">
                    <h3 className="text-xl font-display font-semibold text-primary/80 flex items-center">
                      <Network className="w-5 h-5 mr-3" />
                      System Architecture
                    </h3>
                    <div className="p-1 rounded-2xl bg-gradient-to-br from-primary/20 via-transparent to-secondary/20">
                      <div className="bg-[#0b0b0f] rounded-[15px] overflow-hidden p-6 md:p-10">
                        <Mermaid chart={project.mermaid.architecture} />
                      </div>
                    </div>
                  </div>
                )}

                {project.mermaid.layers && (
                  <div className="space-y-4">
                    <h3 className="text-xl font-display font-semibold text-primary/60 flex items-center">
                      <Network className="w-5 h-5 mr-3" />
                      Platform Layers
                    </h3>
                    <div className="p-1 rounded-2xl bg-white/5">
                      <div className="bg-[#0b0b0f] rounded-[15px] overflow-hidden p-6 md:p-10 text-white/90">
                        <Mermaid chart={project.mermaid.layers} />
                      </div>
                    </div>
                  </div>
                )}

                {project.mermaid.vision && (
                  <div className="space-y-4">
                    <h3 className="text-xl font-display font-semibold text-secondary/80 flex items-center">
                      <Activity className="w-5 h-5 mr-3" />
                      Vision Pipeline (Edge AI)
                    </h3>
                    <div className="p-1 rounded-2xl bg-white/5">
                      <div className="bg-[#0b0b0f] rounded-[15px] overflow-hidden p-6 md:p-10 text-white/90">
                        <Mermaid chart={project.mermaid.vision} />
                      </div>
                    </div>
                  </div>
                )}

                {project.mermaid.interaction && (
                  <div className="space-y-4">
                    <h3 className="text-xl font-display font-semibold text-primary/80 flex items-center">
                      <Network className="w-5 h-5 mr-3" />
                      Interaction Orchestrator
                    </h3>
                    <div className="p-1 rounded-2xl bg-white/5">
                      <div className="bg-[#0b0b0f] rounded-[15px] overflow-hidden p-6 md:p-10 text-white/90">
                        <Mermaid chart={project.mermaid.interaction} />
                      </div>
                    </div>
                  </div>
                )}

                {project.mermaid.nlu && (
                  <div className="space-y-4">
                    <h3 className="text-xl font-display font-semibold text-secondary/60 flex items-center">
                      <Code2 className="w-5 h-5 mr-3" />
                      NLU Hierarchy Flow
                    </h3>
                    <div className="p-1 rounded-2xl bg-white/5">
                      <div className="bg-[#0b0b0f] rounded-[15px] overflow-hidden p-6 md:p-10 text-white/90">
                        <Mermaid chart={project.mermaid.nlu} />
                      </div>
                    </div>
                  </div>
                )}

                {project.mermaid.workflow && (
                  <div className="space-y-4">
                    <h3 className="text-xl font-display font-bold text-white/80 flex items-center">
                      <Activity className="w-5 h-5 mr-3 text-secondary" />
                      System Workflow
                    </h3>
                    <div className="p-1 rounded-2xl bg-gradient-to-br from-secondary/20 via-transparent to-primary/20">
                      <div className="bg-[#0b0b0f] rounded-[15px] overflow-hidden p-6 md:p-10">
                        <Mermaid chart={project.mermaid.workflow} />
                      </div>
                    </div>
                  </div>
                )}

                {project.mermaid.audio && (
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    <div className="space-y-4">
                      <h3 className="text-xl font-display font-semibold text-primary/80 flex items-center">
                        <Activity className="w-5 h-5 mr-3" />
                        Audio Engine
                      </h3>
                      <div className="p-1 rounded-2xl bg-white/5 h-full">
                        <div className="bg-[#0b0b0f] rounded-[15px] overflow-hidden p-6 h-full">
                          <Mermaid chart={project.mermaid.audio} />
                        </div>
                      </div>
                    </div>
                    {project.mermaid.motor && (
                      <div className="space-y-4">
                        <h3 className="text-xl font-display font-semibold text-secondary/80 flex items-center">
                          <Network className="w-5 h-5 mr-3" />
                          Motor Pipeline
                        </h3>
                        <div className="p-1 rounded-2xl bg-white/5 h-full">
                          <div className="bg-[#0b0b0f] rounded-[15px] overflow-hidden p-6 h-full">
                            <Mermaid chart={project.mermaid.motor} />
                          </div>
                        </div>
                      </div>
                    )}
                  </div>
                )}

                {project.mermaid.sequence && (
                  <div className="space-y-4">
                    <h3 className="text-xl font-display font-semibold text-white/50 flex items-center">
                      <Code2 className="w-5 h-5 mr-3" />
                      Data Sequence
                    </h3>
                    <div className="p-1 rounded-2xl bg-white/5">
                      <div className="bg-[#0b0b0f] rounded-[15px] overflow-hidden p-6 md:p-10">
                        <Mermaid chart={project.mermaid.sequence} />
                      </div>
                    </div>
                  </div>
                )}
              </div>
            </motion.div>
          )}

        </motion.div>
      </div>
    </div>
  );
}
