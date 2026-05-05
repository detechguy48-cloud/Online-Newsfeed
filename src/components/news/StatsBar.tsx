import React from 'react';
import { Globe, Users, Newspaper, Clock } from 'lucide-react';
const STATS = [
{
  icon: Newspaper,
  label: 'Articles published',
  value: '12,840',
  suffix: '/yr'
},
{
  icon: Users,
  label: 'Daily readers',
  value: '4.2M',
  suffix: '+'
},
{
  icon: Globe,
  label: 'Countries reached',
  value: '180',
  suffix: ''
},
{
  icon: Clock,
  label: 'Updated',
  value: '24/7',
  suffix: ''
}];

export function StatsBar() {
  return (
    <section className="border-y border-border-light dark:border-border-dark py-8 my-12">
      <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
        {STATS.map((stat) => {
          const Icon = stat.icon;
          return (
            <div key={stat.label} className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-full bg-gray-50 dark:bg-primary-800 flex items-center justify-center shrink-0">
                <Icon className="w-5 h-5 text-accent" />
              </div>
              <div>
                <p className="font-serif text-2xl md:text-3xl font-bold text-primary-900 dark:text-white">
                  {stat.value}
                  <span className="text-accent">{stat.suffix}</span>
                </p>
                <p className="text-xs text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                  {stat.label}
                </p>
              </div>
            </div>);

        })}
      </div>
    </section>);

}