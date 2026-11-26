import React, { useState, useMemo } from 'react';
import { Link } from 'react-router-dom';
import { Search, ArrowRight } from 'lucide-react';
import { CATEGORIES, PUBLISHED_TOOLS } from '../registry/tools';
import { Breadcrumbs } from '../components/common/Breadcrumbs';
import { SEOHead } from '../components/common/SEOHead';
import { ToolCard } from '../components/common/ToolCard';

export const ToolsDirectoryPage: React.FC = () => {
  const [query, setQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [sortOrder, setSortOrder] = useState<'category' | 'az'>('category');

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return PUBLISHED_TOOLS.filter((tool) => {
      if (selectedCategory !== 'all' && tool.category !== selectedCategory) return false;
      if (!q) return true;
      return (
        tool.name.toLowerCase().includes(q) ||
        tool.description.toLowerCase().includes(q) ||
        tool.subcategory.toLowerCase().includes(q) ||
        tool.keywords.some((k) => k.toLowerCase().includes(q))
      );
    });
  }, [query, selectedCategory]);

  const sortedAZ = useMemo(() => {
    return [...filtered].sort((a, b) => a.name.localeCompare(b.name));
  }, [filtered]);

  return (
    <>
      <SEOHead
        title="All Tools Directory (A–Z) – ALLTOOLS HUB"
        description={`Browse all ${PUBLISHED_TOOLS.length} free online calculators, student tools, business invoice generators, image resizers, and text utilities on ALLTOOLS HUB.`}
        canonicalPath="/tools"
      />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
        <Breadcrumbs items={[{ label: 'All Tools Directory' }]} />

        <div className="bg-white dark:bg-[#1A242D] border border-[#E9E7DF] dark:border-[#273541] rounded-xl p-6 sm:p-8 shadow-subtle space-y-6">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div>
              <h1 className="text-3xl font-bold text-[#172B3A] dark:text-[#F2F4F7] font-serif tracking-tight">
                Complete Tools Directory
              </h1>
              <p className="text-sm sm:text-base text-[#52616B] dark:text-[#94A3B8] mt-1">
                Explore all {PUBLISHED_TOOLS.length} verified, browser-based utilities across 5 departments.
              </p>
            </div>
            <div className="flex bg-[#F7F6F2] dark:bg-[#121A21] p-1 rounded-lg border border-[#E9E7DF] dark:border-[#273541] text-xs font-semibold self-start">
              <button
                type="button"
                onClick={() => setSortOrder('category')}
                className={`px-3 py-1.5 rounded transition-colors ${sortOrder === 'category' ? 'bg-[#347568] text-white' : 'text-[#52616B]'}`}
              >
                By Department
              </button>
              <button
                type="button"
                onClick={() => setSortOrder('az')}
                className={`px-3 py-1.5 rounded transition-colors ${sortOrder === 'az' ? 'bg-[#347568] text-white' : 'text-[#52616B]'}`}
              >
                Alphabetical (A–Z)
              </button>
            </div>
          </div>

          {/* Search and Category Filters */}
          <div className="flex flex-col sm:flex-row gap-3">
            <div className="relative flex-grow">
              <Search className="w-4 h-4 text-[#52616B] absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Filter by tool name, task, or keyword (e.g. mortgage, attendance, compress)..."
                aria-label="Filter tools directory"
                className="w-full pl-10 pr-4 py-2.5 bg-[#F7F6F2] dark:bg-[#121A21] border border-[#E9E7DF] dark:border-[#273541] rounded-lg text-sm text-[#172B3A] dark:text-[#F2F4F7] focus:outline-none focus:border-[#347568] min-h-[44px]"
              />
            </div>

            <div className="flex flex-wrap gap-2">
              <button
                type="button"
                onClick={() => setSelectedCategory('all')}
                className={`px-3 py-2 rounded-lg text-xs font-semibold border transition-colors min-h-[44px] ${
                  selectedCategory === 'all'
                    ? 'bg-[#347568] border-[#347568] text-white'
                    : 'bg-[#F7F6F2] dark:bg-[#121A21] border-[#E9E7DF] dark:border-[#273541] text-[#52616B]'
                }`}
              >
                All ({PUBLISHED_TOOLS.length})
              </button>
              {CATEGORIES.map((cat) => (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => setSelectedCategory(cat.id)}
                  className={`px-3 py-2 rounded-lg text-xs font-semibold border transition-colors min-h-[44px] ${
                    selectedCategory === cat.id
                      ? 'bg-[#347568] border-[#347568] text-white'
                      : 'bg-[#F7F6F2] dark:bg-[#121A21] border-[#E9E7DF] dark:border-[#273541] text-[#52616B]'
                  }`}
                >
                  {cat.name}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Results */}
        {filtered.length === 0 ? (
          <div className="bg-white dark:bg-[#1A242D] border border-[#E9E7DF] dark:border-[#273541] rounded-xl p-12 text-center space-y-3">
            <p className="text-base font-semibold text-[#172B3A] dark:text-[#F2F4F7]">
              No matching tools found for "{query}"
            </p>
            <p className="text-sm text-[#52616B] dark:text-[#94A3B8]">
              Try searching for broader terms like "loan", "percentage", "invoice", "image", or "json".
            </p>
            <button
              type="button"
              onClick={() => {
                setQuery('');
                setSelectedCategory('all');
              }}
              className="px-4 py-2 rounded-lg bg-[#347568] text-white text-xs font-semibold"
            >
              Reset Filters
            </button>
          </div>
        ) : sortOrder === 'az' ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {sortedAZ.map((tool) => (
              <ToolCard key={tool.id} tool={tool} />
            ))}
          </div>
        ) : (
          <div className="space-y-10">
            {CATEGORIES.filter((c) => selectedCategory === 'all' || c.id === selectedCategory).map((cat) => {
              const catTools = filtered.filter((t) => t.category === cat.id);
              if (catTools.length === 0) return null;
              return (
                <section key={cat.id} className="space-y-4">
                  <div className="flex items-center justify-between border-b border-[#E9E7DF] dark:border-[#273541] pb-2">
                    <h2 className="text-xl font-bold text-[#172B3A] dark:text-[#F2F4F7] font-serif">
                      {cat.name} ({catTools.length})
                    </h2>
                    <Link
                      to={cat.path}
                      className="text-xs font-semibold text-[#347568] hover:underline flex items-center"
                    >
                      <span>Department Hub</span>
                      <ArrowRight className="w-3.5 h-3.5 ml-1" />
                    </Link>
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                    {catTools.map((tool) => (
                      <ToolCard key={tool.id} tool={tool} />
                    ))}
                  </div>
                </section>
              );
            })}
          </div>
        )}
      </div>
    </>
  );
};
