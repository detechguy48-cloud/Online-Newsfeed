import React from 'react';
import { Layout } from '../components/layout/Layout';
import { NewsletterCTA } from '../components/news/NewsletterCTA';
import { Globe, Award, Users, Shield } from 'lucide-react';
const VALUES = [
{
  icon: Shield,
  title: 'Editorial Independence',
  body: 'No advertiser, investor, or political affiliation influences our reporting. Period.'
},
{
  icon: Globe,
  title: 'Global Perspective',
  body: 'Bureaus on six continents bring local context to stories that matter worldwide.'
},
{
  icon: Award,
  title: 'Award-Winning Journalism',
  body: '14 Pulitzer-tier honors and counting. We measure ourselves by our craft.'
},
{
  icon: Users,
  title: 'Reader-First',
  body: 'Subscriptions fund our work — not surveillance ads. You are the customer, never the product.'
}];

const TEAM = [
{
  name: 'Sarah Jenkins',
  role: 'Editor in Chief',
  img: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80&w=400'
},
{
  name: 'David Chen',
  role: 'Tech Correspondent',
  img: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&q=80&w=400'
},
{
  name: 'Elena Rodriguez',
  role: 'Global Affairs',
  img: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?auto=format&fit=crop&q=80&w=400'
},
{
  name: 'Marcus Thompson',
  role: 'Politics Editor',
  img: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&q=80&w=400'
}];

export function About() {
  return (
    <Layout>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        {/* Hero */}
        <section className="text-center max-w-3xl mx-auto mb-20">
          <p className="text-accent text-xs font-bold uppercase tracking-[0.3em] mb-6">
            About PulseToday
          </p>
          <h1 className="text-4xl md:text-6xl lg:text-7xl font-serif font-bold text-primary-900 dark:text-white leading-[1.05] mb-8">
            Journalism, refined.
          </h1>
          <p className="text-lg md:text-xl text-gray-600 dark:text-gray-300 leading-relaxed">
            We've spent fifteen years building a newsroom for readers who refuse
            to settle for noise. Independent. Rigorous. Built for the long view.
          </p>
        </section>

        {/* Mission Image */}
        <section className="relative h-[50vh] min-h-[400px] rounded-2xl overflow-hidden mb-20">
          <img
            src="https://images.unsplash.com/photo-1504711434969-e33886168f5c?auto=format&fit=crop&q=80&w=1600"
            alt="Newsroom"
            className="absolute inset-0 w-full h-full object-cover" />
          
          <div className="absolute inset-0 bg-gradient-to-r from-primary-900/90 to-primary-900/30" />
          <div className="absolute inset-0 flex items-center p-8 md:p-16">
            <blockquote className="max-w-2xl">
              <p className="text-2xl md:text-4xl font-serif italic text-white leading-tight">
                "The truth doesn't care about your news cycle. We try not to
                either."
              </p>
              <footer className="mt-6 text-gray-300">
                — Sarah Jenkins, Editor in Chief
              </footer>
            </blockquote>
          </div>
        </section>

        {/* Values */}
        <section className="mb-20">
          <h2 className="text-3xl md:text-4xl font-serif font-bold text-primary-900 dark:text-white mb-12 text-center">
            What we stand for
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {VALUES.map((v) => {
              const Icon = v.icon;
              return (
                <div
                  key={v.title}
                  className="p-8 border border-border-light dark:border-border-dark rounded-xl hover:border-accent transition-colors">
                  
                  <Icon className="w-8 h-8 text-accent mb-6" />
                  <h3 className="text-xl font-serif font-bold text-primary-900 dark:text-white mb-3">
                    {v.title}
                  </h3>
                  <p className="text-gray-600 dark:text-gray-400 leading-relaxed">
                    {v.body}
                  </p>
                </div>);

            })}
          </div>
        </section>

        {/* Team */}
        <section className="mb-12">
          <h2 className="text-3xl md:text-4xl font-serif font-bold text-primary-900 dark:text-white mb-12 text-center">
            The desk
          </h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {TEAM.map((member) =>
            <div key={member.name} className="text-center group">
                <div className="aspect-square rounded-full overflow-hidden mb-4 border-2 border-transparent group-hover:border-accent transition-colors">
                  <img
                  src={member.img}
                  alt={member.name}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105" />
                
                </div>
                <p className="font-serif text-lg font-bold text-primary-900 dark:text-white">
                  {member.name}
                </p>
                <p className="text-sm text-gray-500 dark:text-gray-400">
                  {member.role}
                </p>
              </div>
            )}
          </div>
        </section>

        <NewsletterCTA />
      </div>
    </Layout>);

}