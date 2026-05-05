import React from 'react';
import { Link } from 'react-router-dom';
import { Article } from '../../types/news';
import { formatTimeAgo } from '../../utils/formatDate';
import { Clock } from 'lucide-react';
interface ArticleCardProps {
  article: Article;
  variant?: 'standard' | 'featured' | 'compact' | 'hero';
}
export function ArticleCard({
  article,
  variant = 'standard'
}: ArticleCardProps) {
  if (variant === 'hero') {
    return (
      <Link
        to={`/article/${article.id}`}
        className="group relative block w-full h-[60vh] min-h-[400px] overflow-hidden rounded-xl">
        
        <img
          src={article.imageUrl}
          alt={article.title}
          className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" />
        
        <div className="absolute inset-0 bg-gradient-to-t from-primary-900/90 via-primary-900/40 to-transparent" />
        <div className="absolute bottom-0 left-0 p-8 md:p-12 w-full md:w-3/4">
          <div className="flex items-center space-x-3 mb-4">
            <span className="bg-accent text-white text-xs font-bold uppercase tracking-wider py-1 px-3 rounded-sm">
              {article.category}
            </span>
            <span className="text-gray-300 text-sm flex items-center">
              <Clock className="w-3 h-3 mr-1" />
              {formatTimeAgo(article.publishedAt)}
            </span>
          </div>
          <h2 className="text-3xl md:text-5xl font-serif font-bold text-white leading-tight mb-4 group-hover:text-gray-200 transition-colors">
            {article.title}
          </h2>
          <p className="text-gray-300 text-lg line-clamp-2 hidden md:block">
            {article.summary}
          </p>
        </div>
      </Link>);

  }
  if (variant === 'featured') {
    return (
      <Link
        to={`/article/${article.id}`}
        className="group flex flex-col md:flex-row gap-6 items-start">
        
        <div className="w-full md:w-1/2 lg:w-3/5 overflow-hidden rounded-xl aspect-[16/9]">
          <img
            src={article.imageUrl}
            alt={article.title}
            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105" />
          
        </div>
        <div className="w-full md:w-1/2 lg:w-2/5 flex flex-col justify-center h-full py-2">
          <div className="flex items-center space-x-3 mb-3">
            <span className="text-accent text-xs font-bold uppercase tracking-wider">
              {article.category}
            </span>
            <span className="text-gray-500 dark:text-gray-400 text-xs flex items-center">
              <Clock className="w-3 h-3 mr-1" />
              {formatTimeAgo(article.publishedAt)}
            </span>
          </div>
          <h3 className="text-2xl md:text-3xl font-serif font-bold text-primary-900 dark:text-white leading-tight mb-3 group-hover:text-accent transition-colors">
            {article.title}
          </h3>
          <p className="text-gray-600 dark:text-gray-300 line-clamp-3 mb-4">
            {article.summary}
          </p>
          <div className="text-sm font-medium text-primary-900 dark:text-gray-200">
            By {article.author.name}
          </div>
        </div>
      </Link>);

  }
  if (variant === 'compact') {
    return (
      <Link
        to={`/article/${article.id}`}
        className="group flex gap-4 items-start py-4 border-b border-border-light dark:border-border-dark last:border-0">
        
        <div className="flex-1">
          <div className="flex items-center space-x-2 mb-2">
            <span className="text-accent text-[10px] font-bold uppercase tracking-wider">
              {article.category}
            </span>
            <span className="text-gray-400 text-[10px]">
              {formatTimeAgo(article.publishedAt)}
            </span>
          </div>
          <h4 className="text-base font-serif font-bold text-primary-900 dark:text-white leading-snug group-hover:text-accent transition-colors">
            {article.title}
          </h4>
        </div>
        <div className="w-24 h-24 shrink-0 overflow-hidden rounded-lg">
          <img
            src={article.imageUrl}
            alt={article.title}
            className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105" />
          
        </div>
      </Link>);

  }
  // Standard variant
  return (
    <Link to={`/article/${article.id}`} className="group flex flex-col h-full">
      <div className="w-full aspect-[3/2] overflow-hidden rounded-xl mb-4">
        <img
          src={article.imageUrl}
          alt={article.title}
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105" />
        
      </div>
      <div className="flex flex-col flex-grow">
        <div className="flex items-center space-x-3 mb-2">
          <span className="text-accent text-xs font-bold uppercase tracking-wider">
            {article.category}
          </span>
          <span className="text-gray-500 dark:text-gray-400 text-xs flex items-center">
            <Clock className="w-3 h-3 mr-1" />
            {formatTimeAgo(article.publishedAt)}
          </span>
        </div>
        <h3 className="text-xl font-serif font-bold text-primary-900 dark:text-white leading-tight mb-2 group-hover:text-accent transition-colors">
          {article.title}
        </h3>
        <p className="text-gray-600 dark:text-gray-400 text-sm line-clamp-2 mb-4 flex-grow">
          {article.summary}
        </p>
        <div className="text-xs font-medium text-gray-500 dark:text-gray-400 mt-auto">
          By {article.author.name}
        </div>
      </div>
    </Link>);

}