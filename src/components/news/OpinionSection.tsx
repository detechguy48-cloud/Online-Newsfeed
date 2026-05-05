import React from 'react';
import { Link } from 'react-router-dom';
import { Quote } from 'lucide-react';
import { Article } from '../../types/news';
interface OpinionSectionProps {
  articles: Article[];
}
export function OpinionSection({ articles }: OpinionSectionProps) {
  if (articles.length === 0) return null;
  return (
    <section className="py-12 my-12 border-y border-border-light dark:border-border-dark">
      <div className="flex items-end justify-between mb-10">
        <div>
          <p className="text-accent text-xs font-bold uppercase tracking-[0.2em] mb-2">
            Voices
          </p>
          <h2 className="text-3xl md:text-4xl font-serif font-bold text-primary-900 dark:text-white italic">
            Opinion
          </h2>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {articles.slice(0, 3).map((article) =>
        <Link
          key={article.id}
          to={`/article/${article.id}`}
          className="group block">
          
            <Quote className="w-8 h-8 text-accent/40 mb-4 group-hover:text-accent transition-colors" />
            <h3 className="font-serif text-xl md:text-2xl font-bold text-primary-900 dark:text-white leading-tight italic mb-4 group-hover:text-accent transition-colors">
              {article.title}
            </h3>
            <div className="flex items-center gap-3 pt-4 border-t border-border-light dark:border-border-dark">
              <div className="w-10 h-10 rounded-full bg-gradient-to-br from-accent to-accent-hover flex items-center justify-center text-white font-bold text-sm">
                {article.author.name.charAt(0)}
              </div>
              <div>
                <p className="text-sm font-medium text-primary-900 dark:text-white">
                  {article.author.name}
                </p>
                <p className="text-xs text-gray-500 dark:text-gray-400">
                  {article.author.role}
                </p>
              </div>
            </div>
          </Link>
        )}
      </div>
    </section>);

}