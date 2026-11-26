import React, { useState } from 'react';
import { ToolLayout } from '../../components/layout/ToolLayout';
import { getToolById } from '../../registry/tools';
import { AlertCircle, Activity, Copy, Check } from 'lucide-react';

export const BMICalculator: React.FC = () => {
  const tool = getToolById('bmi-calculator')!;
  const [unitSystem, setUnitSystem] = useState<'metric' | 'imperial'>('metric');
  
  // Metric: weight in kg, height in cm
  const [weightKg, setWeightKg] = useState<number>(70);
  const [heightCm, setHeightCm] = useState<number>(175);

  // Imperial: weight in lbs, height in feet + inches
  const [weightLbs, setWeightLbs] = useState<number>(154);
  const [heightFt, setHeightFt] = useState<number>(5);
  const [heightIn, setHeightIn] = useState<number>(9);

  const [copied, setCopied] = useState(false);

  // Math
  let weightInKg = weightKg;
  let heightInM = heightCm / 100;

  if (unitSystem === 'imperial') {
    weightInKg = weightLbs * 0.45359237;
    const totalInches = heightFt * 12 + heightIn;
    heightInM = totalInches * 0.0254;
  }

  const bmi = heightInM > 0 ? weightInKg / (heightInM * heightInM) : 0;

  // Category
  let category = 'Normal weight';
  let categoryColor = 'text-emerald-500';
  let healthyMinWeightKg = 18.5 * (heightInM * heightInM);
  let healthyMaxWeightKg = 24.9 * (heightInM * heightInM);

  if (bmi < 18.5) {
    category = 'Underweight';
    categoryColor = 'text-amber-500';
  } else if (bmi >= 18.5 && bmi < 25) {
    category = 'Normal weight';
    categoryColor = 'text-emerald-500';
  } else if (bmi >= 25 && bmi < 30) {
    category = 'Overweight';
    categoryColor = 'text-amber-500';
  } else {
    category = 'Obesity range';
    categoryColor = 'text-rose-500';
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
    >
      <div className="space-y-6">
        
        {/* Medical disclaimer notice */}
        <div className="p-4 rounded-2xl bg-amber-50 dark:bg-amber-950/40 border border-amber-200 dark:border-amber-900/60 text-amber-800 dark:text-amber-300 text-xs sm:text-sm flex items-start space-x-3">
          <AlertCircle className="w-5 h-5 flex-shrink-0 text-amber-600 dark:text-amber-400 mt-0.5" />
          <div className="leading-relaxed">
            <strong>Medical Disclaimer:</strong> This calculator provides general informational estimates based on standard World Health Organization (WHO) adult formulas. It does not measure body fat percentage directly, account for athletic muscle mass, or constitute certified medical diagnosis.
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          {/* Form */}
          <div className="lg:col-span-6 bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 rounded-3xl p-6 sm:p-8 shadow-subtle space-y-6">
            <div className="flex items-center justify-between pb-3 border-b border-slate-100 dark:border-slate-800">
              <h2 className="text-lg font-bold text-slate-900 dark:text-white">Measurements</h2>
              <div className="flex bg-slate-100 dark:bg-slate-800 p-1 rounded-xl text-xs font-semibold">
                <button
                  type="button"
                  onClick={() => setUnitSystem('metric')}
                  className={`px-3 py-1.5 rounded-lg transition-colors ${unitSystem === 'metric' ? 'bg-blue-600 text-white' : 'text-slate-500'}`}
                >
                  Metric (kg / cm)
                </button>
                <button
                  type="button"
                  onClick={() => setUnitSystem('imperial')}
                  className={`px-3 py-1.5 rounded-lg transition-colors ${unitSystem === 'imperial' ? 'bg-blue-600 text-white' : 'text-slate-500'}`}
                >
                  Imperial (lbs / ft)
                </button>
              </div>
            </div>

            {unitSystem === 'metric' ? (
              <>
                <div>
                  <label className="block text-sm font-semibold text-slate-700 dark:text-slate-300 mb-2">
                    Weight (kg)
                  </label>
                  <input
                    type="number"
                    min="20"
                    max="300"
                    value={weightKg}
                    onChange={(e) => setWeightKg(Number(e.target.value))}
                    className="w-full px-4 py-3 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-2xl text-base font-bold text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                </div>

                <div>
                  <label className="block text-sm font-semibold text-slate-700 dark:text-slate-300 mb-2">
                    Height (cm)
                  </label>
                  <input
                    type="number"
                    min="50"
                    max="260"
                    value={heightCm}
                    onChange={(e) => setHeightCm(Number(e.target.value))}
                    className="w-full px-4 py-3 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-2xl text-base font-bold text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                </div>
              </>
            ) : (
              <>
                <div>
                  <label className="block text-sm font-semibold text-slate-700 dark:text-slate-300 mb-2">
                    Weight (pounds / lbs)
                  </label>
                  <input
                    type="number"
                    min="40"
                    max="600"
                    value={weightLbs}
                    onChange={(e) => setWeightLbs(Number(e.target.value))}
                    className="w-full px-4 py-3 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-2xl text-base font-bold text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block text-sm font-semibold text-slate-700 dark:text-slate-300 mb-2">
                      Feet (ft)
                    </label>
                    <input
                      type="number"
                      min="2"
                      max="8"
                      value={heightFt}
                      onChange={(e) => setHeightFt(Number(e.target.value))}
                      className="w-full px-4 py-3 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-2xl text-base font-bold text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-slate-700 dark:text-slate-300 mb-2">
                      Inches (in)
                    </label>
                    <input
                      type="number"
                      min="0"
                      max="11"
                      value={heightIn}
                      onChange={(e) => setHeightIn(Number(e.target.value))}
                      className="w-full px-4 py-3 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-2xl text-base font-bold text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
                    />
                  </div>
                </div>
              </>
            )}
          </div>

          {/* Results */}
          <div className="lg:col-span-6 bg-gradient-to-br from-blue-700 via-indigo-800 to-slate-900 rounded-3xl p-6 sm:p-8 text-white shadow-xl flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between pb-4 border-b border-white/20">
                <span className="text-xs uppercase tracking-wider font-semibold text-blue-200">
                  BMI Estimate
                </span>
                <button
                  onClick={handleCopy}
                  className="px-2.5 py-1 rounded-lg bg-white/20 hover:bg-white/30 text-xs font-medium text-white transition-colors flex items-center space-x-1"
                >
                  {copied ? <Check className="w-3.5 h-3.5 text-emerald-300" /> : <Copy className="w-3.5 h-3.5" />}
                  <span>{copied ? 'Copied' : 'Copy'}</span>
                </button>
              </div>

              <div className="mt-6 text-center">
                <div className="text-6xl font-black tracking-tight text-white">
                  {bmi.toFixed(1)}
                </div>
                <div className={`text-lg font-extrabold mt-2 ${categoryColor}`}>
                  {category}
                </div>
              </div>

              {/* WHO Range Bar */}
              <div className="mt-8 space-y-3 pt-6 border-t border-white/20 text-xs sm:text-sm">
                <div className="flex justify-between items-center text-blue-100">
                  <span>Underweight:</span>
                  <span className="font-semibold text-white">&lt; 18.5</span>
                </div>
                <div className="flex justify-between items-center text-blue-100">
                  <span>Normal Weight:</span>
                  <span className="font-semibold text-white">18.5 – 24.9</span>
                </div>
                <div className="flex justify-between items-center text-blue-100">
                  <span>Overweight:</span>
                  <span className="font-semibold text-white">25.0 – 29.9</span>
                </div>
                <div className="flex justify-between items-center text-blue-100">
                  <span>Obese:</span>
                  <span className="font-semibold text-white">≥ 30.0</span>
                </div>
              </div>
            </div>

            <div className="mt-6 pt-4 border-t border-white/20 text-[11px] text-blue-200/70 text-center">
              Formula: Weight (kg) / [Height (m)]²
            </div>
          </div>
        </div>
      </div>
    </ToolLayout>
  );
};
