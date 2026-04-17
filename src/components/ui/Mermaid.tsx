import { useEffect, useRef } from 'react';
import mermaid from 'mermaid';

// Initialize mermaid with custom theme for dark mode
mermaid.initialize({
  startOnLoad: false,
  theme: 'base',
  themeVariables: {
    primaryColor: '#00d4ff',
    primaryTextColor: '#fff',
    primaryBorderColor: '#00d4ff',
    lineColor: '#00d4ff',
    secondaryColor: '#7c3aed',
    tertiaryColor: '#1e1e2e',
    mainBkg: '#0b0b0f',
    nodeBorder: '#00d4ff',
    clusterBkg: '#16161e',
    titleColor: '#fff',
    edgeLabelBackground: '#16161e',
    nodeTextColor: '#fff',
  },
  securityLevel: 'loose',
  fontFamily: 'JetBrains Mono, Fira Code, monospace',
});

interface MermaidProps {
  chart: string;
}

export const Mermaid = ({ chart }: MermaidProps) => {
  const ref = useRef<HTMLDivElement>(null);
  const id = useRef(`mermaid-${Math.random().toString(36).substr(2, 9)}`);

  useEffect(() => {
    const renderChart = async () => {
      if (ref.current && chart) {
        try {
          // Clear previous content
          ref.current.innerHTML = '';
          const { svg } = await mermaid.render(id.current, chart);
          if (ref.current) {
            ref.current.innerHTML = svg;
          }
        } catch (error) {
          console.error('Mermaid render error:', error);
          if (ref.current) {
             ref.current.innerHTML = `<pre class="text-xs text-red-400 p-4 border border-red-500/20 rounded bg-red-500/5">${chart}</pre>`;
          }
        }
      }
    };
    renderChart();
  }, [chart]);

  return (
    <div 
      className="bg-black/40 p-6 rounded-xl border border-white/5 overflow-x-auto min-h-[300px] flex items-center justify-center" 
      ref={ref} 
    />
  );
};
