import React, { useState } from 'react';
import { ToolLayout } from '../../components/layout/ToolLayout';
import { getToolById } from '../../registry/tools';
import { Copy, Check, DollarSign } from 'lucide-react';

export const ProductPricingCalculator: React.FC = () => {
  const tool = getToolById('business-pricing-calculator')!;
  const [materialCost, setMaterialCost] = useState<number>(150);
  const [laborCost, setLaborCost] = useState<number>(80);
  const [overheadCost, setOverheadCost] = useState<number>(40);
  const [marginType, setMarginType] = useState<'margin' | 'markup'>('margin');
  const [targetPercentage, setTargetPercentage] = useState<number>(35);
  const [copied, setCopied] = useState(false);

  // Total Unit Cost (COGS)
  const unitCost = materialCost + laborCost + overheadCost;

  // Margin vs Markup:
  // Margin: Profit / Selling Price => Selling Price = Cost / (1 - Margin/100)
  // Markup: Profit / Cost => Selling Price = Cost * (1 + Markup/100)
  let sellingPrice = 0;
  let profitPerUnit = 0;

  if (marginType === 'margin') {
    const marginDecimal = targetPercentage / 100;
    sellingPrice = marginDecimal < 1 ? unitCost / (1 - marginDecimal) : unitCost;
    profitPerUnit = sellingPrice - unitCost;
  } else {
    sellingPrice = unitCost * (1 + targetPercentage / 100);
    profitPerUnit = sellingPrice - unitCost;
  }

  const effectiveMargin = sellingPrice > 0 ? (profitPerUnit / sellingPrice) * 100 : 0;
  const effectiveMarkup = unitCost > 0 ? (profitPerUnit / unitCost) * 100 : 0;

  const handleReset = () => {
    setMaterialCost(150);
    setLaborCost(80);
    setOverheadCost(40);
    setMarginType('margin');
    setTargetPercentage(35);
  };

  const handleCopy = () => {
    const text = `Unit Cost (COGS): ₹${unitCost.toFixed(2)}\nTarget ${marginType.toUpperCase()}: ${targetPercentage}%\nSuggested Selling Price: ₹${sellingPrice.toFixed(2)}\nProfit Per Unit: ₹${profitPerUnit.toFixed(2)}`;
    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <ToolLayout
      tool={tool}
      onReset={handleReset}
      instructions={[
        'Enter direct raw material costs per unit.',
        'Add direct labor and manufacturing/fulfillment time cost.',
        'Include allocated overheads (utilities, packaging, platform fees).',
        'Choose Profit Margin or Cost Markup to derive your recommended selling price.'
      ]}
    >
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Cost Inputs */}
        <div className="lg:col-span-7 bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 rounded-3xl p-6 sm:p-8 shadow-subtle space-y-6">
          <div className="flex items-center justify-between pb-3 border-b border-slate-100 dark:border-slate-800">
            <h2 className="text-lg font-bold text-slate-900 dark:text-white">Cost Breakdown (Per Unit)</h2>
            <div className="flex bg-slate-100 dark:bg-slate-800 p-1 rounded-xl text-xs font-semibold">
              <button
                type="button"
                onClick={() => setMarginType('margin')}
                className={`px-3 py-1.5 rounded-lg transition-colors ${marginType === 'margin' ? 'bg-indigo-600 text-white' : 'text-slate-500'}`}
              >
                Profit Margin %
              </button>
              <button
                type="button"
                onClick={() => setMarginType('markup')}
                className={`px-3 py-1.5 rounded-lg transition-colors ${marginType === 'markup' ? 'bg-indigo-600 text-white' : 'text-slate-500'}`}
              >
                Cost Markup %
              </button>
            </div>
          </div>

          <div>
            <label className="block text-sm font-semibold text-slate-700 dark:text-slate-300 mb-2">
              Direct Material Cost (₹)
            </label>
            <input
              type="number"
              min="0"
              value={materialCost}
              onChange={(e) => setMaterialCost(Math.max(0, Number(e.target.value)))}
              className="w-full px-4 py-3 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-2xl text-base font-bold text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-indigo-500"
            />
          </div>

          <div>
            <label className="block text-sm font-semibold text-slate-700 dark:text-slate-300 mb-2">
              Direct Labor Cost (₹)
            </label>
            <input
              type="number"
              min="0"
              value={laborCost}
              onChange={(e) => setLaborCost(Math.max(0, Number(e.target.value)))}
              className="w-full px-4 py-3 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-2xl text-base font-bold text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-indigo-500"
            />
          </div>

          <div>
            <label className="block text-sm font-semibold text-slate-700 dark:text-slate-300 mb-2">
              Allocated Overhead & Packaging (₹)
            </label>
            <input
              type="number"
              min="0"
              value={overheadCost}
              onChange={(e) => setOverheadCost(Math.max(0, Number(e.target.value)))}
              className="w-full px-4 py-3 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-2xl text-base font-bold text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-indigo-500"
            />
          </div>

          <div>
            <div className="flex justify-between items-center mb-2">
              <label className="text-sm font-semibold text-slate-700 dark:text-slate-300">
                Target {marginType === 'margin' ? 'Profit Margin' : 'Markup'} (%)
              </label>
              <span className="text-sm font-bold text-indigo-600 dark:text-indigo-400">
                {targetPercentage}%
              </span>
            </div>
            <input
              type="range"
              min="1"
              max="95"
              value={targetPercentage}
              onChange={(e) => setTargetPercentage(Number(e.target.value))}
              className="w-full h-2 bg-slate-200 dark:bg-slate-700 rounded-lg appearance-none cursor-pointer accent-indigo-600"
            />
          </div>
        </div>

        {/* Pricing Results */}
        <div className="lg:col-span-5 bg-gradient-to-br from-indigo-700 via-blue-800 to-slate-900 rounded-3xl p-6 sm:p-8 text-white shadow-xl flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between pb-4 border-b border-indigo-500/40">
              <span className="text-xs font-semibold uppercase tracking-wider text-indigo-200">
                Pricing Strategy
              </span>
              <button
                onClick={handleCopy}
                className="px-2.5 py-1 rounded-lg bg-indigo-500/30 hover:bg-indigo-500/50 text-xs font-medium text-white transition-colors flex items-center space-x-1"
              >
                {copied ? <Check className="w-3.5 h-3.5 text-emerald-300" /> : <Copy className="w-3.5 h-3.5" />}
                <span>{copied ? 'Copied' : 'Copy'}</span>
              </button>
            </div>

            <div className="mt-6">
              <span className="text-xs text-indigo-200 font-medium">Recommended Selling Price</span>
              <div className="text-4xl sm:text-5xl font-black tracking-tight mt-1 text-white">
                ₹{sellingPrice.toFixed(2)}
              </div>
            </div>

            <div className="mt-8 space-y-3.5 pt-6 border-t border-indigo-500/40 text-xs sm:text-sm">
              <div className="flex justify-between items-center text-indigo-100">
                <span>Unit Cost (COGS):</span>
                <span className="font-semibold text-white">₹{unitCost.toFixed(2)}</span>
              </div>

              <div className="flex justify-between items-center text-indigo-100">
                <span>Profit Per Unit:</span>
                <span className="font-bold text-emerald-300">+ ₹{profitPerUnit.toFixed(2)}</span>
              </div>

              <div className="flex justify-between items-center text-indigo-100">
                <span>Effective Profit Margin:</span>
                <span className="font-semibold text-white">{effectiveMargin.toFixed(1)}%</span>
              </div>

              <div className="flex justify-between items-center text-indigo-100">
                <span>Effective Cost Markup:</span>
                <span className="font-semibold text-white">{effectiveMarkup.toFixed(1)}%</span>
              </div>
            </div>
          </div>

          <div className="mt-6 pt-4 border-t border-indigo-500/30 text-[11px] text-indigo-200/70 text-center">
            Ensure sufficient margin to cover distribution and unexpected return allowances.
          </div>
        </div>
      </div>
    </ToolLayout>
  );
};
