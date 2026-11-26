import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { 
  Search, 
  ArrowRight, 
  Clock, 
  Heart,
  ChevronRight
} from 'lucide-react';
import { PUBLISHED_TOOLS, getToolsByCategory, getPopularTools } from '../registry/tools';
import { ToolCard } from '../components/common/ToolCard';
import { SEOHead } from '../components/common/SEOHead';
import { AdSlot } from '../components/common/AdSlot';
import { useFavorites } from '../context/FavoritesContext';

interface HomePageProps {
  onOpenSearch: () => void;
}

export const HomePage: React.FC<HomePageProps> = ({ onOpenSearch }) => {
  const { favorites, recentTools } = useFavorites();

  const popularTools = getPopularTools().slice(0, 8);
  const calculatorTools = getToolsByCategory('calculators').slice(0, 4);
  const studentTools = getToolsByCategory('students').slice(0, 4);
  const businessTools = getToolsByCategory('business').slice(0, 4);
  const socialTools = getToolsByCategory('social-media').slice(0, 4);
  const textTools = getToolsByCategory('text-tools').slice(0, 4);

  const favoriteToolsList = PUBLISHED_TOOLS.filter((t) => favorites.includes(t.id));
  const recentToolsList = PUBLISHED_TOOLS.filter((t) => recentTools.includes(t.id));

  // Recently added / updated tools
  const recentlyAdded = PUBLISHED_TOOLS.slice(-4);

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

      <div className="space-y-12 sm:space-y-16 py-6 sm:py-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* =========================================================================
            SECTION 2 & 3: MAIN HEADLINE & SHORT DESCRIPTION
            SECTION 4: PROMINENT GLOBAL SEARCH
            ========================================================================= */}
        <section className="max-w-3xl mx-auto text-center space-y-4 pt-2 sm:pt-6">
          <div className="inline-flex items-center px-2.5 py-1 rounded text-xs font-semibold bg-[#EBF2F0] dark:bg-[#182E29] text-[#347568] dark:text-[#479585] border border-[#347568]/20">
            Free Online Utilities · Zero Accounts Required
          </div>

          <h1 className="text-3xl sm:text-5xl font-bold tracking-tight text-[#172B3A] dark:text-[#F2F4F7]">
            All Your Everyday Tools.<br className="hidden sm:inline" /> In One Place.
          </h1>

          <p className="text-sm sm:text-base text-[#52616B] dark:text-[#94A3B8] max-w-2xl mx-auto leading-relaxed">
            Free calculators, student utilities, business tools, social media utilities and text tools. Fast, simple and accessible worldwide.
          </p>

          {/* Prominent Global Tool Search */}
          <div className="pt-3 max-w-xl mx-auto">
            <div
              onClick={onOpenSearch}
              role="button"
              tabIndex={0}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  onOpenSearch();
                }
              }}
              className="w-full bg-white dark:bg-[#1A242D] border border-[#E9E7DF] dark:border-[#273541] hover:border-[#347568] dark:hover:border-[#479585] rounded-xl p-3 sm:p-3.5 shadow-subtle cursor-pointer flex items-center justify-between transition-colors group min-h-[48px]"
            >
              <div className="flex items-center space-x-3 text-[#52616B]">
                <Search className="w-4 h-4 text-[#347568] dark:text-[#479585]" />
                <span className="text-sm font-normal text-[#52616B] dark:text-[#94A3B8]">
                  Search calculators, converters, invoice tools...
                </span>
              </div>
              <div className="flex items-center space-x-2">
                <kbd className="hidden sm:inline-flex items-center px-2 py-0.5 text-[11px] font-mono bg-[#F7F6F2] dark:bg-[#121A21] border border-[#E9E7DF] dark:border-[#273541] rounded text-[#52616B]">
                  ⌘K
                </kbd>
                <span className="px-3 py-1 bg-[#347568] hover:bg-[#295C52] text-white text-xs font-semibold rounded-lg transition-colors">
                  Search
                </span>
              </div>
            </div>

            {/* Quick Keyword Suggestions */}
            <div className="flex flex-wrap items-center justify-center gap-1.5 mt-2.5 text-xs text-[#52616B] dark:text-[#94A3B8]">
              <span className="font-medium text-[#172B3A] dark:text-[#F2F4F7]">Popular:</span>
              {[
                { name: 'EMI Calculator', path: '/calculators/emi-calculator' },
                { name: 'GST Invoice', path: '/business/gst-invoice-generator' },
                { name: 'CGPA', path: '/students/cgpa-calculator' },
                { name: 'Image Resizer', path: '/social-media/social-media-resizer' },
                { name: 'Word Counter', path: '/text-tools/word-counter' }
              ].map((s) => (
                <Link
                  key={s.path}
                  to={s.path}
                  className="px-2 py-0.5 rounded bg-white dark:bg-[#1A242D] border border-[#E9E7DF] dark:border-[#273541] hover:border-[#347568] transition-colors"
                >
                  {s.name}
                </Link>
              ))}
            </div>
          </div>
        </section>

        {/* =========================================================================
            SECTION 5: POPULAR TOOLS
            ========================================================================= */}
        <section aria-labelledby="popular-tools-heading" className="space-y-4 pt-4 border-t border-[#E9E7DF] dark:border-[#273541]">
          <div className="flex items-center justify-between">
            <div>
              <h2 id="popular-tools-heading" className="text-xl sm:text-2xl font-bold tracking-tight text-[#172B3A] dark:text-[#F2F4F7]">
                Popular Tools
              </h2>
              <p className="text-xs text-[#52616B] dark:text-[#94A3B8] mt-0.5">
                Most frequently utilized utilities worldwide
              </p>
            </div>
            <button
              onClick={onOpenSearch}
              className="text-xs font-semibold text-[#347568] dark:text-[#479585] hover:underline flex items-center space-x-1"
            >
              <span>View all 260+ tools</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {popularTools.map((tool) => (
              <ToolCard key={tool.id} tool={tool} />
            ))}
          </div>
        </section>

        {/* Non-intrusive AdSlot */}
        <AdSlot />

        {/* =========================================================================
            SECTION 6: CALCULATOR CATEGORY
            ========================================================================= */}
        <section aria-labelledby="calculators-heading" className="space-y-4 pt-4 border-t border-[#E9E7DF] dark:border-[#273541]">
          <div className="flex items-center justify-between">
            <div>
              <h2 id="calculators-heading" className="text-xl font-bold tracking-tight text-[#172B3A] dark:text-[#F2F4F7]">
                Calculators & Converters
              </h2>
              <p className="text-xs text-[#52616B] dark:text-[#94A3B8] mt-0.5">
                Financial, mathematics, everyday calculations, and unit converters
              </p>
            </div>
            <Link
              to="/calculators"
              className="text-xs font-semibold text-[#347568] dark:text-[#479585] hover:underline flex items-center space-x-1"
            >
              <span>Explore Calculators</span>
              <ChevronRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {calculatorTools.map((tool) => (
              <ToolCard key={tool.id} tool={tool} />
            ))}
          </div>
        </section>

        {/* =========================================================================
            SECTION 7: STUDENT TOOLS
            ========================================================================= */}
        <section aria-labelledby="students-heading" className="space-y-4 pt-4 border-t border-[#E9E7DF] dark:border-[#273541]">
          <div className="flex items-center justify-between">
            <div>
              <h2 id="students-heading" className="text-xl font-bold tracking-tight text-[#172B3A] dark:text-[#F2F4F7]">
                Student Utility Portal
              </h2>
              <p className="text-xs text-[#52616B] dark:text-[#94A3B8] mt-0.5">
                CGPA, SGPA, attendance shortage calculators, and study productivity timers
              </p>
            </div>
            <Link
              to="/students"
              className="text-xs font-semibold text-[#347568] dark:text-[#479585] hover:underline flex items-center space-x-1"
            >
              <span>Explore Student Tools</span>
              <ChevronRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {studentTools.map((tool) => (
              <ToolCard key={tool.id} tool={tool} />
            ))}
          </div>
        </section>

        {/* =========================================================================
            SECTION 8: BUSINESS TOOLS
            ========================================================================= */}
        <section aria-labelledby="business-heading" className="space-y-4 pt-4 border-t border-[#E9E7DF] dark:border-[#273541]">
          <div className="flex items-center justify-between">
            <div>
              <h2 id="business-heading" className="text-xl font-bold tracking-tight text-[#172B3A] dark:text-[#F2F4F7]">
                Business & Invoice Tools
              </h2>
              <p className="text-xs text-[#52616B] dark:text-[#94A3B8] mt-0.5">
                GST and non-GST tax invoices, quotations, receipts, and pricing estimators
              </p>
            </div>
            <Link
              to="/business"
              className="text-xs font-semibold text-[#347568] dark:text-[#479585] hover:underline flex items-center space-x-1"
            >
              <span>Explore Business Tools</span>
              <ChevronRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {businessTools.map((tool) => (
              <ToolCard key={tool.id} tool={tool} />
            ))}
          </div>
        </section>

        {/* =========================================================================
            SECTION 9: SOCIAL MEDIA TOOLS
            ========================================================================= */}
        <section aria-labelledby="social-heading" className="space-y-4 pt-4 border-t border-[#E9E7DF] dark:border-[#273541]">
          <div className="flex items-center justify-between">
            <div>
              <h2 id="social-heading" className="text-xl font-bold tracking-tight text-[#172B3A] dark:text-[#F2F4F7]">
                Social Media & Image Tools
              </h2>
              <p className="text-xs text-[#52616B] dark:text-[#94A3B8] mt-0.5">
                Platform preset resizers, browser-side image compressors, and format converters
              </p>
            </div>
            <Link
              to="/social-media"
              className="text-xs font-semibold text-[#347568] dark:text-[#479585] hover:underline flex items-center space-x-1"
            >
              <span>Explore Image Tools</span>
              <ChevronRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {socialTools.map((tool) => (
              <ToolCard key={tool.id} tool={tool} />
            ))}
          </div>
        </section>

        {/* =========================================================================
            SECTION 10: TEXT TOOLS
            ========================================================================= */}
        <section aria-labelledby="text-heading" className="space-y-4 pt-4 border-t border-[#E9E7DF] dark:border-[#273541]">
          <div className="flex items-center justify-between">
            <div>
              <h2 id="text-heading" className="text-xl font-bold tracking-tight text-[#172B3A] dark:text-[#F2F4F7]">
                Text & Writing Utilities
              </h2>
              <p className="text-xs text-[#52616B] dark:text-[#94A3B8] mt-0.5">
                Word and character counters, case converters, JSON formatters, and encoders
              </p>
            </div>
            <Link
              to="/text-tools"
              className="text-xs font-semibold text-[#347568] dark:text-[#479585] hover:underline flex items-center space-x-1"
            >
              <span>Explore Text Tools</span>
              <ChevronRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {textTools.map((tool) => (
              <ToolCard key={tool.id} tool={tool} />
            ))}
          </div>
        </section>

        {/* =========================================================================
            SECTION 11: RECENTLY ADDED TOOLS
            ========================================================================= */}
        <section aria-labelledby="recently-added-heading" className="space-y-4 pt-4 border-t border-[#E9E7DF] dark:border-[#273541]">
          <div>
            <h2 id="recently-added-heading" className="text-lg font-bold tracking-tight text-[#172B3A] dark:text-[#F2F4F7]">
              Recently Added Utilities
            </h2>
            <p className="text-xs text-[#52616B] dark:text-[#94A3B8] mt-0.5">
              Newly deployed tools available in the registry
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {recentlyAdded.map((tool) => (
              <ToolCard key={tool.id} tool={tool} />
            ))}
          </div>
        </section>

        {/* =========================================================================
            SECTION 12: FREQUENTLY USED TOOLS (Locally Stored)
            ========================================================================= */}
        {recentToolsList.length > 0 && (
          <section aria-labelledby="recent-heading" className="space-y-4 pt-4 border-t border-[#E9E7DF] dark:border-[#273541]">
            <div className="flex items-center space-x-2">
              <Clock className="w-4 h-4 text-[#347568] dark:text-[#479585]" />
              <h2 id="recent-heading" className="text-lg font-bold tracking-tight text-[#172B3A] dark:text-[#F2F4F7]">
                Frequently Used by You
              </h2>
              <span className="text-xs text-[#52616B] dark:text-[#94A3B8]">(Saved in your browser)</span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {recentToolsList.slice(0, 4).map((tool) => (
                <ToolCard key={tool.id} tool={tool} />
              ))}
            </div>
          </section>
        )}

        {/* =========================================================================
            SECTION 13: ABOUT SECTION (Brief platform explanation)
            ========================================================================= */}
        <section aria-labelledby="about-platform-heading" className="pt-6 border-t border-[#E9E7DF] dark:border-[#273541]">
          <div className="bg-white dark:bg-[#1A242D] border border-[#E9E7DF] dark:border-[#273541] rounded-xl p-6 sm:p-8 shadow-subtle space-y-4">
            <h2 id="about-platform-heading" className="text-lg sm:text-xl font-bold tracking-tight text-[#172B3A] dark:text-[#F2F4F7]">
              About ALLTOOLS HUB
            </h2>
            <p className="text-sm text-[#52616B] dark:text-[#94A3B8] leading-relaxed">
              ALLTOOLS HUB is designed as a calm, fast, and accessible digital utility platform. Unlike services that require mandatory accounts, credit cards, or server uploads, all calculations, file formatting, and image resizing operations execute directly in your browser. This architecture ensures instantaneous results, total privacy, and complete reliability across both mobile and desktop devices.
            </p>
            <div className="pt-2 flex flex-wrap gap-4 text-xs font-semibold text-[#347568] dark:text-[#479585]">
              <Link to="/about" className="hover:underline">Read more about our architecture →</Link>
              <Link to="/privacy-policy" className="hover:underline">View privacy principles →</Link>
            </div>
          </div>
        </section>

      </div>
    </>
  );
};
