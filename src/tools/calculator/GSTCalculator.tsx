import React, { useState } from 'react';
import { ToolLayout } from '../../components/layout/ToolLayout';
import { getToolById } from '../../registry/tools';
import { Copy, Check, Percent, ArrowRightLeft } from 'lucide-react';

export const GSTCalculator: React.FC = () => {
  const tool = getToolById('gst-calculator')!;
  const [amount, setAmount] = useState<number>(10000);
  const [gstRate, setGstRate] = useState<number>(18);
  const [calcType, setCalcType] = useState<'exclusive' | 'inclusive'>('exclusive'); // exclusive = Add GST, inclusive = Remove GST
  const [taxSplit, setTaxSplit] = useState<'intra' | 'inter'>('intra'); // intra = CGST+SGST, inter = IGST
  const [copied, setCopied] = useState(false);

  const predefinedRates = [5, 12, 18, 28];

  // Exclusive (Adding GST):
  // GST Amount = (Original Cost × GST Rate) / 100
  // Net Price = Original Cost + GST Amount
  // Inclusive (Removing GST):
  // Original Cost = (Price including GST × 100) / (100 + GST Rate)
  // GST Amount = Price including GST - Original Cost

  let originalCost = 0;
  let gstAmount = 0;
  let finalPrice = 0;

  if (calcType === 'exclusive') {
    originalCost = amount;
    gstAmount = (amount * gstRate) / 100;
    finalPrice = originalCost + gstAmount;
  } else {
    finalPrice = amount;
    originalCost = (amount * 100) / (100 + gstRate);
    gstAmount = finalPrice - originalCost;
  }

  const cgstAmount = taxSplit === 'intra' ? gstAmount / 2 : 0;
  const sgstAmount = taxSplit === 'intra' ? gstAmount / 2 : 0;
  const igstAmount = taxSplit === 'inter' ? gstAmount : 0;

  const handleReset = () => {
    setAmount(10000);
    setGstRate(18);
    setCalcType('exclusive');
    setTaxSplit('intra');
  };

  const handleCopy = () => {
    const text = `Base Amount: ₹${originalCost.toFixed(2)}\nGST Rate: ${gstRate}%\nTotal GST: ₹${gstAmount.toFixed(2)}${taxSplit === 'intra' ? `\nCGST (${gstRate / 2}%): ₹${cgstAmount.toFixed(2)}\nSGST (${gstRate / 2}%): ₹${sgstAmount.toFixed(2)}` : `\nIGST (${gstRate}%): ₹${igstAmount.toFixed(2)}`}\nTotal Price: ₹${finalPrice.toFixed(2)}`;
    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <ToolLayout
      tool={tool}
      onReset={handleReset}
      instructions={[
        'Choose whether to Add GST (exclusive) or Remove GST (inclusive).',
        'Enter the initial monetary amount.',
        'Select a standard tax slab (5%, 12%, 18%, 28%) or type a custom percentage.',
        'Toggle between Intra-State (CGST + SGST) and Inter-State (IGST) to see the statutory breakdown.'
      ]}
    >
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Controls */}
        <div className="lg:col-span-7 bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 rounded-3xl p-6 sm:p-8 shadow-subtle space-y-6">
          <div className="flex items-center justify-between pb-4 border-b border-slate-100 dark:border-slate-800">
            <h2 className="text-lg font-bold text-slate-900 dark:text-white">Tax Parameters</h2>
            {/* Mode switcher: Exclusive vs Inclusive */}
            <div className="flex bg-slate-100 dark:bg-slate-800 p-1 rounded-xl text-xs font-semibold">
              <button
                onClick={() => setCalcType('exclusive')}
                className={`px-3 py-1.5 rounded-lg transition-colors ${
                  calcType === 'exclusive'
                    ? 'bg-blue-600 text-white shadow-xs'
                    : 'text-slate-600 dark:text-slate-400 hover:text-slate-900'
                }`}
              >
                Add GST (Exclusive)
              </button>
              <button
                onClick={() => setCalcType('inclusive')}
                className={`px-3 py-1.5 rounded-lg transition-colors ${
                  calcType === 'inclusive'
                    ? 'bg-blue-600 text-white shadow-xs'
                    : 'text-slate-600 dark:text-slate-400 hover:text-slate-900'
                }`}
              >
                Remove GST (Inclusive)
              </button>
            </div>
          </div>

          {/* Amount input */}
          <div>
            <label className="block text-sm font-semibold text-slate-700 dark:text-slate-300 mb-2">
              {calcType === 'exclusive' ? 'Base / Net Amount (₹)' : 'Total Gross Amount with GST (₹)'}
            </label>
            <div className="relative">
              <span className="absolute left-4 top-3.5 text-base font-bold text-slate-400">₹</span>
              <input
                type="number"
                min="0"
                step="any"
                value={amount}
                onChange={(e) => setAmount(Math.max(0, Number(e.target.value)))}
                className="w-full pl-9 pr-4 py-3 bg-slate-50 dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700 rounded-2xl text-lg font-bold text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>
          </div>

          {/* GST Slabs */}
          <div>
            <label className="block text-sm font-semibold text-slate-700 dark:text-slate-300 mb-2">
              Select GST Rate (%)
            </label>
            <div className="grid grid-cols-4 gap-2 mb-3">
              {predefinedRates.map((rate) => (
                <button
                  key={rate}
                  type="button"
                  onClick={() => setGstRate(rate)}
                  className={`py-2.5 rounded-xl text-sm font-bold border transition-all ${
                    gstRate === rate
                      ? 'bg-blue-50 dark:bg-blue-950/60 border-blue-500 text-blue-600 dark:text-blue-400 ring-2 ring-blue-500/20'
                      : 'border-slate-200 dark:border-slate-700 hover:border-slate-300 dark:hover:border-slate-600 text-slate-700 dark:text-slate-300'
                  }`}
                >
                  {rate}%
                </button>
              ))}
            </div>

            <div className="flex items-center space-x-2">
              <span className="text-xs text-slate-500 dark:text-slate-400">Or custom rate:</span>
              <div className="flex items-center space-x-1 border border-slate-200 dark:border-slate-700 rounded-xl px-3 py-1 bg-slate-50 dark:bg-slate-800">
                <input
                  type="number"
                  min="0"
                  max="100"
                  step="0.1"
                  value={gstRate}
                  onChange={(e) => setGstRate(Math.max(0, Number(e.target.value)))}
                  className="w-16 text-right bg-transparent text-sm font-bold text-slate-900 dark:text-white focus:outline-none"
                />
                <span className="text-sm font-bold text-slate-400">%</span>
              </div>
            </div>
          </div>

          {/* Transaction Type */}
          <div>
            <label className="block text-sm font-semibold text-slate-700 dark:text-slate-300 mb-2">
              Transaction Destination
            </label>
            <div className="grid grid-cols-2 gap-3">
              <button
                type="button"
                onClick={() => setTaxSplit('intra')}
                className={`p-3 rounded-2xl border text-left transition-all ${
                  taxSplit === 'intra'
                    ? 'border-blue-500 bg-blue-50/50 dark:bg-blue-950/40 text-blue-900 dark:text-blue-200 ring-2 ring-blue-500/20'
                    : 'border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300'
                }`}
              >
                <div className="font-semibold text-xs sm:text-sm">Intra-State</div>
                <div className="text-[11px] text-slate-400 mt-0.5">Split as CGST + SGST</div>
              </button>

              <button
                type="button"
                onClick={() => setTaxSplit('inter')}
                className={`p-3 rounded-2xl border text-left transition-all ${
                  taxSplit === 'inter'
                    ? 'border-blue-500 bg-blue-50/50 dark:bg-blue-950/40 text-blue-900 dark:text-blue-200 ring-2 ring-blue-500/20'
                    : 'border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300'
                }`}
              >
                <div className="font-semibold text-xs sm:text-sm">Inter-State</div>
                <div className="text-[11px] text-slate-400 mt-0.5">Applied as IGST</div>
              </button>
            </div>
          </div>
        </div>

        {/* Output Panel */}
        <div className="lg:col-span-5 bg-gradient-to-br from-indigo-700 via-blue-800 to-slate-900 rounded-3xl p-6 sm:p-8 text-white shadow-xl flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between pb-4 border-b border-indigo-500/40">
              <span className="text-xs font-semibold uppercase tracking-wider text-indigo-200">
                GST Tax Summary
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
              <span className="text-xs text-indigo-200 font-medium">
                {calcType === 'exclusive' ? 'Total Payable (Price + GST)' : 'Net Base Price (Excluding GST)'}
              </span>
              <div className="text-3xl sm:text-4xl font-extrabold tracking-tight mt-1 text-white">
                ₹{finalPrice.toLocaleString('en-IN', { maximumFractionDigits: 2, minimumFractionDigits: 2 })}
              </div>
            </div>

            <div className="mt-8 space-y-3.5 pt-6 border-t border-indigo-500/40 text-xs sm:text-sm">
              <div className="flex justify-between items-center text-indigo-100">
                <span>Original Base Amount:</span>
                <span className="font-semibold text-white">
                  ₹{originalCost.toLocaleString('en-IN', { maximumFractionDigits: 2, minimumFractionDigits: 2 })}
                </span>
              </div>

              <div className="flex justify-between items-center text-indigo-100">
                <span>Total GST ({gstRate}%):</span>
                <span className="font-bold text-amber-300">
                  + ₹{gstAmount.toLocaleString('en-IN', { maximumFractionDigits: 2, minimumFractionDigits: 2 })}
                </span>
              </div>

              {taxSplit === 'intra' ? (
                <>
                  <div className="flex justify-between items-center text-indigo-200 pl-3 border-l-2 border-indigo-400 text-xs">
                    <span>CGST ({gstRate / 2}%):</span>
                    <span>₹{cgstAmount.toLocaleString('en-IN', { maximumFractionDigits: 2, minimumFractionDigits: 2 })}</span>
                  </div>
                  <div className="flex justify-between items-center text-indigo-200 pl-3 border-l-2 border-indigo-400 text-xs">
                    <span>SGST ({gstRate / 2}%):</span>
                    <span>₹{sgstAmount.toLocaleString('en-IN', { maximumFractionDigits: 2, minimumFractionDigits: 2 })}</span>
                  </div>
                </>
              ) : (
                <div className="flex justify-between items-center text-indigo-200 pl-3 border-l-2 border-indigo-400 text-xs">
                  <span>IGST ({gstRate}%):</span>
                  <span>₹{igstAmount.toLocaleString('en-IN', { maximumFractionDigits: 2, minimumFractionDigits: 2 })}</span>
                </div>
              )}

              <div className="flex justify-between items-center text-indigo-100 pt-3 border-t border-indigo-500/30 font-bold text-sm sm:text-base">
                <span>Total Gross Amount:</span>
                <span className="text-white">
                  ₹{finalPrice.toLocaleString('en-IN', { maximumFractionDigits: 2, minimumFractionDigits: 2 })}
                </span>
              </div>
            </div>
          </div>

          <div className="mt-6 pt-4 border-t border-indigo-500/30 text-[11px] text-indigo-200/70 text-center">
            Calculations reflect official Indian GST rules under CGST Act Section 15.
          </div>
        </div>
      </div>
    </ToolLayout>
  );
};
