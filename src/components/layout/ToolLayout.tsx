import React, { useState } from 'react';
import { Heart, Share2, RotateCcw, Check, HelpCircle, BookOpen, Layers } from 'lucide-react';
import { ToolItem } from '../../types/tool';
import { Breadcrumbs } from '../common/Breadcrumbs';
import { DynamicIcon } from '../common/DynamicIcon';
import { AdSlot } from '../common/AdSlot';
import { ToolCard } from '../common/ToolCard';
import { getRelatedTools } from '../../registry/tools';
import { useFavorites } from '../../context/FavoritesContext';
import { SEOHead } from '../common/SEOHead';

interface ToolLayoutProps {
  tool: ToolItem;
  children: React.ReactNode;
  onReset?: () => void;
  instructions?: string[];
  customFormula?: React.ReactNode;
}

export const ToolLayout: React.FC<ToolLayoutProps> = ({
  tool,
  children,
  onReset,
  instructions,
  customFormula
}) => {
  const { isFavorite, toggleFavorite } = useFavorites();
  const [copiedShare, setCopiedShare] = useState(false);
  const favorite = isFavorite(tool.id);
  const relatedTools = getRelatedTools(tool, 4);

  const handleShare = () => {
    navigator.clipboard.writeText(window.location.href);
    setCopiedShare(true);
    setTimeout(() => setCopiedShare(false), 2000);
  };

  const breadcrumbs = [
    { label: tool.category.charAt(0).toUpperCase() + tool.category.slice(1).replace('-', ' '), path: `/${tool.category}` },
    { label: tool.name }
  ];

  return (
    <>
      <SEOHead
        title={tool.name}
        description={tool.description}
        canonicalPath={tool.path}
        jsonLd={{
          '@context': 'https://schema.org',
          '@type': 'SoftwareApplication',
          name: tool.name,
          operatingSystem: 'Any',
          applicationCategory: 'UtilityApplication',
          description: tool.description,
          offers: {
            '@type': 'Offer',
            price: '0.00',
            priceCurrency: 'USD'
          }
        }}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 sm:py-8">
        {/* Breadcrumb Navigation */}
        <Breadcrumbs items={breadcrumbs} />

        {/* Tool Header */}
        <div className="mt-3 mb-8 bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 rounded-3xl p-6 sm:p-8 shadow-subtle flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="flex items-start space-x-4">
            <div className="w-14 h-14 rounded-2xl bg-gradient-to-tr from-blue-600 to-indigo-600 text-white flex items-center justify-center flex-shrink-0 shadow-md shadow-blue-500/20">
              <DynamicIcon name={tool.iconName} className="w-7 h-7" />
            </div>
            <div>
              <div className="flex items-center space-x-2">
                <span className="text-xs font-semibold px-2.5 py-0.5 rounded-full bg-blue-50 dark:bg-blue-950/60 text-blue-600 dark:text-blue-400 border border-blue-200/60 dark:border-blue-900">
                  {tool.subcategory}
                </span>
                <span className="text-xs text-slate-400">100% Free · Client-Side</span>
              </div>
              <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white mt-1.5 tracking-tight">
                {tool.name}
              </h1>
              <p className="mt-2 text-sm sm:text-base text-slate-600 dark:text-slate-400 max-w-3xl leading-relaxed">
                {tool.description}
              </p>
            </div>
          </div>

          {/* Action buttons */}
          <div className="flex items-center space-x-2 self-start md:self-center flex-shrink-0">
            {onReset && (
              <button
                onClick={onReset}
                className="px-3.5 py-2 rounded-xl text-xs font-medium text-slate-600 dark:text-slate-300 bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 transition-colors flex items-center space-x-1.5"
                title="Reset fields to default"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                <span>Reset</span>
              </button>
            )}

            <button
              onClick={handleShare}
              className="px-3.5 py-2 rounded-xl text-xs font-medium text-slate-600 dark:text-slate-300 bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 transition-colors flex items-center space-x-1.5"
              title="Copy share link"
            >
              {copiedShare ? (
                <>
                  <Check className="w-3.5 h-3.5 text-emerald-500" />
                  <span className="text-emerald-600">Copied!</span>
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
              className={`p-2 rounded-xl border transition-colors ${
                favorite
                  ? 'bg-rose-50 border-rose-200 text-rose-500 dark:bg-rose-950/40 dark:border-rose-900'
                  : 'bg-slate-100 border-transparent text-slate-500 hover:text-rose-500 dark:bg-slate-800 dark:text-slate-400'
              }`}
              title={favorite ? 'Remove from favorites' : 'Add to favorites'}
            >
              <Heart className={`w-4 h-4 ${favorite ? 'fill-rose-500' : ''}`} />
            </button>
          </div>
        </div>

        {/* Primary Interactive Tool Area */}
        <div className="relative">{children}</div>

        {/* Top/Mid Ad Slot (Non-obstructive) */}
        <AdSlot />

        {/* Documentation, Formulas, How-to, & Educational Content */}
        <div className="mt-12 grid grid-cols-1 lg:grid-cols-3 gap-8">
          
          {/* Instructions & Formula */}
          <div className="lg:col-span-2 space-y-8">
            {/* Step-by-step instructions */}
            <div className="bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 rounded-2xl p-6 sm:p-8 shadow-subtle">
              <div className="flex items-center space-x-2.5 text-slate-900 dark:text-white font-bold text-lg mb-4">
                <BookOpen className="w-5 h-5 text-blue-600" />
                <h2>How to Use {tool.name}</h2>
              </div>
              <ol className="list-decimal list-inside space-y-3 text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                {instructions && instructions.length > 0 ? (
                  instructions.map((step, idx) => (
                    <li key={idx} className="pl-1">
                      <span className="font-medium text-slate-800 dark:text-slate-200">{step}</span>
                    </li>
                  ))
                ) : (
                  <>
                    <li>Enter or select your desired parameters in the input form on the left.</li>
                    <li>The output and visualization update dynamically in real time without refreshing.</li>
                    <li>Use the copy or export buttons to easily save or share your results.</li>
                  </>
                )}
              </ol>
            </div>

            {/* Formula / Methodology */}
            {(tool.formula || customFormula) && (
              <div className="bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 rounded-2xl p-6 sm:p-8 shadow-subtle">
                <div className="flex items-center space-x-2.5 text-slate-900 dark:text-white font-bold text-lg mb-4">
                  <Layers className="w-5 h-5 text-indigo-600" />
                  <h2>Calculation Formula & Methodology</h2>
                </div>
                {customFormula ? (
                  customFormula
                ) : (
                  <div>
                    <div className="p-4 bg-slate-50 dark:bg-slate-800/80 rounded-xl font-mono text-sm text-blue-700 dark:text-blue-300 border border-slate-200 dark:border-slate-700 overflow-x-auto">
                      {tool.formula}
                    </div>
                    {tool.example && (
                      <div className="mt-4 text-xs sm:text-sm text-slate-600 dark:text-slate-400">
                        <strong className="text-slate-800 dark:text-slate-200">Practical Example: </strong>
                        {tool.example}
                      </div>
                    )}
                  </div>
                )}
              </div>
            )}

            {/* FAQs */}
            {tool.faq && tool.faq.length > 0 && (
              <div className="bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 rounded-2xl p-6 sm:p-8 shadow-subtle">
                <div className="flex items-center space-x-2.5 text-slate-900 dark:text-white font-bold text-lg mb-4">
                  <HelpCircle className="w-5 h-5 text-emerald-600" />
                  <h2>Frequently Asked Questions</h2>
                </div>
                <div className="space-y-4">
                  {tool.faq.map((item, idx) => (
                    <div key={idx} className="border-b border-slate-100 dark:border-slate-800/80 pb-3 last:border-b-0">
                      <h3 className="font-semibold text-sm text-slate-900 dark:text-slate-100 mb-1">
                        {item.q}
                      </h3>
                      <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 leading-relaxed">
                        {item.a}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Sidebar / Related Tools & Privacy info */}
          <div className="space-y-6">
            <div className="bg-gradient-to-br from-blue-50 to-indigo-50 dark:from-slate-900 dark:to-slate-800/60 border border-blue-100 dark:border-slate-800 rounded-2xl p-6">
              <h3 className="font-bold text-slate-900 dark:text-white text-base mb-2">
                Fast & 100% Private
              </h3>
              <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
                Calculations and file transformations are processed locally in your browser. No files, calculations, or financial figures are sent to any server.
              </p>
            </div>

            {/* Related Tools */}
            {relatedTools.length > 0 && (
              <div>
                <h3 className="font-bold text-slate-900 dark:text-white text-base mb-3">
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
