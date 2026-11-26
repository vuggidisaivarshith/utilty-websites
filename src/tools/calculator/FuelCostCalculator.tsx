import React, { useState, useId } from 'react';
import { ToolLayout } from '../../components/layout/ToolLayout';
import { getToolById } from '../../registry/tools';
import { Copy, Check } from 'lucide-react';

export const FuelCostCalculator: React.FC = () => {
  const tool = getToolById('fuel-cost-calculator')!;
  const [distance, setDistance] = useState<number>(300);
  const [efficiency, setEfficiency] = useState<number>(15);
  const [fuelPrice, setFuelPrice] = useState<number>(102);
  const [unitSystem, setUnitSystem] = useState<'metric' | 'imperial'>('metric');
  const [currency, setCurrency] = useState<string>('₹');
  const [copied, setCopied] = useState(false);

  const distId = useId();
  const effId = useId();
  const priceId = useId();

  const fuelNeeded = efficiency > 0 ? distance / efficiency : 0;
  const totalCost = fuelNeeded * fuelPrice;
  const costPerUnitDist = distance > 0 ? totalCost / distance : 0;

  const handleReset = () => {
    setDistance(300);
    setEfficiency(15);
    setFuelPrice(102);
  };

  const handleCopy = () => {
    const distUnit = unitSystem === 'metric' ? 'km' : 'miles';
    const volUnit = unitSystem === 'metric' ? 'L' : 'gal';
    const text = `Trip Distance: ${distance} ${distUnit}\nFuel Needed: ${fuelNeeded.toFixed(2)} ${volUnit}\nTotal Fuel Cost: ${currency}${totalCost.toFixed(2)}`;
    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <ToolLayout
      tool={tool}
      onReset={handleReset}
      instructions={[
        'Choose Metric (km, km/L, Liters) or Imperial (miles, MPG, Gallons) and your currency.',
        'Enter your total trip distance (one-way or round-trip).',
        'Enter your vehicle’s fuel efficiency and the current fuel price per liter or gallon.'
      ]}
    >
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        <div className="lg:col-span-7 bg-white dark:bg-[#1A242D] border border-[#E9E7DF] dark:border-[#273541] rounded-xl p-6 sm:p-8 shadow-subtle space-y-6">
          <div className="flex flex-wrap items-center justify-between gap-2 pb-4 border-b border-[#E9E7DF] dark:border-[#273541]">
            <div className="flex bg-[#F7F6F2] dark:bg-[#121A21] p-1 rounded-lg border border-[#E9E7DF] dark:border-[#273541] text-xs font-semibold">
              <button
                type="button"
                onClick={() => setUnitSystem('metric')}
                className={`px-3 py-1 rounded transition-colors min-h-[32px] ${unitSystem === 'metric' ? 'bg-[#347568] text-white' : 'text-[#52616B]'}`}
              >
                Metric (km / L)
              </button>
              <button
                type="button"
                onClick={() => setUnitSystem('imperial')}
                className={`px-3 py-1 rounded transition-colors min-h-[32px] ${unitSystem === 'imperial' ? 'bg-[#347568] text-white' : 'text-[#52616B]'}`}
              >
                Imperial (mi / gal)
              </button>
            </div>
            <div className="flex bg-[#F7F6F2] dark:bg-[#121A21] p-1 rounded-lg border border-[#E9E7DF] dark:border-[#273541] text-xs font-semibold">
              {['₹', '$', '€', '£'].map((sym) => (
                <button
                  key={sym}
                  type="button"
                  onClick={() => setCurrency(sym)}
                  className={`px-2.5 py-1 rounded transition-colors min-h-[32px] ${currency === sym ? 'bg-[#347568] text-white' : 'text-[#52616B]'}`}
                >
                  {sym}
                </button>
              ))}
            </div>
          </div>

          <div>
            <label htmlFor={distId} className="block text-sm font-semibold text-[#172B3A] dark:text-[#F2F4F7] mb-2">
              Trip Distance ({unitSystem === 'metric' ? 'km' : 'miles'})
            </label>
            <input
              id={distId}
              type="number"
              min="0"
              value={distance}
              onChange={(e) => setDistance(Math.max(0, Number(e.target.value)))}
              className="w-full bg-[#F7F6F2] dark:bg-[#121A21] border border-[#E9E7DF] dark:border-[#273541] rounded-lg px-4 py-2.5 text-base font-bold text-[#172B3A] dark:text-[#F2F4F7] tabular-nums focus:outline-none focus:border-[#347568] min-h-[44px]"
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label htmlFor={effId} className="block text-sm font-semibold text-[#172B3A] dark:text-[#F2F4F7] mb-2">
                Fuel Efficiency ({unitSystem === 'metric' ? 'km / Liter' : 'MPG'})
              </label>
              <input
                id={effId}
                type="number"
                min="0.1"
                step="0.5"
                value={efficiency}
                onChange={(e) => setEfficiency(Math.max(0.1, Number(e.target.value)))}
                className="w-full bg-[#F7F6F2] dark:bg-[#121A21] border border-[#E9E7DF] dark:border-[#273541] rounded-lg px-4 py-2.5 text-sm font-bold text-[#172B3A] dark:text-[#F2F4F7] tabular-nums focus:outline-none focus:border-[#347568] min-h-[44px]"
              />
            </div>

            <div>
              <label htmlFor={priceId} className="block text-sm font-semibold text-[#172B3A] dark:text-[#F2F4F7] mb-2">
                Fuel Price ({currency} / {unitSystem === 'metric' ? 'Liter' : 'Gallon'})
              </label>
              <input
                id={priceId}
                type="number"
                min="0"
                step="0.1"
                value={fuelPrice}
                onChange={(e) => setFuelPrice(Math.max(0, Number(e.target.value)))}
                className="w-full bg-[#F7F6F2] dark:bg-[#121A21] border border-[#E9E7DF] dark:border-[#273541] rounded-lg px-4 py-2.5 text-sm font-bold text-[#172B3A] dark:text-[#F2F4F7] tabular-nums focus:outline-none focus:border-[#347568] min-h-[44px]"
              />
            </div>
          </div>
        </div>

        <div className="lg:col-span-5 bg-white dark:bg-[#1A242D] border border-[#E9E7DF] dark:border-[#273541] rounded-xl p-6 sm:p-8 shadow-subtle flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between pb-3 border-b border-[#E9E7DF] dark:border-[#273541]">
              <span className="text-xs font-bold uppercase tracking-wider text-[#52616B] dark:text-[#94A3B8]">
                Trip Fuel Estimate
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
                Total Fuel Cost
              </span>
              <div className="text-3xl sm:text-4xl font-bold tracking-tight text-[#172B3A] dark:text-[#F2F4F7] tabular-nums mt-1">
                {currency}{totalCost.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
              </div>
              <p className="text-xs text-[#52616B] dark:text-[#94A3B8] mt-1 tabular-nums">
                {currency}{costPerUnitDist.toFixed(2)} per {unitSystem === 'metric' ? 'km' : 'mile'}
              </p>
            </div>

            <div className="mt-6 space-y-2.5 pt-4 border-t border-[#E9E7DF] dark:border-[#273541] text-xs sm:text-sm">
              <div className="flex justify-between items-center text-[#52616B] dark:text-[#94A3B8]">
                <span>Total Fuel Required</span>
                <span className="font-bold text-[#347568] dark:text-[#479585] tabular-nums">
                  {fuelNeeded.toFixed(2)} {unitSystem === 'metric' ? 'Liters' : 'Gallons'}
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </ToolLayout>
  );
};
