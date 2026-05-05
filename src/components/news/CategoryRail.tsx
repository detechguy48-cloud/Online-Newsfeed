import React, { useRef } from 'react';
import { Link } from 'react-router-dom';
import { ChevronLeft, ChevronRight, ArrowUpRight } from 'lucide-react';
import { Article } from '../../types/news';
import { ArticleCard } from '../ui/ArticleCard';
interface CategoryRailProps {
  title: string;
  articles: Article[];
  viewAllHref?: string;
  accentColor?: string;
}
export function CategoryRail({
  title,
  articles,
  viewAllHref,
  accentColor = 'bg-accent'
}: CategoryRailProps) {
  const scrollRef = useRef<HTMLDivElement>(null);
  const scroll = (dir: 'left' | 'right') => {
    if (!scrollRef.current) return;
    const amount = scrollRef.current.clientWidth * 0.85;
    scrollRef.current.scrollBy({
      left: dir === 'left' ? -amount : amount,
      behavior: 'smooth'
    });
  };
  if (articles.length === 0) return null;
  return (
    <section className="py-8">
      <div className="flex items-end justify-between mb-6 border-b border-border-light dark:border-border-dark pb-4">
        <div className="flex items-center gap-3">
          <span className={`w-1 h-8 ${accentColor}`} />
          <h2 className="text-2xl md:text-3xl font-serif font-bold text-primary-900 dark:text-white">
            {title}
          </h2>
        </div>
        <div className="flex items-center gap-2">
          {viewAllHref &&
          <Link
            to={viewAllHref}
            className="hidden md:inline-flex items-center gap-1 text-sm font-medium text-primary-600 dark:text-gray-300 hover:text-accent transition-colors mr-2">
            
              View all <ArrowUpRight className="w-4 h-4" />
            </Link>
          }
          <button
            onClick={() => scroll('left')}
            className="w-9 h-9 rounded-full border border-border-light dark:border-border-dark flex items-center justify-center text-primary-600 dark:text-gray-300 hover:border-accent hover:text-accent transition-colors"
            aria-label="Scroll left">
            
            <ChevronLeft className="w-4 h-4" />
          </button>
          <button
            onClick={() => scroll('right')}
            className="w-9 h-9 rounded-full border border-border-light dark:border-border-dark flex items-center justify-center text-primary-600 dark:text-gray-300 hover:border-accent hover:text-accent transition-colors"
            aria-label="Scroll right">
            
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>
      </div>

      <div
        ref={scrollRef}
        className="flex gap-6 overflow-x-auto scrollbar-hide scroll-smooth snap-x snap-mandatory pb-2">
        
        {articles.map((article) =>
        <div
          key={article.id}
          className="flex-shrink-0 w-[85%] sm:w-[60%] md:w-[40%] lg:w-[30%] snap-start">
          
            <ArticleCard article={article} variant="standard" />
          </div>
        )}
      </div>
    </section>);

}