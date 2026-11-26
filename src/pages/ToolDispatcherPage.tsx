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
const SimpleInterestCalculator = lazy(() => import('../tools/calculator/SimpleInterestCalculator').then(m => ({ default: m.SimpleInterestCalculator })));
const CompoundInterestCalculator = lazy(() => import('../tools/calculator/CompoundInterestCalculator').then(m => ({ default: m.CompoundInterestCalculator })));
const DiscountCalculator = lazy(() => import('../tools/calculator/DiscountCalculator').then(m => ({ default: m.DiscountCalculator })));
const DateDifferenceCalculator = lazy(() => import('../tools/calculator/DateDifferenceCalculator').then(m => ({ default: m.DateDifferenceCalculator })));
const TipSplitCalculator = lazy(() => import('../tools/calculator/TipSplitCalculator').then(m => ({ default: m.TipSplitCalculator })));
const AverageCalculator = lazy(() => import('../tools/calculator/AverageCalculator').then(m => ({ default: m.AverageCalculator })));
const SalaryCalculator = lazy(() => import('../tools/calculator/SalaryCalculator').then(m => ({ default: m.SalaryCalculator })));
const FuelCostCalculator = lazy(() => import('../tools/calculator/FuelCostCalculator').then(m => ({ default: m.FuelCostCalculator })));

const CGPACalculator = lazy(() => import('../tools/student/CGPACalculator').then(m => ({ default: m.CGPACalculator })));
const AttendanceCalculator = lazy(() => import('../tools/student/AttendanceCalculator').then(m => ({ default: m.AttendanceCalculator })));
const PomodoroTimer = lazy(() => import('../tools/student/PomodoroTimer').then(m => ({ default: m.PomodoroTimer })));
const ExamCountdown = lazy(() => import('../tools/student/ExamCountdown').then(m => ({ default: m.ExamCountdown })));
const GradeCalculator = lazy(() => import('../tools/student/GradeCalculator').then(m => ({ default: m.GradeCalculator })));

const GSTInvoiceGenerator = lazy(() => import('../tools/invoice/GSTInvoiceGenerator').then(m => ({ default: m.GSTInvoiceGenerator })));
const ProductPricingCalculator = lazy(() => import('../tools/business/ProductPricingCalculator').then(m => ({ default: m.ProductPricingCalculator })));
const BreakEvenCalculator = lazy(() => import('../tools/business/BreakEvenCalculator').then(m => ({ default: m.BreakEvenCalculator })));

const SocialMediaResizer = lazy(() => import('../tools/image/SocialMediaResizer').then(m => ({ default: m.SocialMediaResizer })));
const ImageCompressor = lazy(() => import('../tools/image/ImageCompressor').then(m => ({ default: m.ImageCompressor })));
const ImageFormatConverter = lazy(() => import('../tools/image/ImageFormatConverter').then(m => ({ default: m.ImageFormatConverter })));

const WordCounter = lazy(() => import('../tools/text/WordCounter').then(m => ({ default: m.WordCounter })));
const CaseConverter = lazy(() => import('../tools/text/CaseConverter').then(m => ({ default: m.CaseConverter })));
const JSONFormatter = lazy(() => import('../tools/text/JSONFormatter').then(m => ({ default: m.JSONFormatter })));
const EncoderDecoder = lazy(() => import('../tools/text/EncoderDecoder').then(m => ({ default: m.EncoderDecoder })));
const TextCleaner = lazy(() => import('../tools/text/TextCleaner').then(m => ({ default: m.TextCleaner })));
const MarkdownPreviewer = lazy(() => import('../tools/text/MarkdownPreviewer').then(m => ({ default: m.MarkdownPreviewer })));
const SlugGenerator = lazy(() => import('../tools/text/SlugGenerator').then(m => ({ default: m.SlugGenerator })));

const ToolLoadingFallback = () => (
  <div className="max-w-7xl mx-auto px-4 py-24 flex flex-col items-center justify-center space-y-4">
    <div className="w-10 h-10 border-4 border-[#E9E7DF] border-t-[#347568] rounded-full animate-spin"></div>
    <span className="text-xs font-semibold text-[#52616B]">Loading utility...</span>
  </div>
);

export const ToolDispatcherPage: React.FC = () => {
  const { toolId } = useParams<{ toolId: string }>();
  const tool = toolId ? getToolById(toolId) : undefined;

  if (!tool || tool.status !== 'published') {
    return (
      <div className="max-w-4xl mx-auto px-4 py-20 text-center">
        <h1 className="text-3xl font-bold text-[#172B3A] dark:text-[#F2F4F7]">Tool Not Found</h1>
        <p className="mt-2 text-[#52616B] dark:text-[#94A3B8]">
          The requested utility does not exist or is currently unavailable.
        </p>
        <div className="mt-6 flex items-center justify-center gap-3">
          <Link to="/tools" className="px-5 py-2.5 bg-[#347568] hover:bg-[#295C52] text-white font-semibold rounded-lg shadow-xs transition-colors">
            Browse All Tools
          </Link>
          <Link to="/" className="px-5 py-2.5 bg-white dark:bg-[#1A242D] border border-[#E9E7DF] dark:border-[#273541] text-[#172B3A] dark:text-[#F2F4F7] font-semibold rounded-lg transition-colors">
            Go Home
          </Link>
        </div>
      </div>
    );
  }

  const renderComponent = () => {
    switch (tool.id) {
      // Calculators - Financial
      case 'emi-calculator':
      case 'loan-calculator':
      case 'home-loan-calculator':
      case 'personal-loan-calculator':
      case 'car-loan-calculator':
      case 'education-loan-calculator':
      case 'mortgage-calculator':
        return <EMICalculator />;

      case 'simple-interest-calculator':
        return <SimpleInterestCalculator />;

      case 'compound-interest-calculator':
        return <CompoundInterestCalculator />;

      case 'sip-calculator':
      case 'mutual-fund-calculator':
        return <SIPCalculator />;

      case 'salary-calculator':
      case 'gross-salary-calculator':
      case 'net-salary-calculator':
      case 'take-home-salary-calculator':
        return <SalaryCalculator />;

      case 'gst-calculator':
      case 'vat-calculator':
      case 'sales-tax-calculator':
        return <GSTCalculator />;

      case 'discount-calculator':
        return <DiscountCalculator />;

      // Calculators - Mathematics
      case 'percentage-calculator':
      case 'percentage-increase-calculator':
      case 'percentage-decrease-calculator':
        return <PercentageCalculator />;

      case 'scientific-calculator':
      case 'basic-calculator':
        return <ScientificCalculator />;

      case 'average-calculator':
      case 'statistics-calculator':
        return <AverageCalculator />;

      // Calculators - Everyday & Date
      case 'age-calculator':
        return <AgeCalculator />;

      case 'date-difference-calculator':
        return <DateDifferenceCalculator />;

      case 'tip-calculator':
        return <TipSplitCalculator />;

      case 'fuel-cost-calculator':
        return <FuelCostCalculator />;

      case 'unit-converter':
        return <UnitConverter />;

      case 'bmi-calculator':
        return <BMICalculator />;

      // Student Tools
      case 'cgpa-calculator':
      case 'sgpa-calculator':
        return <CGPACalculator />;

      case 'grade-percentage-calculator':
        return <GradeCalculator />;

      case 'attendance-calculator':
        return <AttendanceCalculator />;

      case 'pomodoro-timer':
        return <PomodoroTimer />;

      case 'exam-countdown':
        return <ExamCountdown />;

      // Business & Invoices
      case 'gst-invoice-generator':
      case 'non-gst-invoice-generator':
      case 'quotation-generator':
      case 'receipt-generator':
        return <GSTInvoiceGenerator />;

      case 'business-pricing-calculator':
      case 'profit-margin-calculator':
      case 'markup-calculator':
        return <ProductPricingCalculator />;

      case 'break-even-calculator':
        return <BreakEvenCalculator />;

      // Social Media & Images
      case 'social-media-resizer':
      case 'image-resizer':
        return <SocialMediaResizer />;

      case 'image-compressor':
        return <ImageCompressor />;

      case 'image-format-converter':
        return <ImageFormatConverter />;

      // Text & Developer Tools
      case 'word-counter':
        return <WordCounter />;

      case 'case-converter':
        return <CaseConverter />;

      case 'text-cleaner':
      case 'find-and-replace':
        return <TextCleaner />;

      case 'slug-generator':
        return <SlugGenerator />;

      case 'json-formatter-validator':
        return <JSONFormatter />;

      case 'markdown-previewer':
        return <MarkdownPreviewer />;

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
