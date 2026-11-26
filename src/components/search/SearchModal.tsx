import React, { useState, useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { Search, X, Heart, Clock, ArrowRight, CornerDownLeft } from 'lucide-react';
import { PUBLISHED_TOOLS, CATEGORIES } from '../../registry/tools';
import { DynamicIcon } from '../common/DynamicIcon';
import { useFavorites } from '../../context/FavoritesContext';
import type { ToolItem } from '../../types/tool';

interface SearchModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const SearchModal: React.FC<SearchModalProps> = ({ isOpen, onClose }) => {
  const [query, setQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [activeTab, setActiveTab] = useState<'all' | 'favorites' | 'recent'>('all');
  const [activeIndex, setActiveIndex] = useState<number>(0);
  const inputRef = useRef<HTMLInputElement>(null);
  const navigate = useNavigate();
  const { favorites, recentTools, addRecentTool } = useFavorites();

  useEffect(() => {
    setActiveIndex(0);
  }, [query, selectedCategory, activeTab]);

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
  const filteredTools = PUBLISHED_TOOLS.filter((tool) => {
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

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Escape') {
      e.preventDefault();
      onClose();
      return;
    }
    if (filteredTools.length === 0) return;
    if (e.key === 'ArrowDown') {
      e.preventDefault();
      setActiveIndex((prev) => (prev + 1) % filteredTools.length);
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      setActiveIndex((prev) => (prev - 1 + filteredTools.length) % filteredTools.length);
    } else if (e.key === 'Enter') {
      e.preventDefault();
      const target = filteredTools[activeIndex] || filteredTools[0];
      if (target) handleSelectTool(target);
    }
  };

  return (
    <div 
      role="dialog"
      aria-modal="true"
      aria-label="Global tool search"
      className="fixed inset-0 z-50 flex items-start justify-center pt-8 sm:pt-20 px-4 pb-6 bg-[#172B3A]/60 backdrop-blur-sm transition-opacity motion-medium"
      onClick={onClose}
      onKeyDown={handleKeyDown}
    >
      <div 
        className="w-full max-w-2xl bg-white dark:bg-[#1A242D] rounded-xl shadow-2xl border border-[#E9E7DF] dark:border-[#273541] overflow-hidden flex flex-col max-h-[85vh]"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header / Input Box */}
        <div className="p-4 border-b border-[#E9E7DF] dark:border-[#273541] flex items-center space-x-3">
          <Search className="w-5 h-5 text-[#347568] dark:text-[#479585] flex-shrink-0" />
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search calculators, generators, tools (e.g. loan, invoice, attendance)..."
            className="w-full bg-transparent text-[#172B3A] dark:text-[#F2F4F7] placeholder-[#52616B] text-sm sm:text-base focus:outline-none"
          />
          {query && (
            <button
              onClick={() => setQuery('')}
              className="p-1 rounded text-[#52616B] hover:text-[#172B3A] dark:hover:text-white"
              aria-label="Clear query"
            >
              <X className="w-4 h-4" />
            </button>
          )}
          <button
            onClick={onClose}
            className="px-2 py-1 text-xs font-mono rounded bg-[#F7F6F2] dark:bg-[#121A21] border border-[#E9E7DF] dark:border-[#273541] text-[#52616B] hover:text-[#172B3A]"
          >
            ESC
          </button>
        </div>

        {/* Tab & Category Filters */}
        <div className="px-4 py-2 bg-[#F7F6F2] dark:bg-[#121A21] border-b border-[#E9E7DF] dark:border-[#273541] flex flex-wrap items-center justify-between gap-2 text-xs">
          {/* Quick Tabs */}
          <div className="flex items-center space-x-1">
            <button
              onClick={() => setActiveTab('all')}
              className={`px-3 py-1.5 rounded-lg font-medium transition-colors ${
                activeTab === 'all'
                  ? 'bg-white dark:bg-[#1A242D] text-[#347568] dark:text-[#479585] border border-[#E9E7DF] dark:border-[#273541] font-semibold'
                  : 'text-[#52616B] dark:text-[#94A3B8] hover:text-[#172B3A]'
              }`}
            >
              All ({PUBLISHED_TOOLS.length})
            </button>
            <button
              onClick={() => setActiveTab('favorites')}
              className={`px-3 py-1.5 rounded-lg font-medium transition-colors flex items-center space-x-1 ${
                activeTab === 'favorites'
                  ? 'bg-white dark:bg-[#1A242D] text-[#A53D3D] border border-[#E9E7DF] dark:border-[#273541] font-semibold'
                  : 'text-[#52616B] dark:text-[#94A3B8] hover:text-[#172B3A]'
              }`}
            >
              <Heart className="w-3.5 h-3.5" />
              <span>Saved ({favorites.length})</span>
            </button>
            <button
              onClick={() => setActiveTab('recent')}
              className={`px-3 py-1.5 rounded-lg font-medium transition-colors flex items-center space-x-1 ${
                activeTab === 'recent'
                  ? 'bg-white dark:bg-[#1A242D] text-[#347568] dark:text-[#479585] border border-[#E9E7DF] dark:border-[#273541] font-semibold'
                  : 'text-[#52616B] dark:text-[#94A3B8] hover:text-[#172B3A]'
              }`}
            >
              <Clock className="w-3.5 h-3.5" />
              <span>Recent</span>
            </button>
          </div>

          {/* Category Dropdown Filter */}
          <select
            value={selectedCategory}
            onChange={(e) => setSelectedCategory(e.target.value)}
            className="bg-white dark:bg-[#1A242D] border border-[#E9E7DF] dark:border-[#273541] text-[#172B3A] dark:text-[#F2F4F7] rounded-lg px-2.5 py-1 text-xs focus:outline-none focus:ring-1 focus:ring-[#347568]"
          >
            <option value="all">All Departments</option>
            {CATEGORIES.map((c) => (
              <option key={c.id} value={c.id}>{c.name}</option>
            ))}
          </select>
        </div>

        {/* Results List */}
        <div className="flex-1 overflow-y-auto p-2 divide-y divide-[#E9E7DF]/60 dark:divide-[#273541]/60">
          {filteredTools.length > 0 ? (
            filteredTools.map((tool, index) => {
              const isHighlighted = index === activeIndex;
              return (
              <button
                type="button"
                key={tool.id}
                onMouseEnter={() => setActiveIndex(index)}
                onClick={() => handleSelectTool(tool)}
                className={`w-full text-left p-3 rounded-lg cursor-pointer group flex items-center justify-between transition-colors motion-standard min-h-[44px] ${
                  isHighlighted
                    ? 'bg-[#F7F6F2] dark:bg-[#121A21] ring-1 ring-[#347568]/40'
                    : 'hover:bg-[#F7F6F2] dark:hover:bg-[#121A21]'
                }`}
              >
                <div className="flex items-center space-x-3 min-w-0 pr-3">
                  <div className="w-8 h-8 rounded-lg bg-[#EBF2F0] dark:bg-[#182E29] text-[#347568] dark:text-[#479585] flex items-center justify-center flex-shrink-0">
                    <DynamicIcon name={tool.iconName} className="w-4 h-4" />
                  </div>
                  <div className="min-w-0">
                    <div className="flex items-center space-x-2">
                      <span className={`font-semibold text-sm truncate ${isHighlighted ? 'text-[#347568] dark:text-[#479585]' : 'text-[#172B3A] dark:text-[#F2F4F7]'}`}>
                        {tool.name}
                      </span>
                      <span className="text-[10px] px-1.5 py-0.5 rounded bg-white dark:bg-[#1A242D] text-[#52616B] dark:text-[#94A3B8] border border-[#E9E7DF] dark:border-[#273541]">
                        {tool.subcategory}
                      </span>
                    </div>
                    <p className="text-xs text-[#52616B] dark:text-[#94A3B8] truncate mt-0.5">
                      {tool.description}
                    </p>
                  </div>
                </div>

                <div className={`flex items-center space-x-2 flex-shrink-0 ${isHighlighted ? 'text-[#347568] dark:text-[#479585]' : 'text-[#52616B]'}`}>
                  <span className="text-xs font-semibold hidden sm:inline">Open</span>
                  <ArrowRight className="w-4 h-4" />
                </div>
              </button>
              );
            })
          ) : (
            <div className="text-center py-12 px-4">
              <Search className="w-8 h-8 text-[#52616B] mx-auto mb-2 opacity-40" />
              <p className="text-sm font-semibold text-[#172B3A] dark:text-[#F2F4F7]">
                No matching tools found
              </p>
              <p className="text-xs text-[#52616B] mt-1">
                Try searching with terms like &quot;loan&quot;, &quot;grade&quot;, &quot;image&quot;, or &quot;percentage&quot;.
              </p>
            </div>
          )}
        </div>

        {/* Footer shortcuts */}
        <div className="p-3 bg-[#F7F6F2] dark:bg-[#121A21] border-t border-[#E9E7DF] dark:border-[#273541] flex items-center justify-between text-[11px] text-[#52616B]">
          <div className="flex items-center space-x-3">
            <span className="flex items-center">
              <kbd className="px-1.5 py-0.5 bg-white dark:bg-[#1A242D] border border-[#E9E7DF] dark:border-[#273541] rounded mr-1 font-mono">↑↓</kbd>
              to navigate
            </span>
            <span className="flex items-center">
              <CornerDownLeft className="w-3 h-3 mr-1" />
              to select
            </span>
          </div>
          <span className="tabular-nums font-medium">{filteredTools.length} results</span>
        </div>
      </div>
    </div>
  );
};
