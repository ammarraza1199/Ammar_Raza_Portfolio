import { Suspense, lazy } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Home from './pages/Home';
import NotFound from './pages/NotFound';
import { ErrorBoundary } from './components/ui/ErrorBoundary';

const ProjectDetail = lazy(() => import('./pages/ProjectDetail'));

function App() {
  return (
    <Router>
      <div className="min-h-screen selection:bg-primary/30 selection:text-primary">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route 
            path="/projects/:slug" 
            element={
              <ErrorBoundary>
                <Suspense fallback={
                  <div className="min-h-screen flex items-center justify-center bg-background">
                    <div className="w-10 h-10 border-2 border-primary border-t-transparent rounded-full animate-spin"></div>
                  </div>
                }>
                  <ProjectDetail />
                </Suspense>
              </ErrorBoundary>
            } 
          />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;
