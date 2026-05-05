import React, { useEffect, useState } from 'react';
import { Article } from '../../types/news';
import { newsService } from '../../services/newsService';
import { AlertCircle } from 'lucide-react';
export function BreakingTicker() {
  const [breakingNews, setBreakingNews] = useState<Article[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  useEffect(() => {
    const fetchBreaking = async () => {
      try {
        const news = await newsService.getBreakingNews();
        setBreakingNews(news);
      } catch (error) {
        console.error('Failed to fetch breaking news', error);
      } finally {
        setIsLoading(false);
      }
    };
    fetchBreaking();
  }, []);
  if (isLoading || breakingNews.length === 0) return null;
  return (
    <div className="bg-accent text-white py-2 px-4 flex items-center overflow-hidden border-b border-accent-hover relative z-20">
      <div className="flex items-center font-bold text-sm uppercase tracking-wider mr-4 shrink-0 z-10 bg-accent pr-4">
        <AlertCircle className="w-4 h-4 mr-2" />
        Breaking
      </div>
      <div className="flex-1 overflow-hidden relative">
        <div className="animate-ticker whitespace-nowrap flex gap-8">
          {breakingNews.map((article, idx) =>
          <span key={`${article.id}-${idx}`} className="text-sm font-medium">
              <span className="opacity-70 mr-2">{article.category}</span>
              {article.title}
            </span>
          )}
          {/* Duplicate for seamless loop */}
          {breakingNews.map((article, idx) =>
          <span
            key={`dup-${article.id}-${idx}`}
            className="text-sm font-medium">
            
              <span className="opacity-70 mr-2">{article.category}</span>
              {article.title}
            </span>
          )}
        </div>
      </div>
    </div>);

}