import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Search, Sun, Moon, Menu, X, Heart, ChevronDown } from 'lucide-react';
import { useTheme } from '../../context/ThemeContext';
import { useFavorites } from '../../context/FavoritesContext';
import { CATEGORIES, PUBLISHED_TOOLS } from '../../registry/tools';

interface HeaderProps {
  onOpenSearch: () => void;
}

export const Header: React.FC<HeaderProps> = ({ onOpenSearch }) => {
  const { theme, toggleTheme } = useTheme();
  const { favorites } = useFavorites();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [expandedMobileCat, setExpandedMobileCat] = useState<string | null>(null);
  const location = useLocation();

  useEffect(() => {
    setMobileMenuOpen(false);
    setExpandedMobileCat(null);
  }, [location.pathname, location.search]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key === 'k') {
        e.preventDefault();
        onOpenSearch();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [onOpenSearch]);

  const isActive = (path: string) => {
    return location.pathname === path || location.pathname.startsWith(`${path}/`);
  };

  return (
    <header className="sticky top-0 z-40 w-full border-b border-[#E9E7DF] dark:border-[#273541] bg-[#F7F6F2]/95 dark:bg-[#121A21]/95 backdrop-blur-sm transition-colors">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link to="/" className="flex items-center space-x-2.5 group shrink-0">
            <div className="w-8 h-8 rounded-lg bg-[#172B3A] dark:bg-[#F2F4F7] flex items-center justify-center text-[#F7F6F2] dark:text-[#172B3A] font-bold text-sm shadow-subtle">
              A
            </div>
            <div className="flex items-baseline space-x-1.5">
              <span className="text-base font-bold tracking-tight text-[#172B3A] dark:text-[#F2F4F7]">
                ALLTOOLS<span className="text-[#347568] dark:text-[#479585]">HUB</span>
              </span>
            </div>
          </Link>

          {/* Desktop Navigation: 5 Primary Categories with Compact Subcategory Dropdowns */}
          <nav className="hidden lg:flex items-center space-x-1" aria-label="Primary categories">
            {CATEGORIES.map((cat) => {
              const active = isActive(cat.path);
              const activeSubs = cat.subcategories.filter((sub) =>
                PUBLISHED_TOOLS.some((t) => t.category === cat.id && t.subcategory === sub)
              );
              return (
                <div key={cat.id} className="relative group">
                  <Link
                    to={cat.path}
                    className={`inline-flex items-center space-x-1 px-3 py-2 rounded-lg text-sm font-medium transition-colors ${
                      active
                        ? 'bg-white dark:bg-[#1A242D] text-[#347568] dark:text-[#479585] shadow-subtle border border-[#E9E7DF] dark:border-[#273541]'
                        : 'text-[#52616B] hover:text-[#172B3A] dark:text-[#94A3B8] dark:hover:text-[#F2F4F7] hover:bg-white/60 dark:hover:bg-[#1A242D]/60'
                    }`}
                  >
                    <span>{cat.name}</span>
                    <ChevronDown className="w-3.5 h-3.5 opacity-60 group-hover:rotate-180 transition-transform duration-150" />
                  </Link>

                  {/* Compact Dropdown */}
                  <div className="invisible opacity-0 group-hover:visible group-hover:opacity-100 group-focus-within:visible group-focus-within:opacity-100 transition-all duration-150 absolute left-0 top-full pt-1.5 w-60 z-50">
                    <div className="bg-white dark:bg-[#1A242D] border border-[#E9E7DF] dark:border-[#273541] rounded-xl shadow-card-hover p-2 space-y-0.5">
                      <Link
                        to={cat.path}
                        className="block px-3 py-2 rounded-lg text-xs font-bold text-[#347568] dark:text-[#479585] hover:bg-[#F7F6F2] dark:hover:bg-[#121A21]"
                      >
                        All {cat.name} →
                      </Link>
                      <div className="border-t border-[#E9E7DF] dark:border-[#273541] my-1" />
                      {activeSubs.map((sub) => (
                        <Link
                          key={sub}
                          to={`${cat.path}?sub=${encodeURIComponent(sub)}`}
                          className="block px-3 py-2 rounded-lg text-xs font-medium text-[#172B3A] dark:text-[#F2F4F7] hover:bg-[#F7F6F2] dark:hover:bg-[#121A21] hover:text-[#347568]"
                        >
                          {sub}
                        </Link>
                      ))}
                    </div>
                  </div>
                </div>
              );
            })}
          </nav>

          {/* Controls: Search Trigger, Favorites, Theme Toggle */}
          <div className="flex items-center space-x-2">
            <button
              onClick={onOpenSearch}
              className="flex items-center space-x-2 px-3 py-1.5 rounded-lg bg-white dark:bg-[#1A242D] text-[#52616B] dark:text-[#94A3B8] hover:text-[#172B3A] dark:hover:text-white transition-colors text-xs font-medium border border-[#E9E7DF] dark:border-[#273541] shadow-subtle min-h-[38px]"
              aria-label="Search tools"
            >
              <Search className="w-3.5 h-3.5 text-[#347568] dark:text-[#479585]" />
              <span className="hidden sm:inline">Search tools...</span>
              <kbd className="hidden sm:inline-flex items-center px-1.5 py-0.5 text-[10px] bg-[#F7F6F2] dark:bg-[#121A21] border border-[#E9E7DF] dark:border-[#273541] rounded font-mono text-[#52616B]">
                ⌘K
              </kbd>
            </button>

            {favorites.length > 0 && (
              <button
                onClick={onOpenSearch}
                className="w-9 h-9 flex items-center justify-center rounded-lg text-[#52616B] hover:text-[#A53D3D] hover:bg-white dark:hover:bg-[#1A242D] transition-colors relative border border-[#E9E7DF] dark:border-[#273541]"
                title={`${favorites.length} Saved tools`}
                aria-label="View saved favorite tools"
              >
                <Heart className="w-4 h-4 text-[#A53D3D]" />
                <span className="absolute -top-1 -right-1 bg-[#A53D3D] text-white rounded-full w-4 h-4 text-[10px] flex items-center justify-center font-bold tabular-nums">
                  {favorites.length}
                </span>
              </button>
            )}

            <button
              onClick={toggleTheme}
              className="w-9 h-9 flex items-center justify-center rounded-lg text-[#52616B] dark:text-[#94A3B8] hover:bg-white dark:hover:bg-[#1A242D] border border-[#E9E7DF] dark:border-[#273541] transition-colors"
              aria-label={theme === 'dark' ? 'Switch to light theme' : 'Switch to dark theme'}
            >
              {theme === 'dark' ? <Sun className="w-4 h-4 text-[#A66A22]" /> : <Moon className="w-4 h-4 text-[#172B3A]" />}
            </button>

            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="w-9 h-9 flex lg:hidden items-center justify-center rounded-lg text-[#172B3A] dark:text-[#F2F4F7] hover:bg-white dark:hover:bg-[#1A242D] border border-[#E9E7DF] dark:border-[#273541]"
              aria-label="Toggle menu"
              aria-expanded={mobileMenuOpen}
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer: 5 Expandable Category Groups */}
      {mobileMenuOpen && (
        <div className="lg:hidden border-t border-[#E9E7DF] dark:border-[#273541] bg-[#F7F6F2] dark:bg-[#121A21] px-4 pt-3 pb-6 space-y-2">
          <button
            onClick={() => {
              setMobileMenuOpen(false);
              onOpenSearch();
            }}
            className="w-full flex items-center justify-between px-3.5 py-3 rounded-lg bg-white dark:bg-[#1A242D] border border-[#E9E7DF] dark:border-[#273541] text-[#172B3A] dark:text-[#F2F4F7] text-sm font-medium shadow-subtle min-h-[44px]"
          >
            <div className="flex items-center space-x-2">
              <Search className="w-4 h-4 text-[#347568]" />
              <span>Search {PUBLISHED_TOOLS.length} utilities...</span>
            </div>
            <span className="text-xs bg-[#F7F6F2] dark:bg-[#121A21] px-2 py-0.5 rounded text-[#52616B] font-mono">
              ⌘K
            </span>
          </button>

          <div className="space-y-1 pt-1">
            {CATEGORIES.map((cat) => {
              const isExpanded = expandedMobileCat === cat.id;
              const activeSubs = cat.subcategories.filter((sub) =>
                PUBLISHED_TOOLS.some((t) => t.category === cat.id && t.subcategory === sub)
              );
              return (
                <div key={cat.id} className="bg-white dark:bg-[#1A242D] border border-[#E9E7DF] dark:border-[#273541] rounded-lg overflow-hidden">
                  <div className="flex items-center justify-between">
                    <Link
                      to={cat.path}
                      className="flex-grow px-3.5 py-2.5 text-sm font-semibold text-[#172B3A] dark:text-[#F2F4F7] min-h-[44px] flex items-center"
                    >
                      {cat.name}
                    </Link>
                    <button
                      type="button"
                      onClick={() => setExpandedMobileCat(isExpanded ? null : cat.id)}
                      aria-label={`Expand ${cat.name} subcategories`}
                      className="px-3.5 py-2.5 text-[#52616B] min-h-[44px] flex items-center justify-center border-l border-[#E9E7DF] dark:border-[#273541]"
                    >
                      <ChevronDown className={`w-4 h-4 transition-transform ${isExpanded ? 'rotate-180' : ''}`} />
                    </button>
                  </div>
                  {isExpanded && (
                    <div className="border-t border-[#E9E7DF] dark:border-[#273541] bg-[#F7F6F2] dark:bg-[#121A21] px-3 py-2 space-y-1">
                      {activeSubs.map((sub) => (
                        <Link
                          key={sub}
                          to={`${cat.path}?sub=${encodeURIComponent(sub)}`}
                          className="block px-2.5 py-2 rounded text-xs font-medium text-[#52616B] dark:text-[#94A3B8] hover:text-[#347568]"
                        >
                          {sub}
                        </Link>
                      ))}
                    </div>
                  )}
                </div>
              );
            })}
          </div>

          <div className="pt-3 border-t border-[#E9E7DF] dark:border-[#273541] flex justify-between text-xs text-[#52616B] dark:text-[#94A3B8]">
            <Link to="/tools" className="hover:text-[#347568] font-semibold p-1">All Tools</Link>
            <Link to="/guides" className="hover:text-[#347568] p-1">Guides</Link>
            <Link to="/about" className="hover:text-[#347568] p-1">About</Link>
            <Link to="/contact" className="hover:text-[#347568] p-1">Contact</Link>
          </div>
        </div>
      )}
    </header>
  );
};
