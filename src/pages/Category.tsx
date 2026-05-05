import React, { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import { Article, Category as CategoryType } from '../types/news';
import { newsService } from '../services/newsService';
import { ArticleCard } from '../components/ui/ArticleCard';
import { Layout } from '../components/layout/Layout';
export function Category() {
  const { type } = useParams<{
    type: string;
  }>();
  const [articles, setArticles] = useState<Article[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  // Capitalize first letter for display and matching
  const categoryName = type ? type.charAt(0).toUpperCase() + type.slice(1) : '';
  useEffect(() => {
    const fetchCategoryNews = async () => {
      setIsLoading(true);
      try {
        if (categoryName) {
          const news = await newsService.getByCategory(
            categoryName as CategoryType
          );
          setArticles(news);
        }
      } catch (error) {
        console.error('Error fetching category news', error);
      } finally {
        setIsLoading(false);
      }
    };
    fetchCategoryNews();
  }, [categoryName]);
  return (
    <Layout>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="mb-12 border-b-2 border-primary-900 dark:border-white pb-6">
          <h1 className="text-4xl md:text-5xl font-serif font-bold text-primary-900 dark:text-white">
            {categoryName} News
          </h1>
          <p className="mt-4 text-gray-600 dark:text-gray-400 text-lg">
            The latest updates, deep analysis, and breaking stories in{' '}
            {categoryName.toLowerCase()}.
          </p>
        </div>

        {isLoading ?
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 animate-pulse">
            {[1, 2, 3, 4, 5, 6].map((i) =>
          <div key={i} className="space-y-4">
                <div className="h-48 bg-gray-200 dark:bg-primary-800 rounded-xl"></div>
                <div className="h-6 bg-gray-200 dark:bg-primary-800 rounded w-3/4"></div>
                <div className="h-4 bg-gray-200 dark:bg-primary-800 rounded w-full"></div>
                <div className="h-4 bg-gray-200 dark:bg-primary-800 rounded w-5/6"></div>
              </div>
          )}
          </div> :
        articles.length > 0 ?
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {articles.map((article) =>
          <ArticleCard
            key={article.id}
            article={article}
            variant="standard" />

          )}
          </div> :

        <div className="text-center py-20">
            <h3 className="text-2xl font-serif text-gray-500 dark:text-gray-400">
              No articles found in this category.
            </h3>
          </div>
        }
      </div>
    </Layout>);

}