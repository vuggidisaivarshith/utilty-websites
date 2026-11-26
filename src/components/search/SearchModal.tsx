import React, { useState, useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { Search, X, Heart, Clock, ArrowRight, CornerDownLeft } from 'lucide-react';
import { ALL_TOOLS, CATEGORIES } from '../../registry/tools';
import { DynamicIcon } from '../common/DynamicIcon';
import { useFavorites } from '../../context/FavoritesContext';
import { ToolItem } from '../../types/tool';

interface SearchModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const SearchModal: React.FC<SearchModalProps> = ({ isOpen, onClose }) => {
  const [query, setQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [activeTab, setActiveTab] = useState<'all' | 'favorites' | 'recent'>('all');
  const inputRef = useRef<HTMLInputElement>(null);
  const navigate = useNavigate();
  const { favorites, recentTools, addRecentTool } = useFavorites();

  useEffect(() => {
    if (isOpen) {
      setTimeout(() => inputRef.current?.focus(), 50);
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [isOpen]);

  if (!isOpen) return null;

  // Filter tools based on active tab, search query, and category
  const filteredTools = ALL_TOOLS.filter((tool) => {
    // Tab filter
    if (activeTab === 'favorites' && !favorites.includes(tool.id)) return false;
    if (activeTab === 'recent' && !recentTools.includes(tool.id)) return false;

    // Category filter
    if (selectedCategory !== 'all' && tool.category !== selectedCategory) return false;

    // Search query filter
    if (!query.trim()) return true;

    const q = query.toLowerCase().trim();
    const nameMatch = tool.name.toLowerCase().includes(q);
    const descMatch = tool.description.toLowerCase().includes(q);
    const subcatMatch = tool.subcategory.toLowerCase().includes(q);
    const keywordMatch = tool.keywords.some((k) => k.toLowerCase().includes(q));

    return nameMatch || descMatch || subcatMatch || keywordMatch;
  });

  const handleSelectTool = (tool: ToolItem) => {
    addRecentTool(tool.id);
    onClose();
    navigate(tool.path);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-start justify-center pt-12 sm:pt-20 px-4 pb-6 bg-slate-900/60 backdrop-blur-sm transition-opacity">
      <div 
        className="w-full max-w-2xl bg-white dark:bg-slate-900 rounded-2xl shadow-2xl border border-slate-200 dark:border-slate-800 overflow-hidden flex flex-col max-h-[85vh]"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header / Input Box */}
        <div className="p-4 border-b border-slate-200 dark:border-slate-800 flex items-center space-x-3">
          <Search className="w-5 h-5 text-slate-400 dark:text-slate-500 flex-shrink-0" />
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search by tool name, keyword (e.g. loan, attendance, compress, invoice)..."
            className="w-full bg-transparent text-slate-900 dark:text-white placeholder-slate-400 dark:placeholder-slate-500 text-sm sm:text-base focus:outline-none"
          />
          {query && (
            <button
              onClick={() => setQuery('')}
              className="p-1 rounded-md text-slate-400 hover:text-slate-600 dark:hover:text-slate-200"
            >
              <X className="w-4 h-4" />
            </button>
          )}
          <button
            onClick={onClose}
            className="px-2 py-1 text-xs font-medium rounded-lg bg-slate-100 dark:bg-slate-800 text-slate-500 hover:bg-slate-200 dark:hover:bg-slate-700"
          >
            ESC
          </button>
        </div>

        {/* Tab & Category Filters */}
        <div className="px-4 py-2 bg-slate-50 dark:bg-slate-900/40 border-b border-slate-100 dark:border-slate-800/80 flex flex-wrap items-center justify-between gap-2 text-xs">
          {/* Quick Tabs */}
          <div className="flex items-center space-x-1">
            <button
              onClick={() => setActiveTab('all')}
              className={`px-2.5 py-1 rounded-md font-medium transition-colors ${
                activeTab === 'all'
                  ? 'bg-blue-600 text-white'
                  : 'text-slate-600 dark:text-slate-400 hover:bg-slate-200 dark:hover:bg-slate-800'
              }`}
            >
              All Tools ({ALL_TOOLS.length})
            </button>
            <button
              onClick={() => setActiveTab('favorites')}
              className={`px-2.5 py-1 rounded-md font-medium transition-colors flex items-center space-x-1 ${
                activeTab === 'favorites'
                  ? 'bg-rose-600 text-white'
                  : 'text-slate-600 dark:text-slate-400 hover:bg-slate-200 dark:hover:bg-slate-800'
              }`}
            >
              <Heart className="w-3 h-3" />
              <span>Favorites ({favorites.length})</span>
            </button>
            <button
              onClick={() => setActiveTab('recent')}
              className={`px-2.5 py-1 rounded-md font-medium transition-colors flex items-center space-x-1 ${
                activeTab === 'recent'
                  ? 'bg-indigo-600 text-white'
                  : 'text-slate-600 dark:text-slate-400 hover:bg-slate-200 dark:hover:bg-slate-800'
              }`}
            >
              <Clock className="w-3 h-3" />
              <span>Recent</span>
            </button>
          </div>

          {/* Category Dropdown Filter */}
          <select
            value={selectedCategory}
            onChange={(e) => setSelectedCategory(e.target.value)}
            className="bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300 rounded-md px-2 py-1 text-xs focus:outline-none"
          >
            <option value="all">All Categories</option>
            {CATEGORIES.map((c) => (
              <option key={c.id} value={c.id}>{c.name}</option>
            ))}
          </select>
        </div>

        {/* Results List */}
        <div className="flex-1 overflow-y-auto p-3 divide-y divide-slate-100 dark:divide-slate-800/60">
          {filteredTools.length > 0 ? (
            filteredTools.map((tool) => (
              <div
                key={tool.id}
                onClick={() => handleSelectTool(tool)}
                className="p-3 rounded-xl hover:bg-blue-50/70 dark:hover:bg-blue-950/30 cursor-pointer group flex items-center justify-between transition-colors"
              >
                <div className="flex items-center space-x-3 min-w-0 pr-3">
                  <div className="w-9 h-9 rounded-lg bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 group-hover:bg-blue-600 group-hover:text-white flex items-center justify-center flex-shrink-0 transition-colors">
                    <DynamicIcon name={tool.iconName} className="w-4 h-4" />
                  </div>
                  <div className="min-w-0">
                    <div className="flex items-center space-x-2">
                      <span className="font-semibold text-sm text-slate-900 dark:text-slate-100 group-hover:text-blue-600 dark:group-hover:text-blue-400 truncate">
                        {tool.name}
                      </span>
                      <span className="text-[10px] px-1.5 py-0.2 rounded bg-slate-100 dark:bg-slate-800 text-slate-500 dark:text-slate-400 font-medium">
                        {tool.subcategory}
                      </span>
                    </div>
                    <p className="text-xs text-slate-500 dark:text-slate-400 truncate mt-0.5">
                      {tool.description}
                    </p>
                  </div>
                </div>

                <div className="flex items-center space-x-2 flex-shrink-0 text-slate-400 group-hover:text-blue-600 dark:group-hover:text-blue-400">
                  <span className="text-xs font-medium hidden sm:inline">Open</span>
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
                </div>
              </div>
            ))
          ) : (
            <div className="text-center py-12 px-4">
              <Search className="w-8 h-8 text-slate-300 dark:text-slate-600 mx-auto mb-2" />
              <p className="text-sm font-medium text-slate-700 dark:text-slate-300">
                No matching tools found
              </p>
              <p className="text-xs text-slate-400 dark:text-slate-500 mt-1">
                Try searching with alternate terms like &quot;interest&quot;, &quot;grade&quot;, &quot;compress&quot;, or &quot;resize&quot;.
              </p>
            </div>
          )}
        </div>

        {/* Footer shortcuts */}
        <div className="p-3 bg-slate-50 dark:bg-slate-900/60 border-t border-slate-200 dark:border-slate-800 flex items-center justify-between text-[11px] text-slate-400">
          <div className="flex items-center space-x-3">
            <span className="flex items-center">
              <kbd className="px-1.5 py-0.5 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded mr-1">↑↓</kbd>
              to navigate
            </span>
            <span className="flex items-center">
              <CornerDownLeft className="w-3 h-3 mr-1" />
              to select
            </span>
          </div>
          <span>Showing {filteredTools.length} results</span>
        </div>
      </div>
    </div>
  );
};
