import { useEffect } from 'react';

const PerformanceMonitor = () => {
  useEffect(() => {
    // Monitor bundle size
    if (process.env.NODE_ENV === 'development') {
      console.log('Performance monitoring enabled');
      
      // Log when components are loaded
      const observer = new PerformanceObserver((list) => {
        list.getEntries().forEach((entry) => {
          if (entry.entryType === 'navigation') {
            console.log('Page load time:', entry.loadEventEnd - entry.loadEventStart, 'ms');
          }
        });
      });
      
      observer.observe({ entryTypes: ['navigation'] });
    }
  }, []);

  return null;
};

export default PerformanceMonitor;
