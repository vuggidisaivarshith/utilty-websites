import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { 
  Search, 
  ArrowRight, 
  Sparkles, 
  ShieldCheck, 
  Zap, 
  Globe, 
  Flame, 
  Star, 
  Heart,
  ChevronRight
} from 'lucide-react';
import { CATEGORIES, ALL_TOOLS, getPopularTools, getFeaturedTools } from '../registry/tools';
import { ToolCard } from '../components/common/ToolCard';
import { DynamicIcon } from '../components/common/DynamicIcon';
import { SEOHead } from '../components/common/SEOHead';
import { AdSlot } from '../components/common/AdSlot';
import { useFavorites } from '../context/FavoritesContext';

interface HomePageProps {
  onOpenSearch: () => void;
}

export const HomePage: React.FC<HomePageProps> = ({ onOpenSearch }) => {
  const [activeCategoryFilter, setActiveCategoryFilter] = useState<string>('all');
  const { favorites, recentTools } = useFavorites();

  const popularTools = getPopularTools().slice(0, 8);
  const featuredTools = getFeaturedTools().slice(0, 8);

  const favoriteToolsList = ALL_TOOLS.filter((t) => favorites.includes(t.id));
  const recentToolsList = ALL_TOOLS.filter((t) => recentTools.includes(t.id));

  const filteredExploreTools = ALL_TOOLS.filter((tool) => {
    if (activeCategoryFilter === 'all') return true;
    return tool.category === activeCategoryFilter;
  }).slice(0, 12);

  return (
    <>
      <SEOHead
        title="ALLTOOLS HUB – All Your Everyday Tools. In One Place."
        description="Free online calculators, student utilities, business invoice generators, social media image resizers, and text writing tools. Fast, simple and accessible worldwide."
        canonicalPath="/"
        jsonLd={{
          '@context': 'https://schema.org',
          '@type': 'WebSite',
          name: 'ALLTOOLS HUB',
          url: 'https://alltoolshub.com',
          description: 'Global all-in-one digital utility platform providing free, client-side tools.'
        }}
      />

      <div className="space-y-16 py-6 sm:py-12">
        {/* =========================================================================
            HERO SECTION
            ========================================================================= */}
        <section className="max-w-5xl mx-auto px-4 sm:px-6 text-center space-y-6">
          <div className="inline-flex items-center space-x-2 px-3 py-1.5 rounded-full bg-blue-50 dark:bg-blue-950/60 border border-blue-200/80 dark:border-blue-900 text-blue-700 dark:text-blue-300 text-xs font-semibold">
            <Sparkles className="w-3.5 h-3.5 text-blue-500" />
            <span>260+ Browser-Powered Utilities · 100% Free Forever</span>
          </div>

          <h1 className="text-4xl sm:text-6xl font-black text-slate-900 dark:text-white tracking-tight leading-tight">
            All Your Everyday Tools.{' '}
            <span className="bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600 bg-clip-text text-transparent">
              In One Place.
            </span>
          </h1>

          <p className="text-base sm:text-xl text-slate-600 dark:text-slate-400 max-w-3xl mx-auto leading-relaxed">
            Free calculators, student utilities, business tools, social media utilities and text tools. Fast, simple and accessible worldwide.
          </p>

          {/* Large Hero Search Box */}
          <div className="max-w-2xl mx-auto pt-4">
            <div
              onClick={onOpenSearch}
              className="w-full bg-white dark:bg-slate-900 border-2 border-slate-200 dark:border-slate-800 hover:border-blue-500 dark:hover:border-blue-500 rounded-3xl p-3 sm:p-4 shadow-xl shadow-blue-500/5 cursor-pointer flex items-center justify-between transition-all group"
            >
              <div className="flex items-center space-x-3 text-slate-400">
                <Search className="w-5 h-5 text-blue-600 dark:text-blue-400 group-hover:scale-110 transition-transform" />
                <span className="text-sm sm:text-base font-medium text-slate-400 dark:text-slate-500">
                  Search any calculator, tool or converter...
                </span>
              </div>
              <div className="flex items-center space-x-2">
                <kbd className="hidden sm:inline-flex items-center px-2 py-1 text-xs font-semibold bg-slate-100 dark:bg-slate-800 text-slate-500 dark:text-slate-400 rounded-lg border border-slate-200 dark:border-slate-700">
                  ⌘K
                </kbd>
                <button
                  type="button"
                  className="px-4 py-2 rounded-2xl bg-blue-600 text-white text-xs sm:text-sm font-bold shadow-md shadow-blue-500/20 group-hover:bg-blue-700 transition-colors"
                >
                  Search
                </button>
              </div>
            </div>

            {/* Quick search suggestion pills */}
            <div className="flex flex-wrap items-center justify-center gap-1.5 mt-3 text-xs text-slate-400">
              <span className="font-semibold text-slate-500">Quick:</span>
              {[
                { name: 'EMI Calculator', path: '/calculators/emi-calculator' },
                { name: 'GST Invoice', path: '/business/gst-invoice-generator' },
                { name: 'CGPA', path: '/students/cgpa-calculator' },
                { name: 'Image Resizer', path: '/social-media/social-media-resizer' },
                { name: 'Word Counter', path: '/text-tools/word-counter' }
              ].map((p) => (
                <Link
                  key={p.path}
                  to={p.path}
                  className="px-2.5 py-1 rounded-lg bg-slate-100 dark:bg-slate-800/80 hover:bg-slate-200 text-slate-600 dark:text-slate-300 font-medium transition-colors"
                >
                  {p.name}
                </Link>
              ))}
            </div>
          </div>

          {/* Privacy & Speed Highlights */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 max-w-4xl mx-auto pt-8 text-left">
            <div className="p-4 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200/60 dark:border-slate-800 shadow-xs flex items-center space-x-3">
              <div className="p-2 rounded-xl bg-blue-50 dark:bg-blue-950/60 text-blue-600">
                <Zap className="w-5 h-5" />
              </div>
              <div>
                <h4 className="text-xs font-bold text-slate-900 dark:text-white">Instant Speed</h4>
                <p className="text-[11px] text-slate-400">Browser-side execution</p>
              </div>
            </div>

            <div className="p-4 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200/60 dark:border-slate-800 shadow-xs flex items-center space-x-3">
              <div className="p-2 rounded-xl bg-emerald-50 dark:bg-emerald-950/60 text-emerald-600">
                <ShieldCheck className="w-5 h-5" />
              </div>
              <div>
                <h4 className="text-xs font-bold text-slate-900 dark:text-white">100% Private</h4>
                <p className="text-[11px] text-slate-400">No server uploads</p>
              </div>
            </div>

            <div className="p-4 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200/60 dark:border-slate-800 shadow-xs flex items-center space-x-3">
              <div className="p-2 rounded-xl bg-purple-50 dark:bg-purple-950/60 text-purple-600">
                <Globe className="w-5 h-5" />
              </div>
              <div>
                <h4 className="text-xs font-bold text-slate-900 dark:text-white">Global Access</h4>
                <p className="text-[11px] text-slate-400">Worldwide, no signups</p>
              </div>
            </div>

            <div className="p-4 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200/60 dark:border-slate-800 shadow-xs flex items-center space-x-3">
              <div className="p-2 rounded-xl bg-amber-50 dark:bg-amber-950/60 text-amber-600">
                <Sparkles className="w-5 h-5" />
              </div>
              <div>
                <h4 className="text-xs font-bold text-slate-900 dark:text-white">Zero Accounts</h4>
                <p className="text-[11px] text-slate-400">Always free to use</p>
              </div>
            </div>
          </div>
        </section>

        {/* AdSlot */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <AdSlot />
        </div>

        {/* =========================================================================
            FIVE MAIN CATEGORY CARDS
            ========================================================================= */}
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
            <div>
              <h2 className="text-2xl font-extrabold text-slate-900 dark:text-white tracking-tight">
                Explore Core Departments
              </h2>
              <p className="text-xs sm:text-sm text-slate-500">
                Specialized suites designed for productivity, business, and daily tasks
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
            {CATEGORIES.map((cat) => (
              <Link
                key={cat.id}
                to={cat.path}
                className="group relative bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 rounded-3xl p-6 shadow-subtle hover:shadow-card-hover transition-all duration-200 hover:-translate-y-1 flex flex-col justify-between"
              >
                <div>
                  <div className="w-12 h-12 rounded-2xl bg-blue-50 dark:bg-blue-950/60 text-blue-600 dark:text-blue-400 flex items-center justify-center mb-4 group-hover:scale-105 transition-transform">
                    <DynamicIcon name={cat.iconName} className="w-6 h-6" />
                  </div>
                  <h3 className="text-base font-bold text-slate-900 dark:text-white group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">
                    {cat.name}
                  </h3>
                  <p className="mt-1.5 text-xs text-slate-500 dark:text-slate-400 leading-relaxed line-clamp-2">
                    {cat.description}
                  </p>
                </div>

                <div className="mt-6 pt-3 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between text-xs font-semibold text-blue-600 dark:text-blue-400">
                  <span>Browse Category</span>
                  <ChevronRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </div>
              </Link>
            ))}
          </div>
        </section>

        {/* =========================================================================
            FAVORITES & RECENTLY ACCESSED (if any)
            ========================================================================= */}
        {favoriteToolsList.length > 0 && (
          <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-2">
                <Heart className="w-5 h-5 text-rose-500 fill-rose-500" />
                <h2 className="text-xl font-extrabold text-slate-900 dark:text-white">
                  Your Favorite Tools
                </h2>
              </div>
              <span className="text-xs text-slate-400">Saved in local browser</span>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {favoriteToolsList.slice(0, 4).map((tool) => (
                <ToolCard key={tool.id} tool={tool} />
              ))}
            </div>
          </section>
        )}

        {/* =========================================================================
            POPULAR TOOLS
            ========================================================================= */}
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-2">
              <Flame className="w-5 h-5 text-amber-500" />
              <h2 className="text-2xl font-extrabold text-slate-900 dark:text-white tracking-tight">
                Most Popular Utilities
              </h2>
            </div>
            <button
              onClick={onOpenSearch}
              className="text-xs font-semibold text-blue-600 dark:text-blue-400 hover:underline flex items-center space-x-1"
            >
              <span>View All 260+ Tools</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {popularTools.map((tool) => (
              <ToolCard key={tool.id} tool={tool} />
            ))}
          </div>
        </section>

        {/* Mid Page AdSlot */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <AdSlot />
        </div>

        {/* =========================================================================
            FEATURED & RECENTLY ADDED TOOLS
            ========================================================================= */}
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="flex items-center space-x-2">
              <Star className="w-5 h-5 text-blue-500" />
              <h2 className="text-2xl font-extrabold text-slate-900 dark:text-white tracking-tight">
                Featured Tools by Category
              </h2>
            </div>

            {/* Category Filter Pills */}
            <div className="flex flex-wrap gap-1.5 bg-slate-100 dark:bg-slate-800 p-1 rounded-2xl text-xs font-semibold">
              <button
                type="button"
                onClick={() => setActiveCategoryFilter('all')}
                className={`px-3 py-1.5 rounded-xl transition-colors ${
                  activeCategoryFilter === 'all'
                    ? 'bg-white dark:bg-slate-700 text-blue-600 shadow-xs'
                    : 'text-slate-600 dark:text-slate-400 hover:text-slate-900'
                }`}
              >
                All
              </button>
              {CATEGORIES.map((c) => (
                <button
                  key={c.id}
                  type="button"
                  onClick={() => setActiveCategoryFilter(c.id)}
                  className={`px-3 py-1.5 rounded-xl transition-colors ${
                    activeCategoryFilter === c.id
                      ? 'bg-white dark:bg-slate-700 text-blue-600 shadow-xs'
                      : 'text-slate-600 dark:text-slate-400 hover:text-slate-900'
                  }`}
                >
                  {c.name.split(' ')[0]}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {filteredExploreTools.map((tool) => (
              <ToolCard key={tool.id} tool={tool} />
            ))}
          </div>
        </section>
      </div>
    </>
  );
};
