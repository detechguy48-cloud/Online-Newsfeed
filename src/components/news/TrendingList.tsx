import React from 'react';
import { Link } from 'react-router-dom';
import { TrendingUp } from 'lucide-react';
import { Article } from '../../types/news';
import { formatTimeAgo } from '../../utils/formatDate';
interface TrendingListProps {
  articles: Article[];
}
export function TrendingList({ articles }: TrendingListProps) {
  return (
    <div className="bg-white dark:bg-primary-800/50 rounded-xl p-6 border border-border-light dark:border-border-dark">
      <div className="flex items-center gap-2 mb-6 pb-4 border-b border-border-light dark:border-border-dark">
        <TrendingUp className="w-5 h-5 text-accent" />
        <h3 className="text-lg font-serif font-bold text-primary-900 dark:text-white">
          Trending Now
        </h3>
      </div>
      <ol className="space-y-5">
        {articles.map((article, idx) =>
        <li key={article.id}>
            <Link
            to={`/article/${article.id}`}
            className="group flex gap-4 items-start">
            
              <span className="font-serif text-4xl font-bold text-gray-200 dark:text-primary-700 leading-none w-10 shrink-0 group-hover:text-accent transition-colors">
                {String(idx + 1).padStart(2, '0')}
              </span>
              <div className="flex-1 min-w-0">
                <p className="text-xs text-accent font-bold uppercase tracking-wider mb-1">
                  {article.category}
                </p>
                <h4 className="text-sm font-serif font-bold text-primary-900 dark:text-white leading-snug line-clamp-2 group-hover:text-accent transition-colors">
                  {article.title}
                </h4>
                <p className="text-xs text-gray-500 dark:text-gray-400 mt-1.5">
                  {formatTimeAgo(article.publishedAt)}
                </p>
              </div>
            </Link>
          </li>
        )}
      </ol>
    </div>);

}