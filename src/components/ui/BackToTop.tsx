import React, { useEffect, useState } from 'react';
import { ArrowUp } from 'lucide-react';
export function BackToTop() {
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 600);
    window.addEventListener('scroll', onScroll, {
      passive: true
    });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);
  return (
    <button
      onClick={() =>
      window.scrollTo({
        top: 0,
        behavior: 'smooth'
      })
      }
      className={`fixed bottom-8 right-8 z-40 w-12 h-12 rounded-full bg-accent hover:bg-accent-hover text-white shadow-lg flex items-center justify-center transition-all duration-300 ${visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4 pointer-events-none'}`}
      aria-label="Back to top">
      
      <ArrowUp className="w-5 h-5" />
    </button>);

}