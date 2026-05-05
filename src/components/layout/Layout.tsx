import React from 'react';
import { Header } from './Header';
import { Footer } from './Footer';
import { BreakingTicker } from '../news/BreakingTicker';
import { BackToTop } from '../ui/BackToTop';
interface LayoutProps {
  children: React.ReactNode;
}
export function Layout({ children }: LayoutProps) {
  return (
    <div className="min-h-screen flex flex-col bg-surface-light dark:bg-primary">
      <BreakingTicker />
      <Header />
      <main className="flex-grow">{children}</main>
      <Footer />
      <BackToTop />
    </div>);

}