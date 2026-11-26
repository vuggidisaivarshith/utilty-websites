import React, { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { CATEGORIES, getToolsByCategory } from '../registry/tools';
import { ToolCard } from '../components/common/ToolCard';
import { Breadcrumbs } from '../components/common/Breadcrumbs';
import { DynamicIcon } from '../components/common/DynamicIcon';
import { SEOHead } from '../components/common/SEOHead';
import { AdSlot } from '../components/common/AdSlot';
import { Search } from 'lucide-react';

export const CategoryPage: React.FC = () => {
  const { categoryId } = useParams<{ categoryId: string }>();
  const [selectedSubcategory, setSelectedSubcategory] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState<string>('');

  const currentCategory = CATEGORIES.find((c) => c.id === categoryId);
  const allCategoryTools = categoryId ? getToolsByCategory(categoryId) : [];

  if (!currentCategory) {
    return (
      <div className="max-w-4xl mx-auto px-4 py-16 text-center">
        <h1 className="text-2xl font-bold text-[#172B3A] dark:text-[#F2F4F7]">Department Not Found</h1>
        <p className="mt-2 text-sm text-[#52616B] dark:text-[#94A3B8]">The requested department does not exist.</p>
        <Link to="/" className="mt-4 inline-block px-4 py-2 bg-[#347568] text-white rounded-lg text-sm font-semibold">
          Return to Homepage
        </Link>
      </div>
    );
  }

  const filteredTools = allCategoryTools.filter((tool) => {
    if (selectedSubcategory !== 'all' && tool.subcategory !== selectedSubcategory) {
      return false;
    }
    if (!searchQuery.trim()) return true;
    const q = searchQuery.toLowerCase().trim();
    return (
      tool.name.toLowerCase().includes(q) ||
      tool.description.toLowerCase().includes(q) ||
      tool.keywords.some((k) => k.toLowerCase().includes(q))
    );
  });

  const breadcrumbs = [{ label: currentCategory.name }];

  return (
    <>
      <SEOHead
        title={`${currentCategory.name} – Free Online Utilities`}
        description={currentCategory.description}
        canonicalPath={currentCategory.path}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 space-y-8">
        {/* Breadcrumb Navigation */}
        <Breadcrumbs items={breadcrumbs} />

        {/* Category Header Banner */}
        <div className="bg-white dark:bg-[#1A242D] border border-[#E9E7DF] dark:border-[#273541] rounded-xl p-6 sm:p-8 shadow-subtle flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="flex items-start space-x-4">
            <div className="w-12 h-12 rounded-lg bg-[#EBF2F0] dark:bg-[#182E29] text-[#347568] dark:text-[#479585] flex items-center justify-center flex-shrink-0">
              <DynamicIcon name={currentCategory.iconName} className="w-6 h-6" />
            </div>
            <div>
              <span className="text-xs font-semibold px-2 py-0.5 rounded bg-[#F7F6F2] dark:bg-[#121A21] text-[#347568] dark:text-[#479585] border border-[#E9E7DF] dark:border-[#273541]">
                Department Directory
              </span>
              <h1 className="text-2xl sm:text-3xl font-bold text-[#172B3A] dark:text-[#F2F4F7] mt-1.5 tracking-tight">
                {currentCategory.name}
              </h1>
              <p className="mt-1 text-sm text-[#52616B] dark:text-[#94A3B8] max-w-2xl leading-relaxed">
                {currentCategory.description}
              </p>
            </div>
          </div>

          <div className="text-right flex-shrink-0">
            <div className="text-2xl font-bold tabular-nums text-[#172B3A] dark:text-[#F2F4F7]">
              {allCategoryTools.length}
            </div>
            <span className="text-xs text-[#52616B] dark:text-[#94A3B8]">Utilities available</span>
          </div>
        </div>

        {/* Subcategory Navigation & In-Category Search */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          {/* Subcategory Pills */}
          <div className="flex flex-wrap gap-1.5 bg-white dark:bg-[#1A242D] p-1.5 rounded-xl border border-[#E9E7DF] dark:border-[#273541] text-xs font-semibold shadow-subtle">
            <button
              onClick={() => setSelectedSubcategory('all')}
              className={`px-3 py-1.5 rounded-lg transition-colors min-h-[36px] ${
                selectedSubcategory === 'all'
                  ? 'bg-[#347568] text-white shadow-subtle'
                  : 'text-[#52616B] dark:text-[#94A3B8] hover:text-[#172B3A]'
              }`}
            >
              All Subcategories
            </button>
            {currentCategory.subcategories.map((subcat) => (
              <button
                key={subcat}
                onClick={() => setSelectedSubcategory(subcat)}
                className={`px-3 py-1.5 rounded-lg transition-colors min-h-[36px] ${
                  selectedSubcategory === subcat
                    ? 'bg-[#347568] text-white shadow-subtle'
                    : 'text-[#52616B] dark:text-[#94A3B8] hover:text-[#172B3A]'
                }`}
              >
                {subcat}
              </button>
            ))}
          </div>

          {/* In-category search filter */}
          <div className="relative min-w-[220px]">
            <Search className="w-4 h-4 text-[#52616B] absolute left-3 top-2.5" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder={`Filter in ${currentCategory.name}...`}
              className="w-full pl-9 pr-3 py-2 bg-white dark:bg-[#1A242D] border border-[#E9E7DF] dark:border-[#273541] rounded-lg text-xs font-medium text-[#172B3A] dark:text-[#F2F4F7] focus:outline-none focus:ring-1 focus:ring-[#347568]"
            />
          </div>
        </div>

        {/* Tools Grid */}
        {filteredTools.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {filteredTools.map((tool) => (
              <ToolCard key={tool.id} tool={tool} />
            ))}
          </div>
        ) : (
          <div className="text-center py-16 bg-white dark:bg-[#1A242D] rounded-xl border border-[#E9E7DF] dark:border-[#273541] p-8">
            <p className="text-sm font-semibold text-[#172B3A] dark:text-[#F2F4F7]">
              No matching utilities found in this subcategory
            </p>
            <p className="text-xs text-[#52616B] mt-1">
              Try selecting &quot;All Subcategories&quot; or clearing your filter keyword.
            </p>
          </div>
        )}

        {/* Bottom AdSlot */}
        <AdSlot />
      </div>
    </>
  );
};
