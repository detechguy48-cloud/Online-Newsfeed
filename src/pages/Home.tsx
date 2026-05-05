import React, { useEffect, useState } from 'react';
import { Article } from '../types/news';
import { newsService } from '../services/newsService';
import { ArticleCard } from '../components/ui/ArticleCard';
import { Layout } from '../components/layout/Layout';
import { HeroCarousel } from '../components/news/HeroCarousel';
import { CategoryRail } from '../components/news/CategoryRail';
import { TrendingList } from '../components/news/TrendingList';
import { NewsletterCTA } from '../components/news/NewsletterCTA';
import { OpinionSection } from '../components/news/OpinionSection';
import { StatsBar } from '../components/news/StatsBar';
export function Home() {
  const [heroSlides, setHeroSlides] = useState<Article[]>([]);
  const [latestNews, setLatestNews] = useState<Article[]>([]);
  const [trending, setTrending] = useState<Article[]>([]);
  const [techNews, setTechNews] = useState<Article[]>([]);
  const [businessNews, setBusinessNews] = useState<Article[]>([]);
  const [worldNews, setWorldNews] = useState<Article[]>([]);
  const [healthNews, setHealthNews] = useState<Article[]>([]);
  const [opinion, setOpinion] = useState<Article[]>([]);
  const [visibleLatest, setVisibleLatest] = useState(6);
  const [isLoading, setIsLoading] = useState(true);
  useEffect(() => {
    const fetchHomeData = async () => {
      setIsLoading(true);
      try {
        const [headlines, latest, trend, tech, biz, world, health] =
        await Promise.all([
        newsService.getTopHeadlines(),
        newsService.getLatestNews(20),
        newsService.getTrending(5),
        newsService.getByCategory('Technology'),
        newsService.getByCategory('Business'),
        newsService.getByCategory('World'),
        newsService.getByCategory('Health')]
        );
        setHeroSlides(headlines.slice(0, 5));
        setLatestNews(latest);
        setTrending(trend);
        setTechNews(tech);
        setBusinessNews(biz);
        setWorldNews(world);
        setHealthNews(health);
        setOpinion(latest.slice(2, 5));
      } catch (error) {
        console.error('Error fetching home data', error);
      } finally {
        setIsLoading(false);
      }
    };
    fetchHomeData();
  }, []);
  if (isLoading) {
    return (
      <Layout>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 animate-pulse">
          <div className="w-full h-[70vh] bg-gray-200 dark:bg-primary-800 rounded-2xl mb-12"></div>
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            <div className="lg:col-span-2 space-y-8">
              <div className="h-64 bg-gray-200 dark:bg-primary-800 rounded-xl"></div>
              <div className="h-64 bg-gray-200 dark:bg-primary-800 rounded-xl"></div>
            </div>
            <div className="space-y-4">
              <div className="h-96 bg-gray-200 dark:bg-primary-800 rounded-xl"></div>
            </div>
          </div>
        </div>
      </Layout>);

  }
  return (
    <Layout>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* HERO IMAGE SLIDER */}
        <section className="mb-12 animate-fade-in">
          <HeroCarousel slides={heroSlides} />
        </section>

        {/* TOP STORIES + SIDEBAR */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 mb-8">
          {/* Main Column */}
          <div className="lg:col-span-8">
            <div className="flex items-center justify-between mb-8 border-b border-border-light dark:border-border-dark pb-4">
              <h2 className="text-2xl md:text-3xl font-serif font-bold text-primary-900 dark:text-white flex items-center gap-3">
                <span className="w-1 h-7 bg-accent" />
                Top Stories
              </h2>
            </div>

            <div className="space-y-10">
              {latestNews.slice(0, 3).map((article) =>
              <ArticleCard
                key={article.id}
                article={article}
                variant="featured" />

              )}
            </div>
          </div>

          {/* Sidebar with Trending */}
          <aside className="lg:col-span-4">
            <div className="sticky top-44 space-y-6">
              <TrendingList articles={trending} />
              <div className="bg-gray-50 dark:bg-primary-800/30 h-64 flex items-center justify-center text-gray-400 dark:text-gray-500 text-xs uppercase tracking-widest border border-dashed border-border-light dark:border-border-dark rounded-xl">
                Sponsored
              </div>
            </div>
          </aside>
        </div>

        {/* STATS BAR */}
        <StatsBar />

        {/* TECH RAIL */}
        <CategoryRail
          title="Technology"
          articles={techNews}
          viewAllHref="/category/technology"
          accentColor="bg-accent" />
        

        {/* BUSINESS RAIL */}
        <CategoryRail
          title="Business"
          articles={businessNews}
          viewAllHref="/category/business"
          accentColor="bg-emerald-500" />
        

        {/* OPINION */}
        <OpinionSection articles={opinion} />

        {/* WORLD RAIL */}
        <CategoryRail
          title="World"
          articles={worldNews}
          viewAllHref="/category/world"
          accentColor="bg-blue-500" />
        

        {/* MORE NEWS FEED — Load more */}
        <section className="py-12">
          <div className="flex items-end justify-between mb-8 border-b border-border-light dark:border-border-dark pb-4">
            <div className="flex items-center gap-3">
              <span className="w-1 h-8 bg-primary-900 dark:bg-white" />
              <h2 className="text-2xl md:text-3xl font-serif font-bold text-primary-900 dark:text-white">
                More News
              </h2>
            </div>
            <p className="text-sm text-gray-500 dark:text-gray-400">
              {visibleLatest} of {latestNews.length}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-12">
            {latestNews.slice(0, visibleLatest).map((article) =>
            <ArticleCard
              key={article.id}
              article={article}
              variant="standard" />

            )}
          </div>

          {visibleLatest < latestNews.length &&
          <div className="flex justify-center mt-12">
              <button
              onClick={() =>
              setVisibleLatest((prev) =>
              Math.min(prev + 6, latestNews.length)
              )
              }
              className="px-8 py-3 rounded-full border-2 border-primary-900 dark:border-white text-primary-900 dark:text-white font-medium hover:bg-primary-900 hover:text-white dark:hover:bg-white dark:hover:text-primary-900 transition-all">
              
                Load More Stories
              </button>
            </div>
          }
        </section>

        {/* NEWSLETTER */}
        <NewsletterCTA />

        {/* HEALTH RAIL */}
        <CategoryRail
          title="Health & Science"
          articles={healthNews}
          viewAllHref="/category/health"
          accentColor="bg-purple-500" />
        
      </div>
    </Layout>);

}