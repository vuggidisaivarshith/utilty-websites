import { CategoryInfo, ToolItem } from '../types/tool';

export const CATEGORIES: CategoryInfo[] = [
  {
    id: 'calculators',
    name: 'Calculators',
    path: '/calculators',
    description: 'Financial, mathematical, date & time, everyday measurement, and health calculators.',
    iconName: 'Calculator',
    accentColor: 'teal',
    subcategories: ['Money & Finance', 'Math & Numbers', 'Date & Time', 'Everyday & Measurement', 'Health & Fitness']
  },
  {
    id: 'students',
    name: 'Student Tools',
    path: '/students',
    description: 'CGPA/GPA calculators, attendance trackers, exam countdowns, and study timers.',
    iconName: 'GraduationCap',
    accentColor: 'teal',
    subcategories: ['Grades & Marks', 'Attendance & Academics', 'Study & Productivity']
  },
  {
    id: 'business',
    name: 'Business Tools',
    path: '/business',
    description: 'GST & Non-GST invoices, quotations, receipts, pricing, profit margin, and break-even tools.',
    iconName: 'Receipt',
    accentColor: 'teal',
    subcategories: ['Invoices & Documents', 'Pricing & Profit', 'Business Finance & Tax']
  },
  {
    id: 'social-media',
    name: 'Social & Image Tools',
    path: '/social-media',
    description: 'Social media size presets, image editing, compression, and PNG/JPG/WebP conversion.',
    iconName: 'Image',
    accentColor: 'teal',
    subcategories: ['Social Media Tools', 'Image Editing', 'Image Optimization']
  },
  {
    id: 'text-tools',
    name: 'Text & Developer Tools',
    path: '/text-tools',
    description: 'Word counters, case converters, text cleaners, JSON/Markdown formatters, and encoders.',
    iconName: 'FileText',
    accentColor: 'teal',
    subcategories: ['Text Analysis & Formatting', 'Text Cleaning & Conversion', 'Developer Tools']
  }
];

export const ALL_TOOLS: ToolItem[] = [
  // ==========================================
  // CATEGORY A: CALCULATORS (Financial)
  // ==========================================
  {
    id: 'emi-calculator',
    name: 'EMI Calculator',
    category: 'calculators',
    subcategory: 'Money & Finance',
    description: 'Calculate your Equated Monthly Installment (EMI) for home, car, or personal loans with complete monthly breakdown.',
    keywords: ['emi', 'loan', 'installment', 'home loan', 'car loan', 'amortization', 'interest'],
    path: '/calculators/emi-calculator',
    iconName: 'Calculator',
    status: 'planned',
    featured: true,
    popular: true,
    formula: 'E = P × r × (1 + r)^n / ((1 + r)^n - 1)',
    example: 'For a $100,000 loan at 8.5% annual interest for 20 years, monthly EMI is $867.82.',
    faq: [
      { q: 'What is an EMI?', a: 'An Equated Monthly Installment (EMI) is a fixed payment amount made by a borrower to a lender at a specified date each calendar month.' },
      { q: 'How does loan tenure affect EMI?', a: 'A longer tenure reduces your monthly EMI amount, but increases the total cumulative interest paid over the life of the loan.' }
    ]
  },
  {
    id: 'loan-calculator',
    name: 'Loan Calculator',
    category: 'calculators',
    subcategory: 'Money & Finance',
    description: 'General loan calculation tool to determine monthly payments, total interest, and total cost of borrowing.',
    keywords: ['loan', 'credit', 'borrow', 'repayment', 'finance'],
    path: '/calculators/loan-calculator',
    iconName: 'DollarSign',
    status: 'published',
    featured: true,
    popular: true,
    formula: 'Monthly Payment = [P × r × (1 + r)^n] / [(1 + r)^n - 1]',
    example: 'Borrowing $25,000 over 5 years at 6% results in $483.32/month.'
  },
  {
    id: 'home-loan-calculator',
    name: 'Home Loan Calculator',
    category: 'calculators',
    subcategory: 'Money & Finance',
    description: 'Plan your dream home with exact mortgage installments, loan-to-value calculations and amortization schedules.',
    keywords: ['home loan', 'mortgage', 'housing', 'property loan'],
    path: '/calculators/home-loan-calculator',
    iconName: 'Home',
    status: 'published',
    popular: true
  },
  {
    id: 'personal-loan-calculator',
    name: 'Personal Loan Calculator',
    category: 'calculators',
    subcategory: 'Money & Finance',
    description: 'Compute monthly personal loan payments and total payable interest across various interest rates.',
    keywords: ['personal loan', 'unsecured loan', 'instant loan'],
    path: '/calculators/personal-loan-calculator',
    iconName: 'UserCheck',
    status: 'published'
  },
  {
    id: 'car-loan-calculator',
    name: 'Car Loan Calculator',
    category: 'calculators',
    subcategory: 'Money & Finance',
    description: 'Estimate vehicle loan installments with down payment and trade-in value deductions.',
    keywords: ['car loan', 'auto loan', 'vehicle finance'],
    path: '/calculators/car-loan-calculator',
    iconName: 'Car',
    status: 'published'
  },
  {
    id: 'education-loan-calculator',
    name: 'Education Loan Calculator',
    category: 'calculators',
    subcategory: 'Money & Finance',
    description: 'Calculate student loan repayments with moratorium and grace period adjustments.',
    keywords: ['student loan', 'education loan', 'college loan', 'university fees'],
    path: '/calculators/education-loan-calculator',
    iconName: 'GraduationCap',
    status: 'published'
  },
  {
    id: 'mortgage-calculator',
    name: 'Mortgage Calculator',
    category: 'calculators',
    subcategory: 'Money & Finance',
    description: 'Calculate monthly mortgage payment with principal, interest, taxes and insurance (PITI).',
    keywords: ['mortgage', 'piti', 'home loan', 'property tax'],
    path: '/calculators/mortgage-calculator',
    iconName: 'Home',
    status: 'published'
  },
  {
    id: 'simple-interest-calculator',
    name: 'Simple Interest Calculator',
    category: 'calculators',
    subcategory: 'Money & Finance',
    description: 'Quickly find simple interest and maturity value using principal, rate and time.',
    keywords: ['simple interest', 'si', 'principal', 'rate', 'time'],
    path: '/calculators/simple-interest-calculator',
    iconName: 'Percent',
    status: 'published',
    popular: true,
    formula: 'SI = (P × R × T) / 100'
  },
  {
    id: 'compound-interest-calculator',
    name: 'Compound Interest Calculator',
    category: 'calculators',
    subcategory: 'Money & Finance',
    description: 'Compute compound interest with annual, semi-annual, quarterly or monthly compounding intervals.',
    keywords: ['compound interest', 'ci', 'compounding', 'future value', 'wealth'],
    path: '/calculators/compound-interest-calculator',
    iconName: 'TrendingUp',
    status: 'published',
    popular: true,
    formula: 'A = P × (1 + r/n)^(n×t)'
  },
  {
    id: 'sip-calculator',
    name: 'SIP Calculator',
    category: 'calculators',
    subcategory: 'Money & Finance',
    description: 'Calculate returns on Systematic Investment Plans (SIP) in mutual funds over various horizons.',
    keywords: ['sip', 'systematic investment plan', 'mutual funds', 'wealth accumulation'],
    path: '/calculators/sip-calculator',
    iconName: 'LineChart',
    status: 'published',
    featured: true,
    popular: true,
    formula: 'M = P × [((1 + i)^n - 1) / i] × (1 + i)'
  },
  {
    id: 'mutual-fund-calculator',
    name: 'Mutual Fund Calculator',
    category: 'calculators',
    subcategory: 'Money & Finance',
    description: 'Estimate returns on lump sum or periodic mutual fund investments over time.',
    keywords: ['mutual funds', 'lump sum', 'nav', 'returns', 'equity'],
    path: '/calculators/mutual-fund-calculator',
    iconName: 'PieChart',
    status: 'published'
  },
  {
    id: 'investment-return-calculator',
    name: 'Investment Return Calculator',
    category: 'calculators',
    subcategory: 'Money & Finance',
    description: 'Evaluate ROI (Return on Investment) and annualized yields on various assets.',
    keywords: ['roi', 'return on investment', 'yield', 'capital gains'],
    path: '/calculators/investment-return-calculator',
    iconName: 'DollarSign',
    status: 'planned'
  },
  {
    id: 'cagr-calculator',
    name: 'CAGR Calculator',
    category: 'calculators',
    subcategory: 'Money & Finance',
    description: 'Compute Compound Annual Growth Rate (CAGR) between beginning and ending asset values.',
    keywords: ['cagr', 'annualized growth', 'investment growth rate'],
    path: '/calculators/cagr-calculator',
    iconName: 'TrendingUp',
    status: 'planned',
    formula: 'CAGR = (End Value / Begin Value)^(1 / Years) - 1'
  },
  {
    id: 'fd-calculator',
    name: 'Fixed Deposit (FD) Calculator',
    category: 'calculators',
    subcategory: 'Money & Finance',
    description: 'Calculate interest payout and maturity value on bank Fixed Deposits with quarterly compounding.',
    keywords: ['fd', 'fixed deposit', 'term deposit', 'bank savings'],
    path: '/calculators/fd-calculator',
    iconName: 'Lock',
    status: 'planned'
  },
  {
    id: 'rd-calculator',
    name: 'Recurring Deposit (RD) Calculator',
    category: 'calculators',
    subcategory: 'Money & Finance',
    description: 'Determine the maturity amount of your recurring monthly deposit investments.',
    keywords: ['rd', 'recurring deposit', 'monthly saving', 'bank deposit'],
    path: '/calculators/rd-calculator',
    iconName: 'Clock',
    status: 'planned'
  },
  {
    id: 'ppf-calculator',
    name: 'PPF Calculator',
    category: 'calculators',
    subcategory: 'Money & Finance',
    description: 'Public Provident Fund calculation with annual contributions, interest accrual and tax-free maturity.',
    keywords: ['ppf', 'provident fund', 'long term tax saving', 'government scheme'],
    path: '/calculators/ppf-calculator',
    iconName: 'ShieldCheck',
    status: 'planned'
  },
  {
    id: 'epf-calculator',
    name: 'EPF Calculator',
    category: 'calculators',
    subcategory: 'Money & Finance',
    description: 'Employees Provident Fund corpus estimation with employee and employer monthly contributions.',
    keywords: ['epf', 'employee provident fund', 'pf balance', 'retirement corpus'],
    path: '/calculators/epf-calculator',
    iconName: 'Building',
    status: 'planned'
  },
  {
    id: 'retirement-calculator',
    name: 'Retirement Calculator',
    category: 'calculators',
    subcategory: 'Money & Finance',
    description: 'Calculate how much money you need to retire comfortably based on expenses and inflation.',
    keywords: ['retirement', 'nest egg', 'fire', 'financial freedom', 'pension'],
    path: '/calculators/retirement-calculator',
    iconName: 'Sunset',
    status: 'planned',
    popular: true
  },
  {
    id: 'pension-calculator',
    name: 'Pension Calculator',
    category: 'calculators',
    subcategory: 'Money & Finance',
    description: 'Estimate post-retirement monthly annuity payouts from your accumulated retirement corpus.',
    keywords: ['pension', 'annuity', 'monthly income', 'post retirement'],
    path: '/calculators/pension-calculator',
    iconName: 'Award',
    status: 'planned'
  },
  {
    id: 'savings-calculator',
    name: 'Savings Goal Calculator',
    category: 'calculators',
    subcategory: 'Money & Finance',
    description: 'Find out how much you need to save each month to reach your financial target.',
    keywords: ['savings goal', 'target savings', 'emergency fund', 'budget plan'],
    path: '/calculators/savings-calculator',
    iconName: 'PiggyBank',
    status: 'planned'
  },
  {
    id: 'salary-calculator',
    name: 'Salary Calculator',
    category: 'calculators',
    subcategory: 'Money & Finance',
    description: 'Convert between hourly, weekly, monthly, and annual wage rates with tax deductions.',
    keywords: ['salary', 'paycheck', 'hourly wage', 'annual income', 'compensation'],
    path: '/calculators/salary-calculator',
    iconName: 'Briefcase',
    status: 'published',
    popular: true
  },
  {
    id: 'gross-salary-calculator',
    name: 'Gross Salary Calculator',
    category: 'calculators',
    subcategory: 'Money & Finance',
    description: 'Compute gross salary from basic pay, HRA, special allowances, and other incentives.',
    keywords: ['gross salary', 'cost to company', 'ctc', 'basic pay', 'hra'],
    path: '/calculators/gross-salary-calculator',
    iconName: 'Wallet',
    status: 'published'
  },
  {
    id: 'net-salary-calculator',
    name: 'Net Salary Calculator',
    category: 'calculators',
    subcategory: 'Money & Finance',
    description: 'Calculate net in-hand salary after standard deductions, income tax, and provident fund.',
    keywords: ['net salary', 'take home salary', 'in hand pay', 'deductions'],
    path: '/calculators/net-salary-calculator',
    iconName: 'Receipt',
    status: 'published'
  },
  {
    id: 'take-home-salary-calculator',
    name: 'Take-Home Salary Calculator',
    category: 'calculators',
    subcategory: 'Money & Finance',
    description: 'Break down gross pay vs take-home pay with detailed deduction analysis.',
    keywords: ['take home pay', 'actual payout', 'disposable income'],
    path: '/calculators/take-home-salary-calculator',
    iconName: 'Coins',
    status: 'published'
  },
  {
    id: 'income-tax-estimator',
    name: 'Income Tax Estimator',
    category: 'calculators',
    subcategory: 'Money & Finance',
    description: 'Estimate annual income tax brackets and liability based on standard progressive slabs.',
    keywords: ['tax', 'income tax', 'tax brackets', 'tax liability', 'deductions'],
    path: '/calculators/income-tax-estimator',
    iconName: 'FileCheck',
    status: 'planned'
  },
  {
    id: 'gst-calculator',
    name: 'GST Calculator',
    category: 'calculators',
    subcategory: 'Money & Finance',
    description: 'Add or remove Goods and Services Tax (GST) with standard tax slabs (5%, 12%, 18%, 28%) and CGST/SGST breakdown.',
    keywords: ['gst', 'goods and services tax', 'cgst', 'sgst', 'igst', 'tax inclusive', 'tax exclusive'],
    path: '/calculators/gst-calculator',
    iconName: 'Percent',
    status: 'published',
    featured: true,
    popular: true,
    formula: 'GST Amount = (Price × GST Rate) / 100',
    example: 'For $1,000 at 18% GST: GST Amount = $180, Total = $1,180 (CGST $90 + SGST $90).'
  },
  {
    id: 'vat-calculator',
    name: 'VAT Calculator',
    category: 'calculators',
    subcategory: 'Money & Finance',
    description: 'Calculate Value Added Tax (VAT) inclusive and exclusive prices with customizable tax rates.',
    keywords: ['vat', 'value added tax', 'sales tax', 'tax inclusive'],
    path: '/calculators/vat-calculator',
    iconName: 'Percent',
    status: 'published'
  },
  {
    id: 'sales-tax-calculator',
    name: 'Sales Tax Calculator',
    category: 'calculators',
    subcategory: 'Money & Finance',
    description: 'Compute local and state sales tax on retail purchases and retail goods.',
    keywords: ['sales tax', 'state tax', 'retail tax', 'consumer tax'],
    path: '/calculators/sales-tax-calculator',
    iconName: 'Tag',
    status: 'published'
  },
  {
    id: 'discount-calculator',
    name: 'Discount Calculator',
    category: 'calculators',
    subcategory: 'Money & Finance',
    description: 'Quickly find final sale price, discount amount, and savings on single or double discounts.',
    keywords: ['discount', 'sale', 'percentage off', 'deal', 'bargain', 'savings'],
    path: '/calculators/discount-calculator',
    iconName: 'Percent',
    status: 'published',
    popular: true,
    formula: 'Saved = Price × (Discount / 100); Final = Price - Saved'
  },
  {
    id: 'profit-and-loss-calculator',
    name: 'Profit and Loss Calculator',
    category: 'calculators',
    subcategory: 'Money & Finance',
    description: 'Calculate net profit, net loss, and percentage profit/loss from cost and selling price.',
    keywords: ['profit', 'loss', 'selling price', 'cost price', 'pnl'],
    path: '/calculators/profit-and-loss-calculator',
    iconName: 'TrendingUp',
    status: 'planned'
  },
  {
    id: 'profit-margin-calculator',
    name: 'Profit Margin Calculator',
    category: 'calculators',
    subcategory: 'Money & Finance',
    description: 'Determine gross profit margin, net profit margin, and operational profitability ratio.',
    keywords: ['margin', 'gross margin', 'operating margin', 'net margin'],
    path: '/calculators/profit-margin-calculator',
    iconName: 'PieChart',
    status: 'published'
  },
  {
    id: 'markup-calculator',
    name: 'Markup Calculator',
    category: 'calculators',
    subcategory: 'Money & Finance',
    description: 'Calculate optimal selling price based on cost and desired percentage markup.',
    keywords: ['markup', 'selling price', 'retail pricing', 'cost plus'],
    path: '/calculators/markup-calculator',
    iconName: 'ArrowUpRight',
    status: 'published'
  },
  {
    id: 'break-even-calculator',
    name: 'Break-Even Calculator',
    category: 'calculators',
    subcategory: 'Money & Finance',
    description: 'Find the exact unit volume and revenue required to cover fixed and variable business costs.',
    keywords: ['break even', 'bep', 'fixed cost', 'variable cost', 'contribution margin'],
    path: '/calculators/break-even-calculator',
    iconName: 'Scale',
    status: 'published'
  },
  {
    id: 'commission-calculator',
    name: 'Commission Calculator',
    category: 'calculators',
    subcategory: 'Money & Finance',
    description: 'Compute sales agent commissions, tiered bonuses, and total payout compensation.',
    keywords: ['commission', 'sales incentive', 'brokerage fee', 'bonus payout'],
    path: '/calculators/commission-calculator',
    iconName: 'Award',
    status: 'planned'
  },
  {
    id: 'inflation-calculator',
    name: 'Inflation Calculator',
    category: 'calculators',
    subcategory: 'Money & Finance',
    description: 'See the impact of inflation on purchasing power over years and future buying costs.',
    keywords: ['inflation', 'purchasing power', 'cpi', 'real value of money'],
    path: '/calculators/inflation-calculator',
    iconName: 'TrendingDown',
    status: 'planned'
  },
  {
    id: 'interest-rate-calculator',
    name: 'Interest Rate Calculator',
    category: 'calculators',
    subcategory: 'Money & Finance',
    description: 'Determine the effective annual interest rate (EAR / APY) from nominal rates and loan terms.',
    keywords: ['interest rate', 'ear', 'apr', 'apy', 'effective rate'],
    path: '/calculators/interest-rate-calculator',
    iconName: 'Percent',
    status: 'planned'
  },
  {
    id: 'loan-payoff-calculator',
    name: 'Loan Payoff Calculator',
    category: 'calculators',
    subcategory: 'Money & Finance',
    description: 'Find out how making extra monthly payments can help you pay off debt years earlier.',
    keywords: ['loan payoff', 'debt free', 'extra payment', 'debt snowball'],
    path: '/calculators/loan-payoff-calculator',
    iconName: 'CheckCircle',
    status: 'planned'
  },
  {
    id: 'down-payment-calculator',
    name: 'Down Payment Calculator',
    category: 'calculators',
    subcategory: 'Money & Finance',
    description: 'Determine upfront down payment percentages, remaining loan amount and upfront fees.',
    keywords: ['down payment', 'deposit', 'upfront payment', 'equity'],
    path: '/calculators/down-payment-calculator',
    iconName: 'DollarSign',
    status: 'planned'
  },
  {
    id: 'credit-card-interest-calculator',
    name: 'Credit Card Interest Calculator',
    category: 'calculators',
    subcategory: 'Money & Finance',
    description: 'See how long it takes to pay off credit card balances with minimum payments vs accelerated payments.',
    keywords: ['credit card', 'debt payoff', 'apr', 'credit balance', 'minimum payment'],
    path: '/calculators/credit-card-interest-calculator',
    iconName: 'CreditCard',
    status: 'planned'
  },
  {
    id: 'budget-calculator',
    name: '50/30/20 Budget Calculator',
    category: 'calculators',
    subcategory: 'Money & Finance',
    description: 'Allocate your monthly net income into Needs (50%), Wants (30%), and Savings (20%).',
    keywords: ['budget', '50 30 20', 'personal finance', 'spending plan', 'savings'],
    path: '/calculators/budget-calculator',
    iconName: 'PieChart',
    status: 'planned',
    popular: true
  },

  // ==========================================
  // CATEGORY A: CALCULATORS (Mathematics)
  // ==========================================
  {
    id: 'basic-calculator',
    name: 'Basic Calculator',
    category: 'calculators',
    subcategory: 'Math & Numbers',
    description: 'Online arithmetic calculator for addition, subtraction, multiplication, division and memory operations.',
    keywords: ['calculator', 'math', 'arithmetic', 'addition', 'subtraction', 'multiplication', 'division'],
    path: '/calculators/basic-calculator',
    iconName: 'Calculator',
    status: 'published',
    popular: true
  },
  {
    id: 'scientific-calculator',
    name: 'Scientific Calculator',
    category: 'calculators',
    subcategory: 'Math & Numbers',
    description: 'Comprehensive scientific calculator with trigonometry, logarithms, powers, and constants.',
    keywords: ['scientific calculator', 'trig', 'sin', 'cos', 'tan', 'log', 'pi', 'exponential'],
    path: '/calculators/scientific-calculator',
    iconName: 'Cpu',
    status: 'published',
    featured: true,
    popular: true
  },
  {
    id: 'percentage-calculator',
    name: 'Percentage Calculator',
    category: 'calculators',
    subcategory: 'Math & Numbers',
    description: 'Calculate what is X% of Y, what percentage is X of Y, and find percentage differences.',
    keywords: ['percentage', 'percent', 'fraction to percent', 'proportion', 'ratio'],
    path: '/calculators/percentage-calculator',
    iconName: 'Percent',
    status: 'published',
    featured: true,
    popular: true,
    formula: 'P = (Value / Total) × 100',
    example: '25 out of 200 is 12.5%.'
  },
  {
    id: 'percentage-increase-calculator',
    name: 'Percentage Increase Calculator',
    category: 'calculators',
    subcategory: 'Math & Numbers',
    description: 'Find percentage increase or growth between an initial value and a final value.',
    keywords: ['percentage increase', 'percent growth', 'rate of increase'],
    path: '/calculators/percentage-increase-calculator',
    iconName: 'TrendingUp',
    status: 'published',
    formula: 'Increase % = ((New - Old) / Old) × 100'
  },
  {
    id: 'percentage-decrease-calculator',
    name: 'Percentage Decrease Calculator',
    category: 'calculators',
    subcategory: 'Math & Numbers',
    description: 'Calculate percentage decrease, reduction or markdown between two values.',
    keywords: ['percentage decrease', 'percent drop', 'rate of decline'],
    path: '/calculators/percentage-decrease-calculator',
    iconName: 'TrendingDown',
    status: 'published',
    formula: 'Decrease % = ((Old - New) / Old) × 100'
  },
  {
    id: 'average-calculator',
    name: 'Average Calculator',
    category: 'calculators',
    subcategory: 'Math & Numbers',
    description: 'Find the arithmetic mean, count, sum, min, and max of any comma or space-separated list of numbers.',
    keywords: ['average', 'mean', 'sum', 'count', 'arithmetic average'],
    path: '/calculators/average-calculator',
    iconName: 'BarChart2',
    status: 'published'
  },
  {
    id: 'weighted-average-calculator',
    name: 'Weighted Average Calculator',
    category: 'calculators',
    subcategory: 'Math & Numbers',
    description: 'Compute weighted averages where different items have distinct weights or credit points.',
    keywords: ['weighted average', 'weighted mean', 'credits', 'gpa weight'],
    path: '/calculators/weighted-average-calculator',
    iconName: 'Scale',
    status: 'planned'
  },
  {
    id: 'ratio-calculator',
    name: 'Ratio Calculator',
    category: 'calculators',
    subcategory: 'Math & Numbers',
    description: 'Simplify ratios, solve equivalent proportions, and scale ratios up or down.',
    keywords: ['ratio', 'proportion', 'scaling', 'aspect ratio math'],
    path: '/calculators/ratio-calculator',
    iconName: 'Divide',
    status: 'planned'
  },
  {
    id: 'fraction-calculator',
    name: 'Fraction Calculator',
    category: 'calculators',
    subcategory: 'Math & Numbers',
    description: 'Add, subtract, multiply, and divide fractions and simplify mixed numbers.',
    keywords: ['fraction', 'numerator', 'denominator', 'mixed numbers', 'simplify fraction'],
    path: '/calculators/fraction-calculator',
    iconName: 'Divide',
    status: 'planned'
  },
  {
    id: 'decimal-calculator',
    name: 'Decimal to Fraction Calculator',
    category: 'calculators',
    subcategory: 'Math & Numbers',
    description: 'Convert repeating or terminating decimals into exact simplified fractions.',
    keywords: ['decimal to fraction', 'convert decimal', 'rational number'],
    path: '/calculators/decimal-calculator',
    iconName: 'Hash',
    status: 'planned'
  },
  {
    id: 'square-root-calculator',
    name: 'Square Root & Power Calculator',
    category: 'calculators',
    subcategory: 'Math & Numbers',
    description: 'Calculate square root (√), cube root (∛), and general exponents for any real number.',
    keywords: ['square root', 'cube root', 'radical', 'exponent', 'power'],
    path: '/calculators/square-root-calculator',
    iconName: 'Zap',
    status: 'planned'
  },
  {
    id: 'lcm-hcf-calculator',
    name: 'LCM and HCF Calculator',
    category: 'calculators',
    subcategory: 'Math & Numbers',
    description: 'Find the Least Common Multiple (LCM) and Highest Common Factor (HCF / GCD) of multiple numbers.',
    keywords: ['lcm', 'hcf', 'gcd', 'least common multiple', 'greatest common divisor'],
    path: '/calculators/lcm-hcf-calculator',
    iconName: 'Shuffle',
    status: 'planned',
    popular: true
  },
  {
    id: 'prime-number-checker',
    name: 'Prime Number Checker & Factorizer',
    category: 'calculators',
    subcategory: 'Math & Numbers',
    description: 'Check if a number is prime and compute its complete prime factorization decomposition.',
    keywords: ['prime', 'prime number', 'prime factor', 'factorization', 'composite'],
    path: '/calculators/prime-number-checker',
    iconName: 'CheckCircle2',
    status: 'planned'
  },
  {
    id: 'random-number-generator',
    name: 'Random Number Generator',
    category: 'calculators',
    subcategory: 'Math & Numbers',
    description: 'Generate cryptographically random numbers, roll dice, pick random integers within any custom range.',
    keywords: ['random number', 'rng', 'dice roll', 'random integer', 'picker'],
    path: '/calculators/random-number-generator',
    iconName: 'Dices',
    status: 'planned',
    popular: true
  },
  {
    id: 'statistics-calculator',
    name: 'Statistics Calculator (Mean, Median, Mode)',
    category: 'calculators',
    subcategory: 'Math & Numbers',
    description: 'Compute Mean, Median, Mode, Range, Variance, and Standard Deviation for any dataset.',
    keywords: ['mean', 'median', 'mode', 'standard deviation', 'variance', 'range', 'statistics'],
    path: '/calculators/statistics-calculator',
    iconName: 'BarChart',
    status: 'published'
  },

  // ==========================================
  // CATEGORY A: CALCULATORS (Everyday & Health)
  // ==========================================
  {
    id: 'age-calculator',
    name: 'Age Calculator',
    category: 'calculators',
    subcategory: 'Date & Time',
    description: 'Calculate your exact age in years, months, weeks, days, hours, and find out your next birthday countdown.',
    keywords: ['age', 'birthday', 'how old am i', 'chronological age', 'date of birth'],
    path: '/calculators/age-calculator',
    iconName: 'Calendar',
    status: 'published',
    featured: true,
    popular: true,
    example: 'Born on May 15, 1995: Gives exact years, months, days, total days lived, and zodiac sign.'
  },
  {
    id: 'date-difference-calculator',
    name: 'Date Difference Calculator',
    category: 'calculators',
    subcategory: 'Date & Time',
    description: 'Calculate the exact number of days, weeks, months, or working days between any two calendar dates.',
    keywords: ['date difference', 'days between dates', 'date span', 'calendar diff'],
    path: '/calculators/date-difference-calculator',
    iconName: 'CalendarDays',
    status: 'published',
    popular: true
  },
  {
    id: 'time-duration-calculator',
    name: 'Time Duration Calculator',
    category: 'calculators',
    subcategory: 'Date & Time',
    description: 'Add or subtract hours, minutes, and seconds between time stamps or project intervals.',
    keywords: ['time duration', 'hours calculator', 'time difference', 'add time'],
    path: '/calculators/time-duration-calculator',
    iconName: 'Clock',
    status: 'planned'
  },
  {
    id: 'tip-calculator',
    name: 'Tip & Bill Splitter Calculator',
    category: 'calculators',
    subcategory: 'Everyday & Measurement',
    description: 'Calculate restaurant gratuity tips and split the total bill evenly among friends or party members.',
    keywords: ['tip', 'gratuity', 'split bill', 'restaurant bill', 'dinner split'],
    path: '/calculators/tip-calculator',
    iconName: 'Receipt',
    status: 'published',
    popular: true
  },
  {
    id: 'fuel-cost-calculator',
    name: 'Fuel Cost & Mileage Calculator',
    category: 'calculators',
    subcategory: 'Everyday & Measurement',
    description: 'Estimate trip gasoline / petrol costs based on trip distance, fuel economy, and fuel price.',
    keywords: ['fuel cost', 'gas mileage', 'road trip cost', 'petrol cost', 'consumption'],
    path: '/calculators/fuel-cost-calculator',
    iconName: 'Fuel',
    status: 'published'
  },
  {
    id: 'electricity-bill-calculator',
    name: 'Electricity Bill Calculator',
    category: 'calculators',
    subcategory: 'Everyday & Measurement',
    description: 'Estimate appliance power consumption and monthly electricity cost in kWh.',
    keywords: ['electricity bill', 'power consumption', 'kwh', 'energy cost', 'wattage'],
    path: '/calculators/electricity-bill-calculator',
    iconName: 'Zap',
    status: 'planned'
  },
  {
    id: 'bmi-calculator',
    name: 'BMI Calculator (Informational)',
    category: 'calculators',
    subcategory: 'Health & Fitness',
    description: 'Calculate Body Mass Index (BMI) and healthy weight range for adults. (Informational estimate only, not medical diagnosis).',
    keywords: ['bmi', 'body mass index', 'weight category', 'health weight', 'obesity chart'],
    path: '/calculators/bmi-calculator',
    iconName: 'Activity',
    status: 'published',
    featured: true,
    popular: true,
    formula: 'BMI = Weight (kg) / [Height (m)]^2',
    faq: [
      { q: 'Is BMI a medical diagnosis?', a: 'No. BMI is an informational screening tool that estimates body fatness based on height and weight. It does not measure body composition or muscle mass directly.' }
    ]
  },
  {
    id: 'calorie-bmr-calculator',
    name: 'Calorie & BMR Calculator (Informational)',
    category: 'calculators',
    subcategory: 'Health & Fitness',
    description: 'Estimate Basal Metabolic Rate (BMR) and Total Daily Energy Expenditure (TDEE) based on activity level.',
    keywords: ['bmr', 'tdee', 'calorie calculator', 'daily calories', 'metabolism'],
    path: '/calculators/calorie-bmr-calculator',
    iconName: 'Flame',
    status: 'planned'
  },
  {
    id: 'water-intake-calculator',
    name: 'Daily Water Intake Estimator',
    category: 'calculators',
    subcategory: 'Health & Fitness',
    description: 'Estimate recommended daily hydration intake based on body weight and exercise activity.',
    keywords: ['water intake', 'hydration', 'glasses of water', 'daily fluid'],
    path: '/calculators/water-intake-calculator',
    iconName: 'Droplet',
    status: 'planned'
  },

  // ==========================================
  // CATEGORY A: CALCULATORS (Unit Converters)
  // ==========================================
  {
    id: 'unit-converter',
    name: 'Universal Unit Converter',
    category: 'calculators',
    subcategory: 'Everyday & Measurement',
    description: 'Convert between metric and imperial units for Length, Weight, Temperature, Area, Volume, Speed, and Data Storage.',
    keywords: ['unit converter', 'metric to imperial', 'length', 'weight', 'temperature', 'celsius to fahrenheit'],
    path: '/calculators/unit-converter',
    iconName: 'RefreshCw',
    status: 'published',
    featured: true,
    popular: true
  },
  {
    id: 'number-system-converter',
    name: 'Number System Converter (Bin/Dec/Hex/Oct)',
    category: 'calculators',
    subcategory: 'Everyday & Measurement',
    description: 'Convert between Binary (Base 2), Octal (Base 8), Decimal (Base 10), and Hexadecimal (Base 16).',
    keywords: ['binary', 'decimal', 'hexadecimal', 'octal', 'base converter', 'radix'],
    path: '/calculators/number-system-converter',
    iconName: 'Binary',
    status: 'planned',
    popular: true
  },
  {
    id: 'roman-numeral-converter',
    name: 'Roman Numeral Converter',
    category: 'calculators',
    subcategory: 'Everyday & Measurement',
    description: 'Convert Arabic numbers to Roman numerals and parse Roman numerals into standard digits.',
    keywords: ['roman numeral', 'roman numbers', 'arabic numerals', 'converter'],
    path: '/calculators/roman-numeral-converter',
    iconName: 'Type',
    status: 'planned'
  },

  // ==========================================
  // CATEGORY B: STUDENT UTILITY PORTAL
  // ==========================================
  {
    id: 'cgpa-calculator',
    name: 'CGPA Calculator',
    category: 'students',
    subcategory: 'Grades & Marks',
    description: 'Calculate Cumulative Grade Point Average (CGPA) across multiple semesters with custom credits and scales (10-point, 4-point).',
    keywords: ['cgpa', 'cumulative gpa', 'semester grades', 'college cgpa', 'engineering gpa'],
    path: '/students/cgpa-calculator',
    iconName: 'GraduationCap',
    status: 'published',
    featured: true,
    popular: true,
    formula: 'CGPA = Total (Grade Point × Credits) / Total Credits',
    example: 'Semester 1 (GPA 8.5, 20 credits) + Semester 2 (GPA 9.0, 22 credits) = CGPA 8.76.'
  },
  {
    id: 'sgpa-calculator',
    name: 'SGPA Calculator',
    category: 'students',
    subcategory: 'Grades & Marks',
    description: 'Calculate Semester Grade Point Average (SGPA) for subjects, theory papers, and laboratory courses.',
    keywords: ['sgpa', 'semester gpa', 'credit point', 'college grade', 'subject marks'],
    path: '/students/sgpa-calculator',
    iconName: 'Award',
    status: 'published',
    popular: true
  },
  {
    id: 'attendance-calculator',
    name: 'Attendance & Class Bunk Calculator',
    category: 'students',
    subcategory: 'Attendance & Academics',
    description: 'Check your current attendance percentage, find how many classes you must attend to reach 75% or 85%, or how many you can safely miss.',
    keywords: ['attendance', 'bunk calculator', '75 percent attendance', 'college attendance', 'minimum attendance'],
    path: '/students/attendance-calculator',
    iconName: 'CheckSquare',
    status: 'published',
    featured: true,
    popular: true,
    formula: 'Current % = (Attended / Total) × 100',
    example: 'Attended 45 out of 60 classes (75%). Need to attend 15 more consecutive classes to reach 80%.'
  },
  {
    id: 'grade-percentage-calculator',
    name: 'Marks to Percentage & Grade Calculator',
    category: 'students',
    subcategory: 'Grades & Marks',
    description: 'Convert total marks obtained into accurate percentage, letter grades (A+, A, B, etc.), and CGPA equivalents.',
    keywords: ['marks to percentage', 'grade converter', 'letter grade', 'exam percentage'],
    path: '/students/grade-percentage-calculator',
    iconName: 'Percent',
    status: 'published',
    popular: true
  },
  {
    id: 'study-timetable-generator',
    name: 'Study Timetable Generator',
    category: 'students',
    subcategory: 'Study & Productivity',
    description: 'Create a personalized, balanced daily and weekly study schedule based on your subjects, available hours, and exam urgency.',
    keywords: ['study timetable', 'study schedule', 'study planner', 'exam timetable', 'revision plan'],
    path: '/students/study-timetable-generator',
    iconName: 'Calendar',
    status: 'planned',
    featured: true,
    popular: true
  },
  {
    id: 'pomodoro-timer',
    name: 'Student Pomodoro Timer',
    category: 'students',
    subcategory: 'Study & Productivity',
    description: 'Focus booster with 25-minute study intervals, 5-minute short breaks, sound notifications, and session counter.',
    keywords: ['pomodoro', 'study timer', 'focus timer', 'productivity timer', 'time management'],
    path: '/students/pomodoro-timer',
    iconName: 'Clock',
    status: 'published',
    popular: true
  },
  {
    id: 'exam-countdown',
    name: 'Exam Countdown & Revision Tracker',
    category: 'students',
    subcategory: 'Study & Productivity',
    description: 'Set your exam dates to view a live countdown in days, hours, and estimate recommended daily revision hours.',
    keywords: ['exam countdown', 'days until exam', 'test timer', 'finals countdown'],
    path: '/students/exam-countdown',
    iconName: 'Hourglass',
    status: 'published'
  },

  // ==========================================
  // CATEGORY C: BUSINESS AND INVOICE TOOLS
  // ==========================================
  {
    id: 'gst-invoice-generator',
    name: 'GST Invoice Generator',
    category: 'business',
    subcategory: 'Invoices & Documents',
    description: 'Generate professional, GST-compliant tax invoices with logo upload, buyer/seller details, CGST/SGST/IGST calculations, and print/PDF export.',
    keywords: ['gst invoice', 'tax invoice', 'invoice generator', 'cgst sgst invoice', 'business invoice', 'bill maker'],
    path: '/business/gst-invoice-generator',
    iconName: 'FileText',
    status: 'published',
    featured: true,
    popular: true,
    example: 'Add your company logo, client information, line items with HSN/SAC codes, 18% GST split, bank details, and instantly print or save as PDF.'
  },
  {
    id: 'non-gst-invoice-generator',
    name: 'Standard Invoice Generator (Non-GST)',
    category: 'business',
    subcategory: 'Invoices & Documents',
    description: 'Create simple, clean commercial invoices with customizable currency, discounts, notes, terms, and instant PDF download.',
    keywords: ['simple invoice', 'invoice generator', 'commercial invoice', 'freelancer invoice', 'receipt maker'],
    path: '/business/non-gst-invoice-generator',
    iconName: 'Receipt',
    status: 'published',
    popular: true
  },
  {
    id: 'quotation-generator',
    name: 'Quotation & Estimate Generator',
    category: 'business',
    subcategory: 'Invoices & Documents',
    description: 'Generate official business quotations, project estimates, and proforma proposals with validity dates and pricing tiers.',
    keywords: ['quotation generator', 'price estimate', 'business quote', 'proforma invoice', 'bid proposal'],
    path: '/business/quotation-generator',
    iconName: 'FileSpreadsheet',
    status: 'published',
    popular: true
  },
  {
    id: 'receipt-generator',
    name: 'Payment Receipt Generator',
    category: 'business',
    subcategory: 'Invoices & Documents',
    description: 'Create acknowledged payment receipts with transaction IDs, payment methods (Cash, UPI, Card), and signature lines.',
    keywords: ['receipt generator', 'payment receipt', 'cash receipt', 'proof of payment'],
    path: '/business/receipt-generator',
    iconName: 'CheckCircle',
    status: 'published'
  },
  {
    id: 'business-pricing-calculator',
    name: 'Product Cost & Pricing Calculator',
    category: 'business',
    subcategory: 'Pricing & Profit',
    description: 'Calculate unit production costs, overhead distribution, target profit margins, and suggested retail price.',
    keywords: ['product pricing', 'cogs', 'retail price', 'manufacturing cost', 'profit margin'],
    path: '/business/business-pricing-calculator',
    iconName: 'DollarSign',
    status: 'published'
  },

  // ==========================================
  // CATEGORY D: SOCIAL MEDIA AND IMAGE TOOLS
  // ==========================================
  {
    id: 'social-media-resizer',
    name: 'Social Media Image Resizer',
    category: 'social-media',
    subcategory: 'Social Media Tools',
    description: 'Preset resizer for Instagram (Square 1:1, Portrait 4:5, Story 9:16), YouTube (Thumbnail, Banner), Facebook, and LinkedIn.',
    keywords: ['social media resizer', 'instagram resizer', 'youtube thumbnail resizer', 'facebook cover', 'story dimensions'],
    path: '/social-media/social-media-resizer',
    iconName: 'Crop',
    status: 'published',
    featured: true,
    popular: true
  },
  {
    id: 'image-resizer',
    name: 'Custom Image Resizer & Scaler',
    category: 'social-media',
    subcategory: 'Image Editing',
    description: 'Resize any image to exact pixel dimensions or percentage scale with aspect ratio lock and high quality resampling.',
    keywords: ['image resizer', 'resize photo', 'dimensions', 'width height scaler', 'pixel resize'],
    path: '/social-media/image-resizer',
    iconName: 'Maximize2',
    status: 'published',
    popular: true
  },
  {
    id: 'image-compressor',
    name: 'Browser-Side Image Compressor',
    category: 'social-media',
    subcategory: 'Image Optimization',
    description: 'Compress JPG, PNG, and WebP images locally inside your browser without uploading to any remote server.',
    keywords: ['image compressor', 'compress photo', 'reduce image size', 'kb reducer', 'optimize image'],
    path: '/social-media/image-compressor',
    iconName: 'Minimize2',
    status: 'published',
    featured: true,
    popular: true
  },
  {
    id: 'image-format-converter',
    name: 'Image Format Converter (JPG / PNG / WebP)',
    category: 'social-media',
    subcategory: 'Image Optimization',
    description: 'Convert images instantly between JPG, PNG, and next-gen WebP format with customizable compression quality.',
    keywords: ['image format converter', 'png to jpg', 'jpg to png', 'webp converter', 'convert image'],
    path: '/social-media/image-format-converter',
    iconName: 'FileImage',
    status: 'published',
    popular: true
  },
  {
    id: 'aspect-ratio-calculator',
    name: 'Aspect Ratio Calculator',
    category: 'social-media',
    subcategory: 'Image Editing',
    description: 'Calculate missing width or height to preserve standard aspect ratios (16:9, 4:3, 1:1, 21:9).',
    keywords: ['aspect ratio', '16 9 ratio', 'image resolution', 'screen dimension'],
    path: '/social-media/aspect-ratio-calculator',
    iconName: 'Ratio',
    status: 'planned'
  },
  {
    id: 'image-color-picker',
    name: 'Image Color Picker & Palette Extractor',
    category: 'social-media',
    subcategory: 'Image Editing',
    description: 'Pick colors from any uploaded image with a precision magnifier and copy HEX, RGB, and HSL codes.',
    keywords: ['color picker', 'eyedropper', 'palette extractor', 'hex code from image', 'rgb color'],
    path: '/social-media/image-color-picker',
    iconName: 'Pipette',
    status: 'planned'
  },

  // ==========================================
  // CATEGORY E: TEXT AND WRITING TOOLS
  // ==========================================
  {
    id: 'word-counter',
    name: 'Word & Character Counter',
    category: 'text-tools',
    subcategory: 'Text Analysis & Formatting',
    description: 'Real-time word, character, sentence, paragraph, line counter, plus reading time and speaking duration estimates.',
    keywords: ['word counter', 'character counter', 'letter count', 'sentence count', 'reading time', 'speaking time'],
    path: '/text-tools/word-counter',
    iconName: 'FileText',
    status: 'published',
    featured: true,
    popular: true,
    example: 'Paste any article: immediately inspect total words, characters with/without spaces, average word length, and estimated 220 wpm reading time.'
  },
  {
    id: 'case-converter',
    name: 'Case Converter',
    category: 'text-tools',
    subcategory: 'Text Analysis & Formatting',
    description: 'Transform text into UPPERCASE, lowercase, Title Case, Sentence case, camelCase, snake_case, and kebab-case.',
    keywords: ['case converter', 'uppercase', 'lowercase', 'title case', 'sentence case', 'camelcase', 'kebab-case'],
    path: '/text-tools/case-converter',
    iconName: 'Type',
    status: 'published',
    featured: true,
    popular: true
  },
  {
    id: 'text-cleaner',
    name: 'Text Cleaner & Whitespace Remover',
    category: 'text-tools',
    subcategory: 'Text Cleaning & Conversion',
    description: 'Remove extra spaces, strip blank lines, remove duplicate lines, trim leading/trailing whitespace, and remove HTML tags.',
    keywords: ['text cleaner', 'remove extra spaces', 'remove duplicate lines', 'whitespace remover', 'strip tags'],
    path: '/text-tools/text-cleaner',
    iconName: 'Sparkles',
    status: 'published',
    popular: true
  },
  {
    id: 'find-and-replace',
    name: 'Find and Replace Tool',
    category: 'text-tools',
    subcategory: 'Text Cleaning & Conversion',
    description: 'Search and replace text occurrences with case-sensitive, match-whole-word, and regular expression (RegEx) support.',
    keywords: ['find and replace', 'replace text', 'regex search', 'batch replace', 'substitute'],
    path: '/text-tools/find-and-replace',
    iconName: 'Search',
    status: 'published'
  },
  {
    id: 'url-encoder-decoder',
    name: 'URL Encoder & Decoder',
    category: 'text-tools',
    subcategory: 'Text Cleaning & Conversion',
    description: 'Encode URI components and query strings or decode percent-encoded URLs safely in the browser.',
    keywords: ['url encode', 'url decode', 'percent encoding', 'uri component', 'query string'],
    path: '/text-tools/url-encoder-decoder',
    iconName: 'Link',
    status: 'published',
    popular: true
  },
  {
    id: 'base64-encoder-decoder',
    name: 'Base64 Encoder & Decoder',
    category: 'text-tools',
    subcategory: 'Text Cleaning & Conversion',
    description: 'Encode UTF-8 plain text to Base64 and decode Base64 strings with instant validation.',
    keywords: ['base64 encode', 'base64 decode', 'b64', 'binary to text', 'utf-8 base64'],
    path: '/text-tools/base64-encoder-decoder',
    iconName: 'Code',
    status: 'published',
    popular: true
  },
  {
    id: 'json-formatter-validator',
    name: 'JSON Formatter & Validator',
    category: 'text-tools',
    subcategory: 'Developer Tools',
    description: 'Prettify, minify, and validate JSON data with clear syntax error indicators and collapsible view.',
    keywords: ['json formatter', 'json validator', 'beautify json', 'minify json', 'json parser'],
    path: '/text-tools/json-formatter-validator',
    iconName: 'Braces',
    status: 'published',
    featured: true,
    popular: true
  },
  {
    id: 'markdown-previewer',
    name: 'Markdown Live Editor & HTML Converter',
    category: 'text-tools',
    subcategory: 'Developer Tools',
    description: 'Live side-by-side Markdown editor with formatted HTML preview, tables, checklists, and copy HTML button.',
    keywords: ['markdown previewer', 'markdown editor', 'md to html', 'gfm', 'live markdown'],
    path: '/text-tools/markdown-previewer',
    iconName: 'Eye',
    status: 'published'
  },
  {
    id: 'lorem-ipsum-generator',
    name: 'Lorem Ipsum Generator',
    category: 'text-tools',
    subcategory: 'Text Analysis & Formatting',
    description: 'Generate customizable placeholder dummy text in paragraphs, sentences, words, or lists.',
    keywords: ['lorem ipsum', 'dummy text', 'placeholder text', 'text generator', 'filler text'],
    path: '/text-tools/lorem-ipsum-generator',
    iconName: 'FileText',
    status: 'planned',
    popular: true
  },
  {
    id: 'slug-generator',
    name: 'URL Slug & Hashtag Generator',
    category: 'text-tools',
    subcategory: 'Text Cleaning & Conversion',
    description: 'Convert article titles and strings into clean, SEO-friendly URL slugs and social media hashtags.',
    keywords: ['slug generator', 'url slug', 'permalink', 'hashtag generator', 'seo url'],
    path: '/text-tools/slug-generator',
    iconName: 'Hash',
    status: 'published'
  }
];

export const PUBLISHED_TOOLS: ToolItem[] = ALL_TOOLS.filter(t => t.status === 'published');

export const getToolById = (id: string): ToolItem | undefined => {
  return ALL_TOOLS.find(t => t.id === id);
};

export const getToolsByCategory = (category: string): ToolItem[] => {
  return PUBLISHED_TOOLS.filter(t => t.category === category);
};

export const getFeaturedTools = (): ToolItem[] => {
  return PUBLISHED_TOOLS.filter(t => t.featured);
};

export const getPopularTools = (): ToolItem[] => {
  return PUBLISHED_TOOLS.filter(t => t.popular);
};

export const getRelatedTools = (currentTool: ToolItem, limit = 4): ToolItem[] => {
  return PUBLISHED_TOOLS.filter(
    t => t.id !== currentTool.id && (t.subcategory === currentTool.subcategory || t.category === currentTool.category)
  ).slice(0, limit);
};
