import React, { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { Article } from '../types/news';
import { newsService } from '../services/newsService';
import { Layout } from '../components/layout/Layout';
import { formatDate } from '../utils/formatDate';
import { Share2, Bookmark, Twitter, Facebook, Linkedin } from 'lucide-react';
import { ReadingProgress } from '../components/ui/ReadingProgress';
import { ArticleCard } from '../components/ui/ArticleCard';
export function ArticleDetail() {
  const { id } = useParams<{
    id: string;
  }>();
  const [article, setArticle] = useState<Article | null>(null);
  const [related, setRelated] = useState<Article[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  useEffect(() => {
    const fetchArticle = async () => {
      setIsLoading(true);
      try {
        if (id) {
          const [data, rel] = await Promise.all([
          newsService.getArticleById(id),
          newsService.getRelated(id, 3)]
          );
          setArticle(data);
          setRelated(rel);
        }
      } catch (error) {
        console.error('Error fetching article', error);
      } finally {
        setIsLoading(false);
      }
    };
    fetchArticle();
    window.scrollTo(0, 0);
  }, [id]);
  if (isLoading) {
    return (
      <Layout>
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12 animate-pulse">
          <div className="h-8 bg-gray-200 dark:bg-primary-800 rounded w-1/4 mb-6"></div>
          <div className="h-16 bg-gray-200 dark:bg-primary-800 rounded w-full mb-4"></div>
          <div className="h-16 bg-gray-200 dark:bg-primary-800 rounded w-3/4 mb-8"></div>
          <div className="h-[400px] bg-gray-200 dark:bg-primary-800 rounded-xl mb-8"></div>
          <div className="space-y-4">
            <div className="h-4 bg-gray-200 dark:bg-primary-800 rounded w-full"></div>
            <div className="h-4 bg-gray-200 dark:bg-primary-800 rounded w-full"></div>
            <div className="h-4 bg-gray-200 dark:bg-primary-800 rounded w-5/6"></div>
          </div>
        </div>
      </Layout>);

  }
  if (!article) {
    return (
      <Layout>
        <div className="max-w-4xl mx-auto px-4 py-20 text-center">
          <h1 className="text-3xl font-serif font-bold text-primary-900 dark:text-white mb-4">
            Article not found
          </h1>
          <Link to="/" className="text-accent hover:underline">
            Return to homepage
          </Link>
        </div>
      </Layout>);

  }
  return (
    <Layout>
      <ReadingProgress />
      <article className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Article Header */}
        <header className="mb-10">
          <div className="flex items-center space-x-2 mb-6">
            <Link
              to={`/category/${article.category.toLowerCase()}`}
              className="text-accent font-bold uppercase tracking-wider text-sm hover:underline">
              
              {article.category}
            </Link>
            <span className="text-gray-300 dark:text-gray-600">•</span>
            <span className="text-gray-500 dark:text-gray-400 text-sm">
              {article.readTimeMinutes} min read
            </span>
          </div>

          <h1 className="text-4xl md:text-5xl lg:text-6xl font-serif font-bold text-primary-900 dark:text-white leading-tight mb-6">
            {article.title}
          </h1>

          <p className="text-xl md:text-2xl text-gray-600 dark:text-gray-300 font-serif italic mb-8 border-l-4 border-accent pl-6">
            {article.summary}
          </p>

          <div className="flex flex-col sm:flex-row sm:items-center justify-between py-6 border-y border-border-light dark:border-border-dark">
            <div className="flex items-center mb-4 sm:mb-0">
              <div className="w-12 h-12 rounded-full bg-gray-200 dark:bg-primary-800 flex items-center justify-center text-primary-600 dark:text-gray-300 font-bold text-xl mr-4">
                {article.author.name.charAt(0)}
              </div>
              <div>
                <div className="font-medium text-primary-900 dark:text-white">
                  {article.author.name}
                </div>
                <div className="text-sm text-gray-500 dark:text-gray-400">
                  {article.author.role} • {formatDate(article.publishedAt)}
                </div>
              </div>
            </div>

            <div className="flex items-center space-x-4">
              <button className="p-2 text-gray-500 hover:text-accent transition-colors rounded-full hover:bg-gray-100 dark:hover:bg-primary-800">
                <Bookmark className="w-5 h-5" />
              </button>
              <div className="flex items-center space-x-2 border-l border-border-light dark:border-border-dark pl-4">
                <button className="p-2 text-gray-500 hover:text-[#1DA1F2] transition-colors">
                  <Twitter className="w-5 h-5" />
                </button>
                <button className="p-2 text-gray-500 hover:text-[#4267B2] transition-colors">
                  <Facebook className="w-5 h-5" />
                </button>
                <button className="p-2 text-gray-500 hover:text-[#0077b5] transition-colors">
                  <Linkedin className="w-5 h-5" />
                </button>
                <button className="p-2 text-gray-500 hover:text-primary-900 dark:hover:text-white transition-colors">
                  <Share2 className="w-5 h-5" />
                </button>
              </div>
            </div>
          </div>
        </header>

        {/* Featured Image */}
        <figure className="mb-12">
          <img
            src={article.imageUrl}
            alt={article.title}
            className="w-full rounded-xl object-cover aspect-video" />
          
          <figcaption className="mt-3 text-sm text-gray-500 dark:text-gray-400 text-center">
            Image representation for {article.title}
          </figcaption>
        </figure>

        {/* Article Content */}
        <div className="prose prose-lg dark:prose-invert max-w-none font-sans text-gray-800 dark:text-gray-200 leading-relaxed">
          <p className="text-xl mb-6">{article.content}</p>
          <p className="mb-6">
            Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do
            eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim
            ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut
            aliquip ex ea commodo consequat. Duis aute irure dolor in
            reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla
            pariatur.
          </p>
          <h2 className="text-3xl font-serif font-bold text-primary-900 dark:text-white mt-10 mb-6">
            The Broader Implications
          </h2>
          <p className="mb-6">
            Excepteur sint occaecat cupidatat non proident, sunt in culpa qui
            officia deserunt mollit anim id est laborum. Sed ut perspiciatis
            unde omnis iste natus error sit voluptatem accusantium doloremque
            laudantium, totam rem aperiam, eaque ipsa quae ab illo inventore
            veritatis et quasi architecto beatae vitae dicta sunt explicabo.
          </p>
          <blockquote className="border-l-4 border-accent pl-6 py-2 my-8 text-2xl font-serif italic text-primary-900 dark:text-white bg-gray-50 dark:bg-primary-800/30 rounded-r-lg">
            "This development represents a fundamental shift in how we approach
            these challenges moving forward."
          </blockquote>
          <p className="mb-6">
            Nemo enim ipsam voluptatem quia voluptas sit aspernatur aut odit aut
            fugit, sed quia consequuntur magni dolores eos qui ratione
            voluptatem sequi nesciunt. Neque porro quisquam est, qui dolorem
            ipsum quia dolor sit amet, consectetur, adipisci velit, sed quia non
            numquam eius modi tempora incidunt ut labore et dolore magnam
            aliquam quaerat voluptatem.
          </p>
        </div>

        {/* Tags */}
        <div className="mt-12 pt-8 border-t border-border-light dark:border-border-dark flex flex-wrap gap-2">
          <span className="text-sm font-bold text-primary-900 dark:text-white mr-2 py-1">
            Tags:
          </span>
          {article.tags.map((tag) =>
          <span
            key={tag}
            className="bg-gray-100 dark:bg-primary-800 text-gray-700 dark:text-gray-300 px-3 py-1 rounded-full text-sm hover:bg-gray-200 dark:hover:bg-primary-700 cursor-pointer transition-colors">
            
              {tag}
            </span>
          )}
        </div>
      </article>

      {/* Related Articles */}
      {related.length > 0 &&
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-20">
          <div className="border-t border-border-light dark:border-border-dark pt-12">
            <div className="flex items-center gap-3 mb-10">
              <span className="w-1 h-8 bg-accent" />
              <h2 className="text-2xl md:text-3xl font-serif font-bold text-primary-900 dark:text-white">
                Related Stories
              </h2>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {related.map((a) =>
            <ArticleCard key={a.id} article={a} variant="standard" />
            )}
            </div>
          </div>
        </section>
      }
    </Layout>);

}