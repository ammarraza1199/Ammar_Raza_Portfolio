
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { Button } from '../components/ui/Button';
import { ArrowLeft } from 'lucide-react';

export default function NotFound() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-background relative overflow-hidden">
      <div className="absolute inset-0 bg-grid opacity-20 pointer-events-none"></div>
      
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-center relative z-10"
      >
        <h1 className="text-9xl font-display font-bold text-transparent bg-clip-text bg-gradient-to-r from-primary to-secondary mb-4 drop-shadow-[0_0_20px_rgba(0,212,255,0.3)]">
          404
        </h1>
        <h2 className="text-2xl font-mono text-white/80 mb-8">Page Not Found</h2>
        
        <p className="text-white/50 mb-8 font-sans">
          The module you are looking for has been deprecated or moved.
        </p>
        
        <Button as={Link} to="/" variant="outline" className="group">
          <ArrowLeft className="w-4 h-4 mr-2 group-hover:-translate-x-1 transition-transform" />
          Back to Root
        </Button>
      </motion.div>
    </div>
  );
}
