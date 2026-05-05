import React, { useState } from 'react';
import { Mail, Check } from 'lucide-react';
export function NewsletterCTA() {
  const [email, setEmail] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) return;
    setSubmitted(true);
  };
  return (
    <section className="bg-primary-900 dark:bg-primary-800/60 dark:border dark:border-border-dark text-white rounded-2xl px-6 py-12 md:p-14 my-16 relative overflow-hidden">
      {/* Decorative accent */}
      <div className="absolute top-0 right-0 w-64 h-64 bg-accent/10 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2" />

      <div className="relative max-w-3xl mx-auto text-center">
        <div className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-accent/20 mb-6">
          <Mail className="w-5 h-5 text-accent" />
        </div>
        <h2 className="text-3xl md:text-4xl font-serif font-bold mb-4 leading-tight">
          The Daily Pulse, in your inbox
        </h2>
        <p className="text-gray-300 text-base md:text-lg mb-8 max-w-xl mx-auto">
          Hand-picked stories, deep analysis, and the news that matters —
          delivered every morning at 7am.
        </p>

        {submitted ?
        <div className="inline-flex items-center gap-2 bg-emerald-500/20 text-emerald-300 px-6 py-3 rounded-full">
            <Check className="w-4 h-4" />
            <span className="text-sm font-medium">
              You're subscribed. Welcome aboard.
            </span>
          </div> :

        <form
          onSubmit={handleSubmit}
          className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto">
          
            <input
            type="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="your@email.com"
            className="flex-1 px-5 py-3.5 rounded-full bg-white/10 border border-white/20 text-white placeholder-gray-400 focus:bg-white/15 focus:border-accent focus:ring-2 focus:ring-accent/30 outline-none transition-all"
            aria-label="Email address" />
          
            <button
            type="submit"
            className="px-7 py-3.5 rounded-full bg-accent hover:bg-accent-hover text-white font-medium transition-colors whitespace-nowrap">
            
              Subscribe
            </button>
          </form>
        }
        <p className="text-xs text-gray-400 mt-4">
          No spam. Unsubscribe anytime.
        </p>
      </div>
    </section>);

}