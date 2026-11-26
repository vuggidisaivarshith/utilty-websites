import React, { useState } from 'react';
import { ToolLayout } from '../../components/layout/ToolLayout';
import { getToolById } from '../../registry/tools';
import { Copy, Check } from 'lucide-react';

export const GSTCalculator: React.FC = () => {
  const tool = getToolById('gst-calculator')!;
  const [amount, setAmount] = useState<number>(10000);
  const [gstRate, setGstRate] = useState<number>(18);
  const [calcType, setCalcType] = useState<'exclusive' | 'inclusive'>('exclusive'); // exclusive = Add GST, inclusive = Remove GST
  const [taxSplit, setTaxSplit] = useState<'intra' | 'inter'>('intra'); // intra = CGST+SGST, inter = IGST
  const [copied, setCopied] = useState(false);

  const predefinedRates = [5, 12, 18, 28];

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
        'Select whether to Add GST (exclusive calculation) or Remove GST (inclusive calculation).',
        'Enter the monetary amount in rupees.',
        'Choose a standard statutory slab (5%, 12%, 18%, 28%) or type a custom percentage.',
        'Toggle between Intra-State (CGST + SGST) and Inter-State (IGST) for invoice breakdown.'
      ]}
      assumptions={[
        'Intra-state transactions split the tax liability equally between Central GST (CGST) and State GST (SGST).',
        'Inter-state transactions apply Integrated GST (IGST) in full.',
        'Calculations conform to Section 15 of the Central Goods and Services Tax Act.'
      ]}
    >
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Controls Form */}
        <div className="lg:col-span-7 bg-white dark:bg-[#1A242D] border border-[#E9E7DF] dark:border-[#273541] rounded-xl p-6 shadow-subtle space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-3 border-b border-[#E9E7DF] dark:border-[#273541]">
            <h2 className="text-base font-bold text-[#172B3A] dark:text-[#F2F4F7]">Tax Parameters</h2>
            {/* Mode Switcher */}
            <div className="flex bg-[#F7F6F2] dark:bg-[#121A21] p-1 rounded-lg border border-[#E9E7DF] dark:border-[#273541] text-xs font-semibold">
              <button
                type="button"
                onClick={() => setCalcType('exclusive')}
                className={`px-3 py-1.5 rounded transition-colors min-h-[34px] ${
                  calcType === 'exclusive'
                    ? 'bg-white dark:bg-[#1A242D] text-[#347568] shadow-subtle'
                    : 'text-[#52616B] hover:text-[#172B3A]'
                }`}
              >
                Add GST (Exclusive)
              </button>
              <button
                type="button"
                onClick={() => setCalcType('inclusive')}
                className={`px-3 py-1.5 rounded transition-colors min-h-[34px] ${
                  calcType === 'inclusive'
                    ? 'bg-white dark:bg-[#1A242D] text-[#347568] shadow-subtle'
                    : 'text-[#52616B] hover:text-[#172B3A]'
                }`}
              >
                Remove GST (Inclusive)
              </button>
            </div>
          </div>

          {/* Amount input */}
          <div>
            <label className="block text-sm font-semibold text-[#172B3A] dark:text-[#F2F4F7] mb-2">
              {calcType === 'exclusive' ? 'Net Base Amount (₹)' : 'Gross Amount with GST (₹)'}
            </label>
            <div className="relative">
              <span className="absolute left-3.5 top-3 text-sm font-bold text-[#52616B]">₹</span>
              <input
                type="number"
                min="0"
                step="any"
                value={amount}
                onChange={(e) => setAmount(Math.max(0, Number(e.target.value)))}
                className="w-full pl-8 pr-4 py-2.5 bg-[#F7F6F2] dark:bg-[#121A21] border border-[#E9E7DF] dark:border-[#273541] rounded-lg text-base font-bold text-[#172B3A] dark:text-[#F2F4F7] tabular-nums focus:outline-none focus:ring-1 focus:ring-[#347568] min-h-[44px]"
              />
            </div>
          </div>

          {/* Slabs */}
          <div>
            <label className="block text-sm font-semibold text-[#172B3A] dark:text-[#F2F4F7] mb-2">
              Statutory GST Rate (%)
            </label>
            <div className="grid grid-cols-4 gap-2 mb-3">
              {predefinedRates.map((rate) => (
                <button
                  key={rate}
                  type="button"
                  onClick={() => setGstRate(rate)}
                  className={`py-2 rounded-lg text-sm font-bold border transition-colors min-h-[40px] ${
                    gstRate === rate
                      ? 'bg-[#EBF2F0] dark:bg-[#182E29] border-[#347568] text-[#347568] dark:text-[#479585]'
                      : 'border-[#E9E7DF] dark:border-[#273541] hover:bg-[#F7F6F2] dark:hover:bg-[#121A21] text-[#172B3A] dark:text-[#F2F4F7]'
                  }`}
                >
                  {rate}%
                </button>
              ))}
            </div>

            <div className="flex items-center space-x-2">
              <span className="text-xs text-[#52616B]">Or specify custom rate:</span>
              <div className="flex items-center space-x-1 border border-[#E9E7DF] dark:border-[#273541] rounded-lg px-2.5 py-1 bg-[#F7F6F2] dark:bg-[#121A21]">
                <input
                  type="number"
                  min="0"
                  max="100"
                  step="0.1"
                  value={gstRate}
                  onChange={(e) => setGstRate(Math.max(0, Number(e.target.value)))}
                  className="w-16 text-right bg-transparent text-sm font-bold text-[#172B3A] dark:text-[#F2F4F7] tabular-nums focus:outline-none"
                />
                <span className="text-xs font-semibold text-[#52616B]">%</span>
              </div>
            </div>
          </div>

          {/* Tax Destination */}
          <div>
            <label className="block text-sm font-semibold text-[#172B3A] dark:text-[#F2F4F7] mb-2">
              Transaction Destination
            </label>
            <div className="grid grid-cols-2 gap-3">
              <button
                type="button"
                onClick={() => setTaxSplit('intra')}
                className={`p-3 rounded-lg border text-left transition-colors min-h-[48px] ${
                  taxSplit === 'intra'
                    ? 'border-[#347568] bg-[#EBF2F0] dark:bg-[#182E29] text-[#172B3A] dark:text-[#F2F4F7]'
                    : 'border-[#E9E7DF] dark:border-[#273541] text-[#52616B]'
                }`}
              >
                <div className="font-semibold text-xs sm:text-sm">Intra-State</div>
                <div className="text-[11px] text-[#52616B] mt-0.5">Split as CGST + SGST</div>
              </button>

              <button
                type="button"
                onClick={() => setTaxSplit('inter')}
                className={`p-3 rounded-lg border text-left transition-colors min-h-[48px] ${
                  taxSplit === 'inter'
                    ? 'border-[#347568] bg-[#EBF2F0] dark:bg-[#182E29] text-[#172B3A] dark:text-[#F2F4F7]'
                    : 'border-[#E9E7DF] dark:border-[#273541] text-[#52616B]'
                }`}
              >
                <div className="font-semibold text-xs sm:text-sm">Inter-State</div>
                <div className="text-[11px] text-[#52616B] mt-0.5">Applied as IGST</div>
              </button>
            </div>
          </div>
        </div>

        {/* Output Panel */}
        <div className="lg:col-span-5 bg-white dark:bg-[#1A242D] border border-[#E9E7DF] dark:border-[#273541] rounded-xl p-6 shadow-subtle flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between pb-3 border-b border-[#E9E7DF] dark:border-[#273541]">
              <span className="text-xs font-bold uppercase tracking-wider text-[#52616B] dark:text-[#94A3B8]">
                Tax Calculation Summary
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
              <span className="text-xs text-[#52616B] dark:text-[#94A3B8] font-medium block">
                {calcType === 'exclusive' ? 'Total Gross Amount (with Tax)' : 'Net Base Amount (Excluding Tax)'}
              </span>
              <div className="text-3xl sm:text-4xl font-bold tracking-tight text-[#172B3A] dark:text-[#F2F4F7] tabular-nums mt-1">
                ₹{finalPrice.toLocaleString('en-IN', { maximumFractionDigits: 2, minimumFractionDigits: 2 })}
              </div>
            </div>

            <div className="mt-6 space-y-2.5 pt-4 border-t border-[#E9E7DF] dark:border-[#273541] text-xs sm:text-sm">
              <div className="flex justify-between items-center text-[#52616B] dark:text-[#94A3B8]">
                <span>Base / Net Price:</span>
                <span className="font-semibold text-[#172B3A] dark:text-[#F2F4F7] tabular-nums">
                  ₹{originalCost.toLocaleString('en-IN', { maximumFractionDigits: 2, minimumFractionDigits: 2 })}
                </span>
              </div>

              <div className="flex justify-between items-center text-[#52616B] dark:text-[#94A3B8]">
                <span>Total GST ({gstRate}%):</span>
                <span className="font-bold text-[#347568] dark:text-[#479585] tabular-nums">
                  + ₹{gstAmount.toLocaleString('en-IN', { maximumFractionDigits: 2, minimumFractionDigits: 2 })}
                </span>
              </div>

              {taxSplit === 'intra' ? (
                <>
                  <div className="flex justify-between items-center text-[#52616B] pl-3 border-l-2 border-[#E9E7DF] dark:border-[#273541] text-xs">
                    <span>CGST ({gstRate / 2}%):</span>
                    <span className="tabular-nums font-mono">₹{cgstAmount.toLocaleString('en-IN', { maximumFractionDigits: 2, minimumFractionDigits: 2 })}</span>
                  </div>
                  <div className="flex justify-between items-center text-[#52616B] pl-3 border-l-2 border-[#E9E7DF] dark:border-[#273541] text-xs">
                    <span>SGST ({gstRate / 2}%):</span>
                    <span className="tabular-nums font-mono">₹{sgstAmount.toLocaleString('en-IN', { maximumFractionDigits: 2, minimumFractionDigits: 2 })}</span>
                  </div>
                </>
              ) : (
                <div className="flex justify-between items-center text-[#52616B] pl-3 border-l-2 border-[#E9E7DF] dark:border-[#273541] text-xs">
                  <span>IGST ({gstRate}%):</span>
                  <span className="tabular-nums font-mono">₹{igstAmount.toLocaleString('en-IN', { maximumFractionDigits: 2, minimumFractionDigits: 2 })}</span>
                </div>
              )}

              <div className="flex justify-between items-center text-[#172B3A] dark:text-[#F2F4F7] pt-2 border-t border-[#E9E7DF] dark:border-[#273541] font-bold">
                <span>Total Payable:</span>
                <span className="tabular-nums text-base">
                  ₹{finalPrice.toLocaleString('en-IN', { maximumFractionDigits: 2, minimumFractionDigits: 2 })}
                </span>
              </div>
            </div>
          </div>

          <div className="mt-6 pt-3 border-t border-[#E9E7DF] dark:border-[#273541] text-[11px] text-[#52616B] text-center">
            Standard Indian Goods & Services Tax formula calculations.
          </div>
        </div>
      </div>
    </ToolLayout>
  );
};
