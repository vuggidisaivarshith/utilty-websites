import React, { useState } from 'react';
import { ToolLayout } from '../../components/layout/ToolLayout';
import { getToolById } from '../../registry/tools';
import { ArrowRightLeft, Copy, Check } from 'lucide-react';

type UnitType = 'length' | 'weight' | 'temperature' | 'area' | 'speed' | 'data';

interface UnitDefinition {
  name: string;
  factor: number;
}

const UNIT_DATA: Record<UnitType, { base: string; units: Record<string, UnitDefinition> }> = {
  length: {
    base: 'meter',
    units: {
      meter: { name: 'Meters (m)', factor: 1 },
      kilometer: { name: 'Kilometers (km)', factor: 1000 },
      centimeter: { name: 'Centimeters (cm)', factor: 0.01 },
      millimeter: { name: 'Millimeters (mm)', factor: 0.001 },
      mile: { name: 'Miles (mi)', factor: 1609.344 },
      yard: { name: 'Yards (yd)', factor: 0.9144 },
      foot: { name: 'Feet (ft)', factor: 0.3048 },
      inch: { name: 'Inches (in)', factor: 0.0254 }
    }
  },
  weight: {
    base: 'kilogram',
    units: {
      kilogram: { name: 'Kilograms (kg)', factor: 1 },
      gram: { name: 'Grams (g)', factor: 0.001 },
      milligram: { name: 'Milligrams (mg)', factor: 0.000001 },
      pound: { name: 'Pounds (lb)', factor: 0.45359237 },
      ounce: { name: 'Ounces (oz)', factor: 0.02834952 },
      metric_ton: { name: 'Metric Tons (t)', factor: 1000 }
    }
  },
  temperature: {
    base: 'celsius',
    units: {
      celsius: { name: 'Celsius (°C)', factor: 1 },
      fahrenheit: { name: 'Fahrenheit (°F)', factor: 1 },
      kelvin: { name: 'Kelvin (K)', factor: 1 }
    }
  },
  area: {
    base: 'square_meter',
    units: {
      square_meter: { name: 'Square Meters (m²)', factor: 1 },
      square_kilometer: { name: 'Square Kilometers (km²)', factor: 1000000 },
      square_foot: { name: 'Square Feet (ft²)', factor: 0.092903 },
      acre: { name: 'Acres (ac)', factor: 4046.856 },
      hectare: { name: 'Hectares (ha)', factor: 10000 }
    }
  },
  speed: {
    base: 'mps',
    units: {
      mps: { name: 'Meters per second (m/s)', factor: 1 },
      kph: { name: 'Kilometers per hour (km/h)', factor: 0.277778 },
      mph: { name: 'Miles per hour (mph)', factor: 0.44704 },
      knot: { name: 'Knots (kn)', factor: 0.514444 }
    }
  },
  data: {
    base: 'byte',
    units: {
      byte: { name: 'Bytes (B)', factor: 1 },
      kilobyte: { name: 'Kilobytes (KB)', factor: 1024 },
      megabyte: { name: 'Megabytes (MB)', factor: 1024 * 1024 },
      gigabyte: { name: 'Gigabytes (GB)', factor: 1024 * 1024 * 1024 },
      terabyte: { name: 'Terabytes (TB)', factor: 1024 * 1024 * 1024 * 1024 }
    }
  }
};

export const UnitConverter: React.FC = () => {
  const tool = getToolById('unit-converter')!;
  const [category, setCategory] = useState<UnitType>('length');
  const [fromUnit, setFromUnit] = useState<string>('kilometer');
  const [toUnit, setToUnit] = useState<string>('mile');
  const [fromValue, setFromValue] = useState<number>(10);
  const [copied, setCopied] = useState(false);

  const convert = (val: number, from: string, to: string, cat: UnitType): number => {
    if (isNaN(val)) return 0;
    if (from === to) return val;

    if (cat === 'temperature') {
      let celsius = val;
      if (from === 'fahrenheit') celsius = (val - 32) * (5 / 9);
      else if (from === 'kelvin') celsius = val - 273.15;

      if (to === 'celsius') return celsius;
      if (to === 'fahrenheit') return celsius * (9 / 5) + 32;
      if (to === 'kelvin') return celsius + 273.15;
      return celsius;
    }

    const fromFactor = UNIT_DATA[cat].units[from]?.factor || 1;
    const toFactor = UNIT_DATA[cat].units[to]?.factor || 1;
    const inBase = val * fromFactor;
    return inBase / toFactor;
  };

  const toValue = convert(fromValue, fromUnit, toUnit, category);

  const handleCategoryChange = (cat: UnitType) => {
    setCategory(cat);
    const unitKeys = Object.keys(UNIT_DATA[cat].units);
    setFromUnit(unitKeys[0]);
    setToUnit(unitKeys[1] || unitKeys[0]);
  };

  const handleSwap = () => {
    const prevFrom = fromUnit;
    setFromUnit(toUnit);
    setToUnit(prevFrom);
  };

  const handleReset = () => {
    setCategory('length');
    setFromUnit('kilometer');
    setToUnit('mile');
    setFromValue(10);
  };

  const handleCopy = () => {
    const text = `${fromValue} ${UNIT_DATA[category].units[fromUnit]?.name} = ${toValue.toLocaleString(undefined, { maximumFractionDigits: 6 })} ${UNIT_DATA[category].units[toUnit]?.name}`;
    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <ToolLayout
      tool={tool}
      onReset={handleReset}
      instructions={[
        'Choose the measurement category (Length, Weight, Temperature, Area, Speed, Data).',
        'Enter your input value in the primary field.',
        'Select the source and target units from the dropdown menus.',
        'Use the Swap button to quickly reverse conversion directions.'
      ]}
    >
      <div className="bg-white dark:bg-[#1A242D] border border-[#E9E7DF] dark:border-[#273541] rounded-xl p-6 sm:p-8 shadow-subtle space-y-6">
        
        {/* Category Tabs */}
        <div className="flex flex-wrap gap-2 pb-4 border-b border-[#E9E7DF] dark:border-[#273541]">
          {(['length', 'weight', 'temperature', 'area', 'speed', 'data'] as UnitType[]).map((cat) => (
            <button
              key={cat}
              onClick={() => handleCategoryChange(cat)}
              className={`px-3.5 py-1.5 rounded-lg text-xs sm:text-sm font-semibold capitalize transition-colors min-h-[36px] ${
                category === cat
                  ? 'bg-[#347568] text-white shadow-subtle'
                  : 'bg-[#F7F6F2] dark:bg-[#121A21] text-[#52616B] dark:text-[#94A3B8] hover:text-[#172B3A]'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Two-Way Input Grid */}
        <div className="grid grid-cols-1 md:grid-cols-11 gap-4 items-center">
          
          {/* From */}
          <div className="md:col-span-5 space-y-2">
            <label className="block text-xs font-bold uppercase tracking-wider text-[#52616B]">
              From Unit
            </label>
            <input
              type="number"
              value={fromValue}
              onChange={(e) => setFromValue(Number(e.target.value))}
              className="w-full px-3.5 py-2.5 bg-[#F7F6F2] dark:bg-[#121A21] border border-[#E9E7DF] dark:border-[#273541] rounded-lg text-lg font-bold tabular-nums text-[#172B3A] dark:text-[#F2F4F7] focus:outline-none focus:ring-1 focus:ring-[#347568] min-h-[44px]"
            />
            <select
              value={fromUnit}
              onChange={(e) => setFromUnit(e.target.value)}
              className="w-full px-3 py-2 bg-white dark:bg-[#1A242D] border border-[#E9E7DF] dark:border-[#273541] rounded-lg text-xs sm:text-sm font-semibold text-[#172B3A] dark:text-[#F2F4F7] focus:outline-none min-h-[40px]"
            >
              {Object.entries(UNIT_DATA[category].units).map(([key, def]) => (
                <option key={key} value={key}>{def.name}</option>
              ))}
            </select>
          </div>

          {/* Swap Button */}
          <div className="md:col-span-1 flex justify-center py-2 md:py-0">
            <button
              type="button"
              onClick={handleSwap}
              className="w-10 h-10 flex items-center justify-center rounded-lg bg-[#F7F6F2] dark:bg-[#121A21] border border-[#E9E7DF] dark:border-[#273541] text-[#347568] hover:bg-white transition-colors shadow-subtle min-h-[40px]"
              title="Swap units"
              aria-label="Swap units"
            >
              <ArrowRightLeft className="w-4 h-4" />
            </button>
          </div>

          {/* To */}
          <div className="md:col-span-5 space-y-2">
            <label className="block text-xs font-bold uppercase tracking-wider text-[#52616B]">
              To Unit
            </label>
            <div className="w-full px-3.5 py-2.5 bg-[#F7F6F2] dark:bg-[#121A21] border border-[#E9E7DF] dark:border-[#273541] rounded-lg text-lg font-bold tabular-nums text-[#347568] dark:text-[#479585] truncate min-h-[44px] flex items-center">
              {toValue.toLocaleString(undefined, { maximumFractionDigits: 6 })}
            </div>
            <select
              value={toUnit}
              onChange={(e) => setToUnit(e.target.value)}
              className="w-full px-3 py-2 bg-white dark:bg-[#1A242D] border border-[#E9E7DF] dark:border-[#273541] rounded-lg text-xs sm:text-sm font-semibold text-[#172B3A] dark:text-[#F2F4F7] focus:outline-none min-h-[40px]"
            >
              {Object.entries(UNIT_DATA[category].units).map(([key, def]) => (
                <option key={key} value={key}>{def.name}</option>
              ))}
            </select>
          </div>
        </div>

        {/* Copy Result Bar */}
        <div className="pt-4 border-t border-[#E9E7DF] dark:border-[#273541] flex items-center justify-between">
          <div className="text-xs sm:text-sm text-[#52616B] dark:text-[#94A3B8]">
            <strong>Result: </strong>
            <span className="tabular-nums">{fromValue}</span> {UNIT_DATA[category].units[fromUnit]?.name} = <span className="font-bold text-[#172B3A] dark:text-[#F2F4F7] tabular-nums">{toValue.toLocaleString(undefined, { maximumFractionDigits: 6 })}</span> {UNIT_DATA[category].units[toUnit]?.name}
          </div>
          <button
            onClick={handleCopy}
            className="px-3.5 py-1.5 rounded-lg text-xs font-semibold bg-[#F7F6F2] dark:bg-[#121A21] border border-[#E9E7DF] dark:border-[#273541] text-[#172B3A] dark:text-[#F2F4F7] hover:border-[#347568] transition-colors flex items-center space-x-1.5 min-h-[32px]"
          >
            {copied ? <Check className="w-3.5 h-3.5 text-[#34704F]" /> : <Copy className="w-3.5 h-3.5" />}
            <span>{copied ? 'Copied' : 'Copy'}</span>
          </button>
        </div>
      </div>
    </ToolLayout>
  );
};
