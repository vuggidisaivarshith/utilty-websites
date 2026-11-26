import React, { useState, useEffect } from 'react';
import { useParams, useSearchParams, Link } from 'react-router-dom';
import { CATEGORIES, getToolsByCategory } from '../registry/tools';
import { ToolCard } from '../components/common/ToolCard';
import { Breadcrumbs } from '../components/common/Breadcrumbs';
import { DynamicIcon } from '../components/common/DynamicIcon';
import { SEOHead } from '../components/common/SEOHead';
import { AdSlot } from '../components/common/AdSlot';
import { NotFoundPage } from './NotFoundPage';
import { Search } from 'lucide-react';

export const CategoryPage: React.FC = () => {
  const { categoryId } = useParams<{ categoryId: string }>();
  const [searchParams, setSearchParams] = useSearchParams();
  const initialSub = searchParams.get('sub') || 'all';
  const [selectedSubcategory, setSelectedSubcategory] = useState<string>(initialSub);
  const [searchQuery, setSearchQuery] = useState<string>('');

  useEffect(() => {
    setSelectedSubcategory(searchParams.get('sub') || 'all');
  }, [searchParams, categoryId]);

  const currentCategory = CATEGORIES.find((c) => c.id === categoryId);
  const allCategoryTools = categoryId ? getToolsByCategory(categoryId) : [];

  if (!currentCategory) {
    return <NotFoundPage />;
  }

  // Only show subcategories that actually have published tools
  const activeSubcategories = currentCategory.subcategories.filter((sub) =>
    allCategoryTools.some((t) => t.subcategory === sub)
  );

  const handleSelectSubcategory = (sub: string) => {
    setSelectedSubcategory(sub);
    if (sub === 'all') {
      searchParams.delete('sub');
      setSearchParams(searchParams, { replace: true });
    } else {
      setSearchParams({ sub }, { replace: true });
    }
  };

  const filteredTools = allCategoryTools.filter((tool) => {
    if (selectedSubcategory !== 'all' && tool.subcategory !== selectedSubcategory) {
      return false;
    }
    if (!searchQuery.trim()) return true;
    const q = searchQuery.toLowerCase();
    return (
      tool.name.toLowerCase().includes(q) ||
      tool.description.toLowerCase().includes(q) ||
      tool.keywords.some((k) => k.toLowerCase().includes(q))
    );
  });

  const shouldGroupBySubcategory =
    selectedSubcategory === 'all' && !searchQuery.trim() && allCategoryTools.length > 6;

  const otherCategories = CATEGORIES.filter((c) => c.id !== currentCategory.id);

  return (
    <>
      <SEOHead
        title={`${currentCategory.name} – Free Online Utilities`}
        description={currentCategory.description}
        canonicalPath={currentCategory.path}
        noindex={Boolean(searchParams.get('sub'))}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 space-y-6">
        <Breadcrumbs items={[{ label: currentCategory.name }]} />

        {/* Compact Category Header */}
        <div className="bg-white dark:bg-[#1A242D] border border-[#E9E7DF] dark:border-[#273541] rounded-xl p-5 sm:p-6 shadow-subtle flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex items-start space-x-3.5">
            <div className="w-10 h-10 rounded-lg bg-[#EBF2F0] dark:bg-[#182E29] text-[#347568] dark:text-[#479585] flex items-center justify-center shrink-0">
              <DynamicIcon name={currentCategory.iconName} className="w-5 h-5" />
            </div>
            <div>
              <h1 className="text-2xl sm:text-3xl font-bold text-[#172B3A] dark:text-[#F2F4F7] tracking-tight font-serif">
                {currentCategory.name}
              </h1>
              <p className="mt-1 text-sm text-[#52616B] dark:text-[#94A3B8] max-w-2xl">
                {currentCategory.description}
              </p>
            </div>
          </div>

          <div className="text-left sm:text-right shrink-0">
            <span className="text-xl font-bold tabular-nums text-[#172B3A] dark:text-[#F2F4F7]">
              {allCategoryTools.length}
            </span>
            <span className="text-xs text-[#52616B] dark:text-[#94A3B8] block">
              {allCategoryTools.length === 1 ? 'Tool available' : 'Tools available'}
            </span>
          </div>
        </div>

        {/* Subcategory Filter Chips & In-Category Search */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-3">
          {activeSubcategories.length > 1 && (
            <div className="flex flex-wrap gap-1.5 bg-white dark:bg-[#1A242D] p-1.5 rounded-xl border border-[#E9E7DF] dark:border-[#273541] text-xs font-semibold shadow-subtle">
              <button
                onClick={() => handleSelectSubcategory('all')}
                className={`px-3 py-1.5 rounded-lg transition-colors min-h-[36px] ${
                  selectedSubcategory === 'all'
                    ? 'bg-[#347568] text-white'
                    : 'text-[#52616B] dark:text-[#94A3B8] hover:text-[#172B3A]'
                }`}
              >
                All
              </button>
              {activeSubcategories.map((subcat) => (
                <button
                  key={subcat}
                  onClick={() => handleSelectSubcategory(subcat)}
                  className={`px-3 py-1.5 rounded-lg transition-colors min-h-[36px] ${
                    selectedSubcategory === subcat
                      ? 'bg-[#347568] text-white'
                      : 'text-[#52616B] dark:text-[#94A3B8] hover:text-[#172B3A]'
                  }`}
                >
                  {subcat}
                </button>
              ))}
            </div>
          )}

          <div className="relative min-w-[240px]">
            <Search className="w-4 h-4 text-[#52616B] absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder={`Search in ${currentCategory.name}...`}
              aria-label={`Search in ${currentCategory.name}`}
              className="w-full pl-9 pr-3 py-2 bg-white dark:bg-[#1A242D] border border-[#E9E7DF] dark:border-[#273541] rounded-lg text-xs sm:text-sm font-medium text-[#172B3A] dark:text-[#F2F4F7] focus:outline-none focus:border-[#347568] min-h-[42px]"
            />
          </div>
        </div>

        {/* Tools Display */}
        {filteredTools.length === 0 ? (
          <div className="text-center py-12 bg-white dark:bg-[#1A242D] rounded-xl border border-[#E9E7DF] dark:border-[#273541] p-8">
            <p className="text-sm font-semibold text-[#172B3A] dark:text-[#F2F4F7]">
              No matching utilities found
            </p>
            <button
              type="button"
              onClick={() => {
                setSearchQuery('');
                handleSelectSubcategory('all');
              }}
              className="mt-3 px-4 py-2 rounded-lg bg-[#347568] text-white text-xs font-semibold"
            >
              Show All in {currentCategory.name}
            </button>
          </div>
        ) : shouldGroupBySubcategory ? (
          <div className="space-y-8">
            {activeSubcategories.map((sub) => {
              const subTools = filteredTools.filter((t) => t.subcategory === sub);
              if (subTools.length === 0) return null;
              return (
                <section key={sub} className="space-y-3">
                  <h2 className="text-base font-bold text-[#172B3A] dark:text-[#F2F4F7] border-b border-[#E9E7DF] dark:border-[#273541] pb-2">
                    {sub} ({subTools.length})
                  </h2>
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                    {subTools.map((tool) => (
                      <ToolCard key={tool.id} tool={tool} />
                    ))}
                  </div>
                </section>
              );
            })}
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {filteredTools.map((tool) => (
              <ToolCard key={tool.id} tool={tool} />
            ))}
          </div>
        )}

        {/* Related Departments */}
        <section className="pt-6 border-t border-[#E9E7DF] dark:border-[#273541]">
          <h2 className="text-xs font-bold uppercase tracking-wider text-[#52616B] dark:text-[#94A3B8] mb-3">
            Explore Other Departments
          </h2>
          <div className="flex flex-wrap gap-2">
            {otherCategories.map((cat) => (
              <Link
                key={cat.id}
                to={cat.path}
                className="px-3.5 py-2 rounded-lg bg-white dark:bg-[#1A242D] border border-[#E9E7DF] dark:border-[#273541] hover:border-[#347568] text-xs font-semibold text-[#172B3A] dark:text-[#F2F4F7] transition-colors"
              >
                {cat.name} →
              </Link>
            ))}
          </div>
        </section>

        <AdSlot />
      </div>
    </>
  );
};
