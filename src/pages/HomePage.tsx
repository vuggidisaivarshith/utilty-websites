import React, { useState, useMemo } from 'react';
import { Link } from 'react-router-dom';
import { Search, ArrowRight, Clock, BookOpen, Trash2 } from 'lucide-react';
import { CATEGORIES, PUBLISHED_TOOLS, getPopularTools } from '../registry/tools';
import { GUIDES } from '../data/guides';
import { ToolCard } from '../components/common/ToolCard';
import { DynamicIcon } from '../components/common/DynamicIcon';
import { SEOHead } from '../components/common/SEOHead';
import { useFavorites } from '../context/FavoritesContext';

interface HomePageProps {
  onOpenSearch: () => void;
}

export const HomePage: React.FC<HomePageProps> = ({ onOpenSearch }) => {
  const { recentTools, clearRecents } = useFavorites();
  const [dirQuery, setDirQuery] = useState('');
  const [dirCategory, setDirCategory] = useState<string>('all');
  const [showAllDirectory, setShowAllDirectory] = useState(false);

  const popularTools = getPopularTools().slice(0, 8);
  const recentToolsList = PUBLISHED_TOOLS.filter((t) => recentTools.includes(t.id));

  const directoryTools = useMemo(() => {
    const q = dirQuery.trim().toLowerCase();
    return PUBLISHED_TOOLS.filter((tool) => {
      if (dirCategory !== 'all' && tool.category !== dirCategory) return false;
      if (!q) return true;
      return (
        tool.name.toLowerCase().includes(q) ||
        tool.description.toLowerCase().includes(q) ||
        tool.subcategory.toLowerCase().includes(q) ||
        tool.keywords.some((k) => k.toLowerCase().includes(q))
      );
    }).sort((a, b) => a.name.localeCompare(b.name));
  }, [dirQuery, dirCategory]);

  const visibleDirectoryTools =
    showAllDirectory || dirQuery.trim() || dirCategory !== 'all'
      ? directoryTools
      : directoryTools.slice(0, 12);

  return (
    <>
      <SEOHead
        title="ALLTOOLS HUB – Everything You Need. One Simple Platform."
        description="Free browser-based calculators, student utilities, business invoice generators, social media image resizers, and text & developer tools."
        canonicalPath="/"
        jsonLd={{
          '@context': 'https://schema.org',
          '@type': 'WebSite',
          name: 'ALLTOOLS HUB',
          url: 'https://alltoolshub.com'
        }}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-10 space-y-12">
        {/* SECTION 1: HEADLINE + GLOBAL SEARCH */}
        <section className="max-w-3xl mx-auto text-center space-y-4">
          <h1 className="text-3xl sm:text-4xl font-bold text-[#172B3A] dark:text-[#F2F4F7] tracking-tight font-serif leading-tight">
            Everything You Need. One Simple Platform.
          </h1>
          <p className="text-sm sm:text-base text-[#52616B] dark:text-[#94A3B8]">
            {PUBLISHED_TOOLS.length} free, privacy-first browser utilities across 5 departments. No sign-ups, no tracking.
          </p>

          <div className="pt-2">
            <button
              type="button"
              onClick={onOpenSearch}
              className="w-full flex items-center justify-between px-4 py-3 bg-white dark:bg-[#1A242D] border border-[#E9E7DF] dark:border-[#273541] hover:border-[#347568] rounded-xl shadow-subtle transition-colors text-left min-h-[52px]"
            >
              <div className="flex items-center space-x-3">
                <Search className="w-4 h-4 text-[#347568]" />
                <span className="text-sm text-[#52616B] dark:text-[#94A3B8]">
                  Search by task or tool name (e.g. &ldquo;home loan payment&rdquo;, &ldquo;compress image&rdquo;, &ldquo;CGPA&rdquo;)...
                </span>
              </div>
              <div className="flex items-center space-x-2 shrink-0 ml-2">
                <kbd className="hidden sm:inline-block px-2 py-0.5 text-[11px] bg-[#F7F6F2] dark:bg-[#121A21] border border-[#E9E7DF] dark:border-[#273541] rounded font-mono text-[#52616B]">
                  ⌘K
                </kbd>
                <span className="px-3 py-1.5 rounded-lg bg-[#347568] text-white text-xs font-semibold">
                  Search
                </span>
              </div>
            </button>

            <div className="flex flex-wrap items-center justify-center gap-2 mt-3 text-xs">
              <span className="text-[#52616B] dark:text-[#94A3B8]">Quick access:</span>
              {[
                { label: 'EMI Calculator', path: '/calculators/emi-calculator' },
                { label: 'CGPA Calculator', path: '/students/cgpa-calculator' },
                { label: 'GST Invoice', path: '/business/gst-invoice-generator' },
                { label: 'Image Compressor', path: '/social-media/image-compressor' },
                { label: 'Word Counter', path: '/text-tools/word-counter' }
              ].map((item) => (
                <Link
                  key={item.path}
                  to={item.path}
                  className="px-2.5 py-1 rounded-md bg-white dark:bg-[#1A242D] border border-[#E9E7DF] dark:border-[#273541] text-[#172B3A] dark:text-[#F2F4F7] hover:border-[#347568] hover:text-[#347568] font-medium transition-colors"
                >
                  {item.label}
                </Link>
              ))}
            </div>
          </div>
        </section>

        {/* SECTION 2: POPULAR TOOLS (8 Compact Cards) */}
        <section className="space-y-4">
          <div className="flex items-center justify-between border-b border-[#E9E7DF] dark:border-[#273541] pb-2">
            <h2 className="text-lg sm:text-xl font-bold text-[#172B3A] dark:text-[#F2F4F7] font-serif">
              Popular Tools
            </h2>
            <Link to="/tools" className="text-xs font-semibold text-[#347568] hover:underline flex items-center">
              <span>All {PUBLISHED_TOOLS.length} tools</span>
              <ArrowRight className="w-3.5 h-3.5 ml-1" />
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {popularTools.map((tool) => (
              <ToolCard key={tool.id} tool={tool} />
            ))}
          </div>
        </section>

        {/* SECTION 3: EXPLORE CATEGORIES (5 Category Cards + 17 Subcategory Links) */}
        <section className="space-y-4">
          <div className="border-b border-[#E9E7DF] dark:border-[#273541] pb-2">
            <h2 className="text-lg sm:text-xl font-bold text-[#172B3A] dark:text-[#F2F4F7] font-serif">
              Explore 5 Departments
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {CATEGORIES.map((cat) => {
              const catToolCount = PUBLISHED_TOOLS.filter((t) => t.category === cat.id).length;
              const activeSubs = cat.subcategories.filter((sub) =>
                PUBLISHED_TOOLS.some((t) => t.category === cat.id && t.subcategory === sub)
              );

              return (
                <div
                  key={cat.id}
                  className="bg-white dark:bg-[#1A242D] border border-[#E9E7DF] dark:border-[#273541] rounded-xl p-5 shadow-subtle flex flex-col justify-between space-y-4"
                >
                  <div>
                    <div className="flex items-center justify-between mb-2">
                      <Link to={cat.path} className="flex items-center space-x-2.5 group">
                        <div className="w-9 h-9 rounded-lg bg-[#EBF2F0] dark:bg-[#182E29] text-[#347568] dark:text-[#479585] flex items-center justify-center shrink-0">
                          <DynamicIcon name={cat.iconName} className="w-4 h-4" />
                        </div>
                        <h3 className="text-base font-bold text-[#172B3A] dark:text-[#F2F4F7] group-hover:text-[#347568] transition-colors">
                          {cat.name}
                        </h3>
                      </Link>
                      <span className="text-xs font-semibold text-[#52616B] dark:text-[#94A3B8] tabular-nums">
                        {catToolCount} tools
                      </span>
                    </div>

                    <p className="text-xs text-[#52616B] dark:text-[#94A3B8] leading-relaxed">
                      {cat.description}
                    </p>

                    <div className="flex flex-wrap gap-1.5 mt-3">
                      {activeSubs.map((sub) => (
                        <Link
                          key={sub}
                          to={`${cat.path}?sub=${encodeURIComponent(sub)}`}
                          className="px-2 py-1 rounded bg-[#F7F6F2] dark:bg-[#121A21] border border-[#E9E7DF] dark:border-[#273541] hover:border-[#347568] text-[11px] font-medium text-[#172B3A] dark:text-[#F2F4F7] transition-colors"
                        >
                          {sub}
                        </Link>
                      ))}
                    </div>
                  </div>

                  <Link
                    to={cat.path}
                    className="text-xs font-semibold text-[#347568] dark:text-[#479585] hover:underline inline-flex items-center pt-1"
                  >
                    <span>Browse {cat.name}</span>
                    <ArrowRight className="w-3.5 h-3.5 ml-1" />
                  </Link>
                </div>
              );
            })}
          </div>
        </section>

        {/* SECTION 4: BROWSE ALL TOOLS (Compact Searchable Directory) */}
        <section className="space-y-4">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-[#E9E7DF] dark:border-[#273541] pb-3">
            <h2 className="text-lg sm:text-xl font-bold text-[#172B3A] dark:text-[#F2F4F7] font-serif">
              Browse All Tools
            </h2>
            <div className="flex flex-wrap items-center gap-2">
              <div className="relative">
                <Search className="w-3.5 h-3.5 text-[#52616B] absolute left-3 top-1/2 -translate-y-1/2" />
                <input
                  type="search"
                  value={dirQuery}
                  onChange={(e) => setDirQuery(e.target.value)}
                  placeholder="Filter tools..."
                  aria-label="Filter all tools"
                  className="pl-8 pr-3 py-1.5 bg-white dark:bg-[#1A242D] border border-[#E9E7DF] dark:border-[#273541] rounded-lg text-xs text-[#172B3A] dark:text-[#F2F4F7] focus:outline-none focus:border-[#347568] min-h-[36px]"
                />
              </div>
              <select
                value={dirCategory}
                onChange={(e) => setDirCategory(e.target.value)}
                aria-label="Filter directory by department"
                className="px-3 py-1.5 bg-white dark:bg-[#1A242D] border border-[#E9E7DF] dark:border-[#273541] rounded-lg text-xs font-semibold text-[#172B3A] dark:text-[#F2F4F7] focus:outline-none focus:border-[#347568] min-h-[36px]"
              >
                <option value="all">All Departments ({PUBLISHED_TOOLS.length})</option>
                {CATEGORIES.map((c) => (
                  <option key={c.id} value={c.id}>
                    {c.name}
                  </option>
                ))}
              </select>
            </div>
          </div>

          {visibleDirectoryTools.length > 0 ? (
            <>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
                {visibleDirectoryTools.map((tool) => (
                  <Link
                    key={tool.id}
                    to={tool.path}
                    className="flex items-center space-x-3 p-3 rounded-lg bg-white dark:bg-[#1A242D] border border-[#E9E7DF] dark:border-[#273541] hover:border-[#347568] transition-colors group min-h-[48px]"
                  >
                    <div className="w-7 h-7 rounded bg-[#EBF2F0] dark:bg-[#182E29] text-[#347568] flex items-center justify-center shrink-0">
                      <DynamicIcon name={tool.iconName} className="w-3.5 h-3.5" />
                    </div>
                    <div className="min-w-0 flex-grow">
                      <div className="text-xs font-semibold text-[#172B3A] dark:text-[#F2F4F7] group-hover:text-[#347568] truncate">
                        {tool.name}
                      </div>
                      <div className="text-[11px] text-[#52616B] dark:text-[#94A3B8] truncate">
                        {tool.subcategory}
                      </div>
                    </div>
                  </Link>
                ))}
              </div>

              {!dirQuery.trim() && dirCategory === 'all' && directoryTools.length > 12 && (
                <div className="text-center pt-2">
                  <button
                    type="button"
                    onClick={() => setShowAllDirectory(!showAllDirectory)}
                    className="px-4 py-2 rounded-lg bg-white dark:bg-[#1A242D] border border-[#E9E7DF] dark:border-[#273541] hover:border-[#347568] text-xs font-semibold text-[#172B3A] dark:text-[#F2F4F7] transition-colors min-h-[40px]"
                  >
                    {showAllDirectory
                      ? 'Show Fewer Tools'
                      : `Show All ${directoryTools.length} Published Tools`}
                  </button>
                </div>
              )}
            </>
          ) : (
            <div className="p-6 text-center bg-white dark:bg-[#1A242D] border border-[#E9E7DF] dark:border-[#273541] rounded-xl text-xs text-[#52616B]">
              No matching tools found for &ldquo;{dirQuery}&rdquo;.
            </div>
          )}
        </section>

        {/* SECTION 5: RECENTLY USED + HELPFUL GUIDES */}
        <section className="grid grid-cols-1 lg:grid-cols-12 gap-6 pt-2">
          {/* Recently Used (when available) */}
          {recentToolsList.length > 0 && (
            <div className="lg:col-span-5 bg-white dark:bg-[#1A242D] border border-[#E9E7DF] dark:border-[#273541] rounded-xl p-5 shadow-subtle space-y-3">
              <div className="flex items-center justify-between border-b border-[#E9E7DF] dark:border-[#273541] pb-2">
                <h2 className="text-base font-bold text-[#172B3A] dark:text-[#F2F4F7] flex items-center">
                  <Clock className="w-4 h-4 mr-2 text-[#347568]" />
                  Recently Used
                </h2>
                <button
                  type="button"
                  onClick={clearRecents}
                  className="text-xs text-[#52616B] hover:text-[#A53D3D] flex items-center space-x-1"
                >
                  <Trash2 className="w-3 h-3" />
                  <span>Clear</span>
                </button>
              </div>
              <div className="space-y-1.5">
                {recentToolsList.slice(0, 5).map((tool) => (
                  <Link
                    key={tool.id}
                    to={tool.path}
                    className="flex items-center justify-between px-3 py-2 rounded-lg bg-[#F7F6F2] dark:bg-[#121A21] hover:border-[#347568] border border-transparent text-xs font-semibold text-[#172B3A] dark:text-[#F2F4F7] transition-colors"
                  >
                    <span>{tool.name}</span>
                    <span className="text-[#347568]">→</span>
                  </Link>
                ))}
              </div>
            </div>
          )}

          {/* Helpful Guides */}
          <div className={`${recentToolsList.length > 0 ? 'lg:col-span-7' : 'lg:col-span-12'} bg-white dark:bg-[#1A242D] border border-[#E9E7DF] dark:border-[#273541] rounded-xl p-5 shadow-subtle space-y-3`}>
            <div className="flex items-center justify-between border-b border-[#E9E7DF] dark:border-[#273541] pb-2">
              <h2 className="text-base font-bold text-[#172B3A] dark:text-[#F2F4F7] flex items-center">
                <BookOpen className="w-4 h-4 mr-2 text-[#347568]" />
                Helpful Guides & Formulas
              </h2>
              <Link to="/guides" className="text-xs font-semibold text-[#347568] hover:underline">
                All guides →
              </Link>
            </div>
            <div className={`grid grid-cols-1 ${recentToolsList.length > 0 ? 'sm:grid-cols-2' : 'sm:grid-cols-3'} gap-3`}>
              {GUIDES.slice(0, recentToolsList.length > 0 ? 4 : 6).map((guide) => (
                <Link
                  key={guide.slug}
                  to={`/guides/${guide.slug}`}
                  className="p-3 rounded-lg bg-[#F7F6F2] dark:bg-[#121A21] border border-[#E9E7DF] dark:border-[#273541] hover:border-[#347568] transition-colors flex flex-col justify-between"
                >
                  <span className="text-xs font-bold text-[#172B3A] dark:text-[#F2F4F7] leading-snug">
                    {guide.title}
                  </span>
                  <span className="text-[11px] text-[#347568] font-medium mt-1.5">
                    {guide.readTime} →
                  </span>
                </Link>
              ))}
            </div>
          </div>
        </section>
      </div>
    </>
  );
};
