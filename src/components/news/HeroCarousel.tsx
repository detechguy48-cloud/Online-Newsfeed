import React, { useCallback, useEffect, useState, lazy } from 'react';
import { Link } from 'react-router-dom';
import { ChevronLeft, ChevronRight, Clock } from 'lucide-react';
import { Article } from '../../types/news';
import { formatTimeAgo } from '../../utils/formatDate';
interface HeroCarouselProps {
  slides: Article[];
  autoPlayMs?: number;
}
export function HeroCarousel({ slides, autoPlayMs = 6000 }: HeroCarouselProps) {
  const [current, setCurrent] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const next = useCallback(() => {
    setCurrent((prev) => (prev + 1) % slides.length);
  }, [slides.length]);
  const prev = useCallback(() => {
    setCurrent((prev) => (prev - 1 + slides.length) % slides.length);
  }, [slides.length]);
  useEffect(() => {
    if (isPaused || slides.length <= 1) return;
    const timer = setInterval(next, autoPlayMs);
    return () => clearInterval(timer);
  }, [next, autoPlayMs, isPaused, slides.length]);
  if (slides.length === 0) return null;
  return (
    <section
      className="relative w-full h-[70vh] min-h-[500px] overflow-hidden rounded-2xl group"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      aria-roledescription="carousel"
      aria-label="Featured stories">
      
      {/* Slides */}
      {slides.map((article, idx) =>
      <Link
        key={article.id}
        to={`/article/${article.id}`}
        className={`absolute inset-0 transition-opacity duration-700 ease-in-out ${idx === current ? 'opacity-100 z-10' : 'opacity-0 z-0 pointer-events-none'}`}
        aria-hidden={idx !== current}>
        
          <img
          src={article.imageUrl}
          alt={article.title}
          className="absolute inset-0 w-full h-full object-cover"
          loading={idx === 0 ? 'eager' : 'lazy'} />
        
          <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent" />
          <div className="absolute bottom-0 left-0 p-6 md:p-12 lg:p-16 w-full md:w-4/5 lg:w-3/4">
            <div className="flex items-center gap-3 mb-4">
              <span className="bg-accent text-white text-xs font-bold uppercase tracking-widest py-1.5 px-3">
                {article.category}
              </span>
              {article.isBreaking &&
            <span className="flex items-center gap-1.5 text-white text-xs font-bold uppercase tracking-widest">
                  <span className="w-2 h-2 rounded-full bg-accent animate-pulse" />
                  Breaking
                </span>
            }
              <span className="text-gray-300 text-sm flex items-center">
                <Clock className="w-3 h-3 mr-1" />
                {formatTimeAgo(article.publishedAt)}
              </span>
            </div>
            <h2 className="text-3xl md:text-5xl lg:text-6xl font-serif font-bold text-white leading-[1.05] mb-4 max-w-4xl">
              {article.title}
            </h2>
            <p className="text-gray-200 text-base md:text-lg line-clamp-2 max-w-2xl hidden md:block">
              {article.summary}
            </p>
          </div>
        </Link>
      )}

      {/* Arrow controls */}
      <button
        onClick={(e) => {
          e.preventDefault();
          prev();
        }}
        className="absolute left-4 top-1/2 -translate-y-1/2 z-20 w-12 h-12 rounded-full bg-white/10 backdrop-blur-md hover:bg-white/25 text-white flex items-center justify-center transition-all opacity-0 group-hover:opacity-100"
        aria-label="Previous slide">
        
        <ChevronLeft className="w-6 h-6" />
      </button>
      <button
        onClick={(e) => {
          e.preventDefault();
          next();
        }}
        className="absolute right-4 top-1/2 -translate-y-1/2 z-20 w-12 h-12 rounded-full bg-white/10 backdrop-blur-md hover:bg-white/25 text-white flex items-center justify-center transition-all opacity-0 group-hover:opacity-100"
        aria-label="Next slide">
        
        <ChevronRight className="w-6 h-6" />
      </button>

      {/* Dots indicator */}
      <div className="absolute bottom-6 right-6 md:bottom-8 md:right-12 z-20 flex gap-2">
        {slides.map((_, idx) =>
        <button
          key={idx}
          onClick={(e) => {
            e.preventDefault();
            setCurrent(idx);
          }}
          className={`h-1.5 rounded-full transition-all duration-300 ${idx === current ? 'w-8 bg-white' : 'w-4 bg-white/40 hover:bg-white/60'}`}
          aria-label={`Go to slide ${idx + 1}`}
          aria-current={idx === current} />

        )}
      </div>

      {/* Slide counter */}
      <div className="absolute top-6 right-6 z-20 bg-black/40 backdrop-blur-md text-white text-xs font-mono px-3 py-1.5 rounded-full">
        {String(current + 1).padStart(2, '0')} /{' '}
        {String(slides.length).padStart(2, '0')}
      </div>
    </section>);

}