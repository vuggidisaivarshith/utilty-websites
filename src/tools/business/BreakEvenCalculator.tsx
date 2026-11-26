import React, { useState, useId } from 'react';
import { ToolLayout } from '../../components/layout/ToolLayout';
import { getToolById } from '../../registry/tools';
import { Copy, Check } from 'lucide-react';

export const BreakEvenCalculator: React.FC = () => {
  const tool = getToolById('break-even-calculator')!;
  const [fixedCosts, setFixedCosts] = useState<number>(15000);
  const [variableCost, setVariableCost] = useState<number>(25);
  const [sellingPrice, setSellingPrice] = useState<number>(60);
  const [currency, setCurrency] = useState<string>('$');
  const [copied, setCopied] = useState(false);

  const fixedId = useId();
  const varId = useId();
  const sellId = useId();

  const contributionMargin = sellingPrice - variableCost;
  const isProfitablePerUnit = contributionMargin > 0;
  const breakEvenUnits = isProfitablePerUnit ? Math.ceil(fixedCosts / contributionMargin) : 0;
  const breakEvenRevenue = breakEvenUnits * sellingPrice;
  const marginRatio = sellingPrice > 0 ? (contributionMargin / sellingPrice) * 100 : 0;

  const handleReset = () => {
    setFixedCosts(15000);
    setVariableCost(25);
    setSellingPrice(60);
  };

  const handleCopy = () => {
    const text = `Fixed Costs: ${currency}${fixedCosts.toLocaleString()}\nUnit Contribution Margin: ${currency}${contributionMargin.toFixed(2)}\nBreak-Even Point: ${breakEvenUnits.toLocaleString()} units\nBreak-Even Revenue: ${currency}${breakEvenRevenue.toLocaleString()}`;
    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <ToolLayout
      tool={tool}
      onReset={handleReset}
      instructions={[
        'Enter your total monthly or project Fixed Costs (rent, salaries, software, overhead).',
        'Enter the Variable Cost per unit (materials, packaging, transaction fees).',
        'Enter the Selling Price per unit.',
        'View the exact number of units and total revenue needed to break even.'
      ]}
    >
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        <div className="lg:col-span-6 bg-white dark:bg-[#1A242D] border border-[#E9E7DF] dark:border-[#273541] rounded-xl p-6 sm:p-8 shadow-subtle space-y-6">
          <div className="flex items-center justify-between pb-4 border-b border-[#E9E7DF] dark:border-[#273541]">
            <h2 className="text-base font-bold text-[#172B3A] dark:text-[#F2F4F7]">Cost & Price Structure</h2>
            <div className="flex bg-[#F7F6F2] dark:bg-[#121A21] p-1 rounded-lg border border-[#E9E7DF] dark:border-[#273541] text-xs font-semibold">
              {['$', '₹', '€', '£'].map((sym) => (
                <button
                  key={sym}
                  type="button"
                  onClick={() => setCurrency(sym)}
                  className={`px-2.5 py-1 rounded transition-colors min-h-[32px] ${
                    currency === sym ? 'bg-[#347568] text-white' : 'text-[#52616B] dark:text-[#94A3B8]'
                  }`}
                >
                  {sym}
                </button>
              ))}
            </div>
          </div>

          <div>
            <label htmlFor={fixedId} className="block text-sm font-semibold text-[#172B3A] dark:text-[#F2F4F7] mb-2">
              Total Fixed Costs ({currency})
            </label>
            <input
              id={fixedId}
              type="number"
              min="0"
              step="100"
              value={fixedCosts}
              onChange={(e) => setFixedCosts(Math.max(0, Number(e.target.value)))}
              className="w-full bg-[#F7F6F2] dark:bg-[#121A21] border border-[#E9E7DF] dark:border-[#273541] rounded-lg px-4 py-2.5 text-base font-bold text-[#172B3A] dark:text-[#F2F4F7] tabular-nums focus:outline-none focus:border-[#347568] min-h-[44px]"
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label htmlFor={varId} className="block text-sm font-semibold text-[#172B3A] dark:text-[#F2F4F7] mb-2">
                Variable Cost / Unit ({currency})
              </label>
              <input
                id={varId}
                type="number"
                min="0"
                step="1"
                value={variableCost}
                onChange={(e) => setVariableCost(Math.max(0, Number(e.target.value)))}
                className="w-full bg-[#F7F6F2] dark:bg-[#121A21] border border-[#E9E7DF] dark:border-[#273541] rounded-lg px-4 py-2.5 text-sm font-bold text-[#172B3A] dark:text-[#F2F4F7] tabular-nums focus:outline-none focus:border-[#347568] min-h-[44px]"
              />
            </div>

            <div>
              <label htmlFor={sellId} className="block text-sm font-semibold text-[#172B3A] dark:text-[#F2F4F7] mb-2">
                Selling Price / Unit ({currency})
              </label>
              <input
                id={sellId}
                type="number"
                min="0"
                step="1"
                value={sellingPrice}
                onChange={(e) => setSellingPrice(Math.max(0, Number(e.target.value)))}
                className="w-full bg-[#F7F6F2] dark:bg-[#121A21] border border-[#E9E7DF] dark:border-[#273541] rounded-lg px-4 py-2.5 text-sm font-bold text-[#172B3A] dark:text-[#F2F4F7] tabular-nums focus:outline-none focus:border-[#347568] min-h-[44px]"
              />
            </div>
          </div>
        </div>

        <div className="lg:col-span-6 bg-white dark:bg-[#1A242D] border border-[#E9E7DF] dark:border-[#273541] rounded-xl p-6 sm:p-8 shadow-subtle flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between pb-3 border-b border-[#E9E7DF] dark:border-[#273541]">
              <span className="text-xs font-bold uppercase tracking-wider text-[#52616B] dark:text-[#94A3B8]">
                Break-Even Analysis
              </span>
              <button
                onClick={handleCopy}
                className="px-2.5 py-1 rounded bg-[#F7F6F2] dark:bg-[#121A21] border border-[#E9E7DF] dark:border-[#273541] hover:border-[#347568] text-xs font-medium text-[#172B3A] dark:text-[#F2F4F7] transition-colors flex items-center space-x-1 min-h-[32px]"
              >
                {copied ? <Check className="w-3.5 h-3.5 text-[#34704F]" /> : <Copy className="w-3.5 h-3.5" />}
                <span>{copied ? 'Copied' : 'Copy'}</span>
              </button>
            </div>

            {!isProfitablePerUnit ? (
              <div className="mt-4 p-4 rounded-lg bg-[#A53D3D]/10 border border-[#A53D3D]/30 text-[#A53D3D] text-sm font-semibold">
                Selling price per unit must be greater than variable cost per unit to achieve break-even.
              </div>
            ) : (
              <>
                <div className="mt-4 p-4 rounded-lg bg-[#F7F6F2] dark:bg-[#121A21] border border-[#E9E7DF] dark:border-[#273541]">
                  <span className="text-xs text-[#52616B] dark:text-[#94A3B8] font-medium block">
                    Break-Even Sales Volume
                  </span>
                  <div className="text-3xl sm:text-4xl font-bold tracking-tight text-[#172B3A] dark:text-[#F2F4F7] tabular-nums mt-1">
                    {breakEvenUnits.toLocaleString()} Units
                  </div>
                  <p className="text-xs text-[#52616B] dark:text-[#94A3B8] mt-1 tabular-nums">
                    Required Revenue: {currency}{breakEvenRevenue.toLocaleString()}
                  </p>
                </div>

                <div className="mt-6 space-y-2.5 pt-4 border-t border-[#E9E7DF] dark:border-[#273541] text-xs sm:text-sm">
                  <div className="flex justify-between items-center text-[#52616B] dark:text-[#94A3B8]">
                    <span>Contribution Margin per Unit</span>
                    <span className="font-semibold text-[#347568] dark:text-[#479585] tabular-nums">
                      {currency}{contributionMargin.toFixed(2)}
                    </span>
                  </div>
                  <div className="flex justify-between items-center text-[#52616B] dark:text-[#94A3B8]">
                    <span>Contribution Margin Ratio</span>
                    <span className="font-semibold text-[#172B3A] dark:text-[#F2F4F7] tabular-nums">
                      {marginRatio.toFixed(1)}%
                    </span>
                  </div>
                </div>
              </>
            )}
          </div>
        </div>
      </div>
    </ToolLayout>
  );
};
