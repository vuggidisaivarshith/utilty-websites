import React, { useState } from 'react';
import { ToolLayout } from '../../components/layout/ToolLayout';
import { getToolById } from '../../registry/tools';
import { Copy, Check } from 'lucide-react';

export const ProductPricingCalculator: React.FC = () => {
  const tool = getToolById('business-pricing-calculator')!;
  const [materialCost, setMaterialCost] = useState<number>(150);
  const [laborCost, setLaborCost] = useState<number>(80);
  const [overheadCost, setOverheadCost] = useState<number>(40);
  const [marginType, setMarginType] = useState<'margin' | 'markup'>('margin');
  const [targetPercentage, setTargetPercentage] = useState<number>(35);
  const [copied, setCopied] = useState(false);

  const unitCost = materialCost + laborCost + overheadCost;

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
        'Add direct labor and fulfillment time costs.',
        'Include allocated overheads (packaging, platform fees, storage).',
        'Choose Profit Margin or Cost Markup to derive your recommended selling price.'
      ]}
      assumptions={[
        'Profit Margin = (Profit / Selling Price) × 100.',
        'Markup = (Profit / Cost of Goods Sold) × 100.'
      ]}
    >
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Cost Inputs */}
        <div className="lg:col-span-7 bg-white dark:bg-[#1A242D] border border-[#E9E7DF] dark:border-[#273541] rounded-xl p-6 shadow-subtle space-y-5">
          <div className="flex items-center justify-between pb-3 border-b border-[#E9E7DF] dark:border-[#273541]">
            <h2 className="text-base font-bold text-[#172B3A] dark:text-[#F2F4F7]">Unit Cost Structure</h2>
            <div className="flex bg-[#F7F6F2] dark:bg-[#121A21] p-1 rounded-lg border border-[#E9E7DF] dark:border-[#273541] text-xs font-semibold">
              <button
                type="button"
                onClick={() => setMarginType('margin')}
                className={`px-3 py-1 rounded transition-colors min-h-[32px] ${marginType === 'margin' ? 'bg-white dark:bg-[#1A242D] text-[#347568] shadow-subtle' : 'text-[#52616B]'}`}
              >
                Profit Margin %
              </button>
              <button
                type="button"
                onClick={() => setMarginType('markup')}
                className={`px-3 py-1 rounded transition-colors min-h-[32px] ${marginType === 'markup' ? 'bg-white dark:bg-[#1A242D] text-[#347568] shadow-subtle' : 'text-[#52616B]'}`}
              >
                Cost Markup %
              </button>
            </div>
          </div>

          <div>
            <label className="block text-sm font-semibold text-[#172B3A] dark:text-[#F2F4F7] mb-2">
              Direct Material Cost (₹)
            </label>
            <input
              type="number"
              min="0"
              value={materialCost}
              onChange={(e) => setMaterialCost(Math.max(0, Number(e.target.value)))}
              className="w-full px-3.5 py-2.5 bg-[#F7F6F2] dark:bg-[#121A21] border border-[#E9E7DF] dark:border-[#273541] rounded-lg text-base font-bold tabular-nums text-[#172B3A] dark:text-[#F2F4F7] focus:outline-none focus:ring-1 focus:ring-[#347568] min-h-[44px]"
            />
          </div>

          <div>
            <label className="block text-sm font-semibold text-[#172B3A] dark:text-[#F2F4F7] mb-2">
              Direct Labor Cost (₹)
            </label>
            <input
              type="number"
              min="0"
              value={laborCost}
              onChange={(e) => setLaborCost(Math.max(0, Number(e.target.value)))}
              className="w-full px-3.5 py-2.5 bg-[#F7F6F2] dark:bg-[#121A21] border border-[#E9E7DF] dark:border-[#273541] rounded-lg text-base font-bold tabular-nums text-[#172B3A] dark:text-[#F2F4F7] focus:outline-none focus:ring-1 focus:ring-[#347568] min-h-[44px]"
            />
          </div>

          <div>
            <label className="block text-sm font-semibold text-[#172B3A] dark:text-[#F2F4F7] mb-2">
              Allocated Overhead & Packaging (₹)
            </label>
            <input
              type="number"
              min="0"
              value={overheadCost}
              onChange={(e) => setOverheadCost(Math.max(0, Number(e.target.value)))}
              className="w-full px-3.5 py-2.5 bg-[#F7F6F2] dark:bg-[#121A21] border border-[#E9E7DF] dark:border-[#273541] rounded-lg text-base font-bold tabular-nums text-[#172B3A] dark:text-[#F2F4F7] focus:outline-none focus:ring-1 focus:ring-[#347568] min-h-[44px]"
            />
          </div>

          <div>
            <div className="flex justify-between items-center mb-2">
              <label className="text-sm font-semibold text-[#172B3A] dark:text-[#F2F4F7]">
                Target {marginType === 'margin' ? 'Profit Margin' : 'Markup'} (%)
              </label>
              <span className="text-sm font-bold text-[#347568] dark:text-[#479585] tabular-nums">
                {targetPercentage}%
              </span>
            </div>
            <input
              type="range"
              min="1"
              max="95"
              value={targetPercentage}
              onChange={(e) => setTargetPercentage(Number(e.target.value))}
              className="w-full h-2 bg-[#E9E7DF] dark:bg-[#273541] rounded appearance-none cursor-pointer accent-[#347568]"
            />
          </div>
        </div>

        {/* Pricing Results */}
        <div className="lg:col-span-5 bg-white dark:bg-[#1A242D] border border-[#E9E7DF] dark:border-[#273541] rounded-xl p-6 shadow-subtle flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between pb-3 border-b border-[#E9E7DF] dark:border-[#273541]">
              <span className="text-xs font-bold uppercase tracking-wider text-[#52616B] dark:text-[#94A3B8]">
                Pricing Strategy
              </span>
              <button
                onClick={handleCopy}
                className="px-2.5 py-1 rounded bg-[#F7F6F2] dark:bg-[#121A21] border border-[#E9E7DF] dark:border-[#273541] hover:border-[#347568] text-xs font-medium text-[#172B3A] dark:text-[#F2F4F7] transition-colors flex items-center space-x-1 min-h-[32px]"
              >
                {copied ? <Check className="w-3.5 h-3.5 text-[#34704F]" /> : <Copy className="w-3.5 h-3.5" />}
                <span>{copied ? 'Copied' : 'Copy'}</span>
              </button>
            </div>

            <div className="mt-4 p-4 rounded-lg bg-[#F7F6F2] dark:bg-[#121A21] border border-[#E9E7DF] dark:border-[#273541]">
              <span className="text-xs text-[#52616B] font-medium block">Recommended Selling Price</span>
              <div className="text-3xl sm:text-4xl font-bold tracking-tight text-[#172B3A] dark:text-[#F2F4F7] tabular-nums mt-0.5">
                ₹{sellingPrice.toFixed(2)}
              </div>
            </div>

            <div className="mt-6 space-y-2.5 pt-4 border-t border-[#E9E7DF] dark:border-[#273541] text-xs sm:text-sm">
              <div className="flex justify-between items-center text-[#52616B] dark:text-[#94A3B8]">
                <span>Unit Cost (COGS):</span>
                <span className="font-semibold text-[#172B3A] dark:text-[#F2F4F7] tabular-nums">₹{unitCost.toFixed(2)}</span>
              </div>

              <div className="flex justify-between items-center text-[#52616B] dark:text-[#94A3B8]">
                <span>Profit Per Unit:</span>
                <span className="font-bold text-[#34704F] tabular-nums">+ ₹{profitPerUnit.toFixed(2)}</span>
              </div>

              <div className="flex justify-between items-center text-[#52616B] dark:text-[#94A3B8]">
                <span>Effective Margin:</span>
                <span className="font-semibold text-[#172B3A] dark:text-[#F2F4F7] tabular-nums">{effectiveMargin.toFixed(1)}%</span>
              </div>

              <div className="flex justify-between items-center text-[#52616B] dark:text-[#94A3B8]">
                <span>Effective Markup:</span>
                <span className="font-semibold text-[#172B3A] dark:text-[#F2F4F7] tabular-nums">{effectiveMarkup.toFixed(1)}%</span>
              </div>
            </div>
          </div>

          <div className="mt-6 pt-3 border-t border-[#E9E7DF] dark:border-[#273541] text-[11px] text-[#52616B] text-center">
            Standard commercial cost-plus pricing formulas.
          </div>
        </div>
      </div>
    </ToolLayout>
  );
};
