import React, { useState } from 'react';
import { ToolLayout } from '../../components/layout/ToolLayout';
import { getToolById } from '../../registry/tools';
import { AlertCircle, Copy, Check } from 'lucide-react';

export const BMICalculator: React.FC = () => {
  const tool = getToolById('bmi-calculator')!;
  const [unitSystem, setUnitSystem] = useState<'metric' | 'imperial'>('metric');
  
  const [weightKg, setWeightKg] = useState<number>(70);
  const [heightCm, setHeightCm] = useState<number>(175);

  const [weightLbs, setWeightLbs] = useState<number>(154);
  const [heightFt, setHeightFt] = useState<number>(5);
  const [heightIn, setHeightIn] = useState<number>(9);

  const [copied, setCopied] = useState(false);

  let weightInKg = weightKg;
  let heightInM = heightCm / 100;

  if (unitSystem === 'imperial') {
    weightInKg = weightLbs * 0.45359237;
    const totalInches = heightFt * 12 + heightIn;
    heightInM = totalInches * 0.0254;
  }

  const bmi = heightInM > 0 ? weightInKg / (heightInM * heightInM) : 0;

  let category = 'Normal weight';
  let categoryColor = 'text-[#34704F]';
  let healthyMinWeightKg = 18.5 * (heightInM * heightInM);
  let healthyMaxWeightKg = 24.9 * (heightInM * heightInM);

  if (bmi < 18.5) {
    category = 'Underweight';
    categoryColor = 'text-[#A66A22]';
  } else if (bmi >= 18.5 && bmi < 25) {
    category = 'Normal weight';
    categoryColor = 'text-[#34704F]';
  } else if (bmi >= 25 && bmi < 30) {
    category = 'Overweight';
    categoryColor = 'text-[#A66A22]';
  } else {
    category = 'Obesity range';
    categoryColor = 'text-[#A53D3D]';
  }

  const handleReset = () => {
    setWeightKg(70);
    setHeightCm(175);
    setWeightLbs(154);
    setHeightFt(5);
    setHeightIn(9);
  };

  const handleCopy = () => {
    const text = `Body Mass Index (BMI): ${bmi.toFixed(1)}\nCategory: ${category}\nHealthy weight range: ${healthyMinWeightKg.toFixed(1)} kg - ${healthyMaxWeightKg.toFixed(1)} kg\n(Informational estimate only)`;
    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <ToolLayout
      tool={tool}
      onReset={handleReset}
      instructions={[
        'Choose your preferred units (Metric or Imperial).',
        'Enter your current body weight and height.',
        'View your calculated Body Mass Index (BMI) score and WHO category.',
        'Note: This is an informational estimation tool, not a medical diagnosis.'
      ]}
      assumptions={[
        'BMI is a statistical ratio and does not distinguish between muscle mass and adipose tissue.',
        'Estimates apply primarily to sedentary or moderately active non-pregnant adults aged 18-65.'
      ]}
    >
      <div className="space-y-6">
        
        {/* Explicit Informational Disclaimer */}
        <div className="p-4 rounded-lg bg-[#F7F6F2] dark:bg-[#121A21] border border-[#E9E7DF] dark:border-[#273541] text-[#172B3A] dark:text-[#F2F4F7] text-xs sm:text-sm flex items-start space-x-3">
          <AlertCircle className="w-5 h-5 flex-shrink-0 text-[#A66A22] mt-0.5" />
          <div className="leading-relaxed">
            <strong className="text-[#172B3A] dark:text-white">Informational Estimate Only:</strong> This calculator provides mathematical estimates based on World Health Organization (WHO) formulas. It is not a medical diagnosis or clinical assessment. Consult a licensed physician for clinical health evaluation.
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* Form */}
          <div className="lg:col-span-6 bg-white dark:bg-[#1A242D] border border-[#E9E7DF] dark:border-[#273541] rounded-xl p-6 shadow-subtle space-y-5">
            <div className="flex items-center justify-between pb-3 border-b border-[#E9E7DF] dark:border-[#273541]">
              <h2 className="text-base font-bold text-[#172B3A] dark:text-[#F2F4F7]">Physical Inputs</h2>
              <div className="flex bg-[#F7F6F2] dark:bg-[#121A21] p-1 rounded-lg border border-[#E9E7DF] dark:border-[#273541] text-xs font-semibold">
                <button
                  type="button"
                  onClick={() => setUnitSystem('metric')}
                  className={`px-3 py-1 rounded transition-colors min-h-[32px] ${unitSystem === 'metric' ? 'bg-white dark:bg-[#1A242D] text-[#347568] shadow-subtle' : 'text-[#52616B]'}`}
                >
                  Metric (kg / cm)
                </button>
                <button
                  type="button"
                  onClick={() => setUnitSystem('imperial')}
                  className={`px-3 py-1 rounded transition-colors min-h-[32px] ${unitSystem === 'imperial' ? 'bg-white dark:bg-[#1A242D] text-[#347568] shadow-subtle' : 'text-[#52616B]'}`}
                >
                  Imperial (lbs / ft)
                </button>
              </div>
            </div>

            {unitSystem === 'metric' ? (
              <>
                <div>
                  <label className="block text-sm font-semibold text-[#172B3A] dark:text-[#F2F4F7] mb-2">
                    Weight (kg)
                  </label>
                  <input
                    type="number"
                    min="20"
                    max="300"
                    value={weightKg}
                    onChange={(e) => setWeightKg(Number(e.target.value))}
                    className="w-full px-3.5 py-2.5 bg-[#F7F6F2] dark:bg-[#121A21] border border-[#E9E7DF] dark:border-[#273541] rounded-lg text-base font-bold tabular-nums text-[#172B3A] dark:text-[#F2F4F7] focus:outline-none focus:ring-1 focus:ring-[#347568] min-h-[44px]"
                  />
                </div>

                <div>
                  <label className="block text-sm font-semibold text-[#172B3A] dark:text-[#F2F4F7] mb-2">
                    Height (cm)
                  </label>
                  <input
                    type="number"
                    min="50"
                    max="260"
                    value={heightCm}
                    onChange={(e) => setHeightCm(Number(e.target.value))}
                    className="w-full px-3.5 py-2.5 bg-[#F7F6F2] dark:bg-[#121A21] border border-[#E9E7DF] dark:border-[#273541] rounded-lg text-base font-bold tabular-nums text-[#172B3A] dark:text-[#F2F4F7] focus:outline-none focus:ring-1 focus:ring-[#347568] min-h-[44px]"
                  />
                </div>
              </>
            ) : (
              <>
                <div>
                  <label className="block text-sm font-semibold text-[#172B3A] dark:text-[#F2F4F7] mb-2">
                    Weight (lbs)
                  </label>
                  <input
                    type="number"
                    min="40"
                    max="600"
                    value={weightLbs}
                    onChange={(e) => setWeightLbs(Number(e.target.value))}
                    className="w-full px-3.5 py-2.5 bg-[#F7F6F2] dark:bg-[#121A21] border border-[#E9E7DF] dark:border-[#273541] rounded-lg text-base font-bold tabular-nums text-[#172B3A] dark:text-[#F2F4F7] focus:outline-none focus:ring-1 focus:ring-[#347568] min-h-[44px]"
                  />
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block text-sm font-semibold text-[#172B3A] dark:text-[#F2F4F7] mb-2">
                      Feet (ft)
                    </label>
                    <input
                      type="number"
                      min="2"
                      max="8"
                      value={heightFt}
                      onChange={(e) => setHeightFt(Number(e.target.value))}
                      className="w-full px-3.5 py-2.5 bg-[#F7F6F2] dark:bg-[#121A21] border border-[#E9E7DF] dark:border-[#273541] rounded-lg text-base font-bold tabular-nums text-[#172B3A] dark:text-[#F2F4F7] focus:outline-none focus:ring-1 focus:ring-[#347568] min-h-[44px]"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-[#172B3A] dark:text-[#F2F4F7] mb-2">
                      Inches (in)
                    </label>
                    <input
                      type="number"
                      min="0"
                      max="11"
                      value={heightIn}
                      onChange={(e) => setHeightIn(Number(e.target.value))}
                      className="w-full px-3.5 py-2.5 bg-[#F7F6F2] dark:bg-[#121A21] border border-[#E9E7DF] dark:border-[#273541] rounded-lg text-base font-bold tabular-nums text-[#172B3A] dark:text-[#F2F4F7] focus:outline-none focus:ring-1 focus:ring-[#347568] min-h-[44px]"
                    />
                  </div>
                </div>
              </>
            )}
          </div>

          {/* Results */}
          <div className="lg:col-span-6 bg-white dark:bg-[#1A242D] border border-[#E9E7DF] dark:border-[#273541] rounded-xl p-6 shadow-subtle flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between pb-3 border-b border-[#E9E7DF] dark:border-[#273541]">
                <span className="text-xs uppercase tracking-wider font-bold text-[#52616B] dark:text-[#94A3B8]">
                  Calculated BMI
                </span>
                <button
                  onClick={handleCopy}
                  className="px-2.5 py-1 rounded bg-[#F7F6F2] dark:bg-[#121A21] border border-[#E9E7DF] dark:border-[#273541] hover:border-[#347568] text-xs font-medium text-[#172B3A] dark:text-[#F2F4F7] transition-colors flex items-center space-x-1 min-h-[32px]"
                >
                  {copied ? <Check className="w-3.5 h-3.5 text-[#34704F]" /> : <Copy className="w-3.5 h-3.5" />}
                  <span>{copied ? 'Copied' : 'Copy'}</span>
                </button>
              </div>

              <div className="mt-6 text-center p-4 rounded-lg bg-[#F7F6F2] dark:bg-[#121A21] border border-[#E9E7DF] dark:border-[#273541]">
                <div className="text-5xl font-bold tracking-tight text-[#172B3A] dark:text-[#F2F4F7] tabular-nums">
                  {bmi.toFixed(1)}
                </div>
                <div className={`text-base font-bold mt-1.5 ${categoryColor}`}>
                  {category}
                </div>
              </div>

              {/* WHO Range Bar */}
              <div className="mt-6 space-y-2 pt-4 border-t border-[#E9E7DF] dark:border-[#273541] text-xs sm:text-sm">
                <div className="flex justify-between items-center text-[#52616B] dark:text-[#94A3B8]">
                  <span>Underweight:</span>
                  <span className="font-semibold text-[#172B3A] dark:text-[#F2F4F7] tabular-nums">&lt; 18.5</span>
                </div>
                <div className="flex justify-between items-center text-[#52616B] dark:text-[#94A3B8]">
                  <span>Normal Weight:</span>
                  <span className="font-semibold text-[#172B3A] dark:text-[#F2F4F7] tabular-nums">18.5 – 24.9</span>
                </div>
                <div className="flex justify-between items-center text-[#52616B] dark:text-[#94A3B8]">
                  <span>Overweight:</span>
                  <span className="font-semibold text-[#172B3A] dark:text-[#F2F4F7] tabular-nums">25.0 – 29.9</span>
                </div>
                <div className="flex justify-between items-center text-[#52616B] dark:text-[#94A3B8]">
                  <span>Obesity:</span>
                  <span className="font-semibold text-[#172B3A] dark:text-[#F2F4F7] tabular-nums">≥ 30.0</span>
                </div>
              </div>
            </div>

            <div className="mt-6 pt-3 border-t border-[#E9E7DF] dark:border-[#273541] text-[11px] text-[#52616B] text-center font-mono">
              Formula: Weight (kg) / [Height (m)]²
            </div>
          </div>
        </div>
      </div>
    </ToolLayout>
  );
};
