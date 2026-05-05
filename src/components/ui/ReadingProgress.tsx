import React, { useEffect, useState } from 'react';
export function ReadingProgress() {
  const [progress, setProgress] = useState(0);
  useEffect(() => {
    const updateProgress = () => {
      const scrollTop = window.scrollY;
      const docHeight =
      document.documentElement.scrollHeight - window.innerHeight;
      const pct = docHeight > 0 ? scrollTop / docHeight * 100 : 0;
      setProgress(Math.min(100, Math.max(0, pct)));
    };
    updateProgress();
    window.addEventListener('scroll', updateProgress, {
      passive: true
    });
    return () => window.removeEventListener('scroll', updateProgress);
  }, []);
  return (
    <div
      className="fixed top-0 left-0 right-0 h-1 z-[60] bg-transparent pointer-events-none"
      role="progressbar"
      aria-valuenow={Math.round(progress)}
      aria-valuemin={0}
      aria-valuemax={100}>
      
      <div
        className="h-full bg-accent transition-[width] duration-100 ease-out"
        style={{
          width: `${progress}%`
        }} />
      
    </div>);

}