import React, { Suspense, lazy } from 'react';
import { useParams, Link } from 'react-router-dom';
import { getToolById } from '../registry/tools';

const EMICalculator = lazy(() => import('../tools/calculator/EMICalculator').then(m => ({ default: m.EMICalculator })));
const GSTCalculator = lazy(() => import('../tools/calculator/GSTCalculator').then(m => ({ default: m.GSTCalculator })));
const PercentageCalculator = lazy(() => import('../tools/calculator/PercentageCalculator').then(m => ({ default: m.PercentageCalculator })));
const AgeCalculator = lazy(() => import('../tools/calculator/AgeCalculator').then(m => ({ default: m.AgeCalculator })));
const UnitConverter = lazy(() => import('../tools/calculator/UnitConverter').then(m => ({ default: m.UnitConverter })));
const BMICalculator = lazy(() => import('../tools/calculator/BMICalculator').then(m => ({ default: m.BMICalculator })));
const ScientificCalculator = lazy(() => import('../tools/calculator/ScientificCalculator').then(m => ({ default: m.ScientificCalculator })));
const SIPCalculator = lazy(() => import('../tools/calculator/SIPCalculator').then(m => ({ default: m.SIPCalculator })));
const CGPACalculator = lazy(() => import('../tools/student/CGPACalculator').then(m => ({ default: m.CGPACalculator })));
const AttendanceCalculator = lazy(() => import('../tools/student/AttendanceCalculator').then(m => ({ default: m.AttendanceCalculator })));
const PomodoroTimer = lazy(() => import('../tools/student/PomodoroTimer').then(m => ({ default: m.PomodoroTimer })));
const GSTInvoiceGenerator = lazy(() => import('../tools/invoice/GSTInvoiceGenerator').then(m => ({ default: m.GSTInvoiceGenerator })));
const ProductPricingCalculator = lazy(() => import('../tools/business/ProductPricingCalculator').then(m => ({ default: m.ProductPricingCalculator })));
const SocialMediaResizer = lazy(() => import('../tools/image/SocialMediaResizer').then(m => ({ default: m.SocialMediaResizer })));
const ImageCompressor = lazy(() => import('../tools/image/ImageCompressor').then(m => ({ default: m.ImageCompressor })));
const WordCounter = lazy(() => import('../tools/text/WordCounter').then(m => ({ default: m.WordCounter })));
const CaseConverter = lazy(() => import('../tools/text/CaseConverter').then(m => ({ default: m.CaseConverter })));
const JSONFormatter = lazy(() => import('../tools/text/JSONFormatter').then(m => ({ default: m.JSONFormatter })));
const EncoderDecoder = lazy(() => import('../tools/text/EncoderDecoder').then(m => ({ default: m.EncoderDecoder })));

const ToolLoadingFallback = () => (
  <div className="max-w-7xl mx-auto px-4 py-24 flex flex-col items-center justify-center space-y-4">
    <div className="w-10 h-10 border-4 border-blue-200 border-t-blue-600 rounded-full animate-spin"></div>
    <span className="text-xs font-semibold text-slate-500">Loading utility...</span>
  </div>
);

export const ToolDispatcherPage: React.FC = () => {
  const { toolId } = useParams<{ toolId: string }>();
  const tool = toolId ? getToolById(toolId) : undefined;

  if (!tool) {
    return (
      <div className="max-w-4xl mx-auto px-4 py-20 text-center">
        <h1 className="text-3xl font-bold text-slate-800 dark:text-slate-100">Tool Not Found</h1>
        <p className="mt-2 text-slate-500">The requested utility does not exist or may have been renamed.</p>
        <Link to="/" className="mt-6 inline-block px-5 py-2.5 bg-blue-600 text-white font-semibold rounded-2xl shadow-sm">
          Browse All Tools
        </Link>
      </div>
    );
  }

  const renderComponent = () => {
    switch (tool.id) {
      // Calculators
      case 'emi-calculator':
      case 'loan-calculator':
      case 'home-loan-calculator':
      case 'personal-loan-calculator':
      case 'car-loan-calculator':
      case 'education-loan-calculator':
      case 'mortgage-calculator':
        return <EMICalculator />;

      case 'gst-calculator':
      case 'vat-calculator':
      case 'sales-tax-calculator':
        return <GSTCalculator />;

      case 'percentage-calculator':
      case 'percentage-increase-calculator':
      case 'percentage-decrease-calculator':
        return <PercentageCalculator />;

      case 'age-calculator':
      case 'date-difference-calculator':
      case 'time-duration-calculator':
        return <AgeCalculator />;

      case 'unit-converter':
      case 'number-system-converter':
      case 'roman-numeral-converter':
        return <UnitConverter />;

      case 'bmi-calculator':
      case 'calorie-bmr-calculator':
      case 'water-intake-calculator':
        return <BMICalculator />;

      case 'scientific-calculator':
      case 'basic-calculator':
      case 'square-root-calculator':
      case 'lcm-hcf-calculator':
      case 'prime-number-checker':
      case 'random-number-generator':
      case 'statistics-calculator':
      case 'average-calculator':
      case 'weighted-average-calculator':
      case 'ratio-calculator':
      case 'fraction-calculator':
      case 'decimal-calculator':
        return <ScientificCalculator />;

      case 'sip-calculator':
      case 'mutual-fund-calculator':
      case 'investment-return-calculator':
      case 'cagr-calculator':
      case 'fd-calculator':
      case 'rd-calculator':
      case 'ppf-calculator':
      case 'epf-calculator':
      case 'retirement-calculator':
      case 'pension-calculator':
      case 'savings-calculator':
      case 'compound-interest-calculator':
      case 'simple-interest-calculator':
        return <SIPCalculator />;

      case 'business-pricing-calculator':
      case 'profit-and-loss-calculator':
      case 'profit-margin-calculator':
      case 'markup-calculator':
      case 'break-even-calculator':
      case 'discount-calculator':
      case 'commission-calculator':
      case 'salary-calculator':
      case 'gross-salary-calculator':
      case 'net-salary-calculator':
      case 'take-home-salary-calculator':
        return <ProductPricingCalculator />;

      // Student Tools
      case 'cgpa-calculator':
      case 'sgpa-calculator':
      case 'grade-percentage-calculator':
        return <CGPACalculator />;

      case 'attendance-calculator':
        return <AttendanceCalculator />;

      case 'pomodoro-timer':
      case 'exam-countdown':
      case 'study-timetable-generator':
        return <PomodoroTimer />;

      // Business & Invoices
      case 'gst-invoice-generator':
      case 'non-gst-invoice-generator':
      case 'quotation-generator':
      case 'receipt-generator':
        return <GSTInvoiceGenerator />;

      // Social Media & Images
      case 'social-media-resizer':
      case 'image-resizer':
      case 'aspect-ratio-calculator':
        return <SocialMediaResizer />;

      case 'image-compressor':
      case 'image-format-converter':
      case 'image-color-picker':
        return <ImageCompressor />;

      // Text & Writing Tools
      case 'word-counter':
        return <WordCounter />;

      case 'case-converter':
      case 'text-cleaner':
      case 'find-and-replace':
      case 'slug-generator':
      case 'lorem-ipsum-generator':
        return <CaseConverter />;

      case 'json-formatter-validator':
      case 'markdown-previewer':
        return <JSONFormatter />;

      case 'url-encoder-decoder':
      case 'base64-encoder-decoder':
        return <EncoderDecoder />;

      default:
        return <EMICalculator />;
    }
  };

  return (
    <Suspense fallback={<ToolLoadingFallback />}>
      {renderComponent()}
    </Suspense>
  );
};
