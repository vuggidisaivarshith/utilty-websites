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
      <div className="max-w-7xl mx-auto px-4 py-16 text-center">
        <h1 className="text-2xl font-bold text-slate-800 dark:text-slate-100">Category Not Found</h1>
        <p className="mt-2 text-sm text-slate-500">The requested category does not exist.</p>
        <Link to="/" className="mt-4 inline-block px-4 py-2 bg-blue-600 text-white rounded-xl text-sm font-semibold">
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

        {/* Category Hero Banner */}
        <div className="bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 rounded-3xl p-6 sm:p-10 shadow-subtle flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="flex items-start space-x-4">
            <div className="w-16 h-16 rounded-2xl bg-blue-50 dark:bg-blue-950/60 text-blue-600 dark:text-blue-400 flex items-center justify-center flex-shrink-0 shadow-sm">
              <DynamicIcon name={currentCategory.iconName} className="w-8 h-8" />
            </div>
            <div>
              <span className="text-xs font-semibold px-2.5 py-0.5 rounded-full bg-blue-50 dark:bg-blue-950/60 text-blue-600 dark:text-blue-400 border border-blue-200/60">
                Department Collection
              </span>
              <h1 className="text-3xl sm:text-4xl font-black text-slate-900 dark:text-white mt-1.5 tracking-tight">
                {currentCategory.name}
              </h1>
              <p className="mt-2 text-sm sm:text-base text-slate-600 dark:text-slate-400 max-w-2xl leading-relaxed">
                {currentCategory.description}
              </p>
            </div>
          </div>

          <div className="text-right flex-shrink-0">
            <div className="text-2xl font-black text-slate-900 dark:text-white">
              {allCategoryTools.length}
            </div>
            <span className="text-xs text-slate-400 font-medium">Tools in this category</span>
          </div>
        </div>

        {/* Filter Bar: Subcategories & Search */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          {/* Subcategory Pills */}
          <div className="flex flex-wrap gap-1.5 bg-slate-100 dark:bg-slate-800/80 p-1.5 rounded-2xl text-xs font-semibold">
            <button
              onClick={() => setSelectedSubcategory('all')}
              className={`px-3.5 py-1.5 rounded-xl transition-colors ${
                selectedSubcategory === 'all'
                  ? 'bg-white dark:bg-slate-700 text-blue-600 shadow-xs'
                  : 'text-slate-600 dark:text-slate-400 hover:text-slate-900'
              }`}
            >
              All Subcategories
            </button>
            {currentCategory.subcategories.map((subcat) => (
              <button
                key={subcat}
                onClick={() => setSelectedSubcategory(subcat)}
                className={`px-3.5 py-1.5 rounded-xl transition-colors ${
                  selectedSubcategory === subcat
                    ? 'bg-white dark:bg-slate-700 text-blue-600 shadow-xs'
                    : 'text-slate-600 dark:text-slate-400 hover:text-slate-900'
                }`}
              >
                {subcat}
              </button>
            ))}
          </div>

          {/* In-category search */}
          <div className="relative min-w-[240px]">
            <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-3" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder={`Filter in ${currentCategory.name}...`}
              className="w-full pl-9 pr-3 py-2 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl text-xs font-medium text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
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
          <div className="text-center py-16 bg-white dark:bg-slate-900 rounded-3xl border border-slate-200 dark:border-slate-800 p-8">
            <p className="text-base font-semibold text-slate-700 dark:text-slate-300">
              No matching tools found in this category
            </p>
            <p className="text-xs text-slate-400 mt-1">
              Try adjusting your subcategory filter or search keywords.
            </p>
          </div>
        )}

        {/* Bottom AdSlot */}
        <AdSlot />
      </div>
    </>
  );
};
