import React, { useState } from 'react';
import { Heart, Share2, RotateCcw, Check, HelpCircle, BookOpen, Layers } from 'lucide-react';
import type { ToolItem } from '../../types/tool';
import { Breadcrumbs } from '../common/Breadcrumbs';
import { DynamicIcon } from '../common/DynamicIcon';
import { AdSlot } from '../common/AdSlot';
import { ToolCard } from '../common/ToolCard';
import { getRelatedTools } from '../../registry/tools';
import { useFavorites } from '../../context/FavoritesContext';
import { useToast } from '../../context/ToastContext';
import { SEOHead } from '../common/SEOHead';

interface ToolLayoutProps {
  tool: ToolItem;
  children: React.ReactNode;
  onReset?: () => void;
  instructions?: string[];
  customFormula?: React.ReactNode;
  assumptions?: string[];
}

export const ToolLayout: React.FC<ToolLayoutProps> = ({
  tool,
  children,
  onReset,
  instructions,
  customFormula,
  assumptions
}) => {
  const { isFavorite, toggleFavorite } = useFavorites();
  const { showToast } = useToast();
  const [copiedShare, setCopiedShare] = useState(false);
  const favorite = isFavorite(tool.id);
  const relatedTools = getRelatedTools(tool, 3);

  const handleShare = () => {
    navigator.clipboard.writeText(window.location.href);
    setCopiedShare(true);
    showToast('Tool link copied to clipboard', 'success');
    setTimeout(() => setCopiedShare(false), 2000);
  };

  const handleReset = () => {
    if (onReset) {
      onReset();
      showToast('Inputs reset to default values', 'info');
    }
  };

  const breadcrumbs = [
    { label: tool.category.charAt(0).toUpperCase() + tool.category.slice(1).replace('-', ' '), path: `/${tool.category}` },
    { label: tool.name }
  ];

  return (
    <>
      <SEOHead
        title={`${tool.name} – Free Online Utility`}
        description={tool.description}
        canonicalPath={tool.path}
        jsonLd={{
          '@context': 'https://schema.org',
          '@type': 'WebApplication',
          name: tool.name,
          applicationCategory: 'UtilityApplication',
          operatingSystem: 'All',
          description: tool.description,
          offers: {
            '@type': 'Offer',
            price: '0.00',
            priceCurrency: 'USD'
          }
        }}
      />

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-4 sm:py-6">
        {/* Breadcrumb Navigation */}
        <Breadcrumbs items={breadcrumbs} />

        {/* Minimal Tool Header - Calm, Editorial, Fast to Access */}
        <div className="mt-2 mb-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-[#E9E7DF] dark:border-[#273541]">
          <div>
            <div className="flex items-center space-x-2 text-xs font-semibold text-[#52616B] dark:text-[#94A3B8]">
              <span className="text-[#347568] dark:text-[#479585]">{tool.subcategory}</span>
              <span>·</span>
              <span>Client-Side Utility</span>
            </div>
            <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-[#172B3A] dark:text-[#F2F4F7] mt-1">
              {tool.name}
            </h1>
            <p className="mt-1 text-sm text-[#52616B] dark:text-[#94A3B8] max-w-3xl leading-relaxed">
              {tool.description}
            </p>
          </div>

          {/* Quick Actions (Reset, Share, Favorite) */}
          <div className="flex items-center space-x-2 flex-shrink-0">
            {onReset && (
              <button
                onClick={handleReset}
                className="px-3 py-1.5 rounded-[10px] text-xs font-medium text-[#52616B] dark:text-[#94A3B8] bg-white dark:bg-[#1A242D] border border-[#E9E7DF] dark:border-[#273541] hover:text-[#172B3A] hover:border-[#347568] transition-colors motion-standard press-scale flex items-center space-x-1.5 shadow-subtle min-h-[38px]"
                title="Reset fields to defaults"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                <span>Reset</span>
              </button>
            )}

            <button
              onClick={handleShare}
              className="px-3 py-1.5 rounded-lg text-xs font-medium text-[#52616B] dark:text-[#94A3B8] bg-white dark:bg-[#1A242D] border border-[#E9E7DF] dark:border-[#273541] hover:text-[#172B3A] hover:border-[#347568] transition-colors flex items-center space-x-1.5 shadow-subtle min-h-[36px]"
              title="Copy page URL"
            >
              {copiedShare ? (
                <>
                  <Check className="w-3.5 h-3.5 text-[#34704F]" />
                  <span className="text-[#34704F] font-semibold">Copied</span>
                </>
              ) : (
                <>
                  <Share2 className="w-3.5 h-3.5" />
                  <span>Share</span>
                </>
              )}
            </button>

            <button
              onClick={() => toggleFavorite(tool.id)}
              className={`w-9 h-9 flex items-center justify-center rounded-lg border shadow-subtle transition-colors min-h-[36px] ${
                favorite
                  ? 'bg-white dark:bg-[#1A242D] border-[#A53D3D] text-[#A53D3D]'
                  : 'bg-white dark:bg-[#1A242D] border-[#E9E7DF] dark:border-[#273541] text-[#52616B] hover:text-[#A53D3D]'
              }`}
              title={favorite ? 'Remove from saved' : 'Save tool'}
              aria-label="Toggle favorite"
            >
              <Heart className={`w-4 h-4 ${favorite ? 'fill-[#A53D3D]' : ''}`} />
            </button>
          </div>
        </div>

        {/* PRIMARY FUNCTIONAL TOOL AREA (Immediate access before long content) */}
        <section aria-label="Tool interface" className="relative my-4">
          {children}
        </section>

        {/* Non-intrusive Ad Slot */}
        <AdSlot />

        {/* DOCUMENTATION, METHODOLOGY, WORKED EXAMPLES & FAQS */}
        <div className="mt-12 grid grid-cols-1 lg:grid-cols-3 gap-8 pt-8 border-t border-[#E9E7DF] dark:border-[#273541]">
          
          {/* Main Informational Content */}
          <div className="lg:col-span-2 space-y-8">
            
            {/* Step-by-step instructions */}
            <div className="bg-white dark:bg-[#1A242D] border border-[#E9E7DF] dark:border-[#273541] rounded-xl p-6 shadow-subtle">
              <div className="flex items-center space-x-2 text-[#172B3A] dark:text-[#F2F4F7] font-bold text-base mb-3">
                <BookOpen className="w-4 h-4 text-[#347568]" />
                <h2>How to Use {tool.name}</h2>
              </div>
              <ol className="list-decimal list-inside space-y-2 text-sm text-[#52616B] dark:text-[#94A3B8] leading-relaxed">
                {instructions && instructions.length > 0 ? (
                  instructions.map((step, idx) => (
                    <li key={idx} className="pl-1">
                      <span className="text-[#172B3A] dark:text-[#F2F4F7] font-medium">{step}</span>
                    </li>
                  ))
                ) : (
                  <>
                    <li>Specify your parameters in the input fields provided.</li>
                    <li>The output recalculates automatically in your browser.</li>
                    <li>Use the copy or reset controls as needed.</li>
                  </>
                )}
              </ol>
            </div>

            {/* Formula, Methodology & Assumptions */}
            {(tool.formula || customFormula || assumptions) && (
              <div className="bg-white dark:bg-[#1A242D] border border-[#E9E7DF] dark:border-[#273541] rounded-xl p-6 shadow-subtle space-y-4">
                <div className="flex items-center space-x-2 text-[#172B3A] dark:text-[#F2F4F7] font-bold text-base">
                  <Layers className="w-4 h-4 text-[#347568]" />
                  <h2>Calculation Methodology</h2>
                </div>

                {customFormula ? (
                  customFormula
                ) : tool.formula ? (
                  <div className="p-3.5 bg-[#F7F6F2] dark:bg-[#121A21] rounded-lg font-mono text-xs sm:text-sm text-[#172B3A] dark:text-[#F2F4F7] border border-[#E9E7DF] dark:border-[#273541] overflow-x-auto">
                    {tool.formula}
                  </div>
                ) : null}

                {/* Practical Example */}
                {tool.example && (
                  <div className="text-xs sm:text-sm text-[#52616B] dark:text-[#94A3B8] leading-relaxed bg-[#F7F6F2]/60 dark:bg-[#121A21]/60 p-3.5 rounded-lg border border-[#E9E7DF] dark:border-[#273541]">
                    <strong className="text-[#172B3A] dark:text-[#F2F4F7]">Worked Example: </strong>
                    {tool.example}
                  </div>
                )}

                {/* Calculation Assumptions */}
                {assumptions && assumptions.length > 0 && (
                  <div className="pt-2 text-xs text-[#52616B] dark:text-[#94A3B8] space-y-1">
                    <strong className="text-[#172B3A] dark:text-[#F2F4F7] block">Important Assumptions:</strong>
                    <ul className="list-disc list-inside space-y-1">
                      {assumptions.map((assump, i) => (
                        <li key={i}>{assump}</li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>
            )}

            {/* Frequently Asked Questions */}
            {tool.faq && tool.faq.length > 0 && (
              <div className="bg-white dark:bg-[#1A242D] border border-[#E9E7DF] dark:border-[#273541] rounded-xl p-6 shadow-subtle">
                <div className="flex items-center space-x-2 text-[#172B3A] dark:text-[#F2F4F7] font-bold text-base mb-4">
                  <HelpCircle className="w-4 h-4 text-[#347568]" />
                  <h2>Frequently Asked Questions</h2>
                </div>
                <div className="space-y-4">
                  {tool.faq.map((item, idx) => (
                    <div key={idx} className="border-b border-[#E9E7DF] dark:border-[#273541] pb-3 last:border-b-0">
                      <h3 className="font-semibold text-sm text-[#172B3A] dark:text-[#F2F4F7] mb-1">
                        {item.q}
                      </h3>
                      <p className="text-xs sm:text-sm text-[#52616B] dark:text-[#94A3B8] leading-relaxed">
                        {item.a}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Sidebar / Related Topical Tools */}
          <div className="space-y-6">
            <div className="bg-white dark:bg-[#1A242D] border border-[#E9E7DF] dark:border-[#273541] rounded-xl p-5 shadow-subtle">
              <h3 className="font-bold text-[#172B3A] dark:text-[#F2F4F7] text-sm mb-1.5">
                Client-Side Processing
              </h3>
              <p className="text-xs text-[#52616B] dark:text-[#94A3B8] leading-relaxed">
                Calculations, formatting, and file resizing are processed directly in your local browser runtime. No financial figures or files are transmitted to remote servers.
              </p>
            </div>

            {/* Topical Internal Linking (Related Tools) */}
            {relatedTools.length > 0 && (
              <div>
                <h3 className="font-bold text-[#172B3A] dark:text-[#F2F4F7] text-sm mb-3">
                  Related Utilities
                </h3>
                <div className="space-y-3">
                  {relatedTools.map((rel) => (
                    <ToolCard key={rel.id} tool={rel} />
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </>
  );
};
