export interface GuideArticle {
  slug: string;
  title: string;
  category: string;
  readTime: string;
  summary: string;
  relatedToolIds: string[];
  sections: Array<{
    heading: string;
    body: string;
    formula?: string;
    example?: string;
  }>;
}

export const GUIDES: GuideArticle[] = [
  {
    slug: 'how-emi-is-calculated',
    title: 'How Home & Personal Loan EMI Is Calculated',
    category: 'Financial Calculators',
    readTime: '4 min read',
    summary: 'Understand the standard reducing-balance amortization formula used by banks to compute monthly loan installments, and how tenure affects total interest.',
    relatedToolIds: ['emi-calculator', 'home-loan-calculator', 'simple-interest-calculator'],
    sections: [
      {
        heading: 'The Standard EMI Formula',
        body: 'Banks and financial institutions calculate Equated Monthly Installments (EMI) using a reducing-balance formula. Each monthly payment covers both the interest accrued on the remaining principal and a portion of the principal itself.',
        formula: 'EMI = P × r × (1 + r)^n / ((1 + r)^n - 1)',
        example: 'For a $100,000 loan (P) at 8.5% annual interest (r = 0.085 / 12 = 0.007083) over 20 years (n = 240 months), the monthly EMI is $867.82.'
      },
      {
        heading: 'How Tenure Impacts Total Interest',
        body: 'Choosing a longer loan tenure lowers your monthly obligation, making cash flow easier to manage. However, because interest compounds on the outstanding principal each month, a longer tenure substantially increases total interest paid over the life of the loan.'
      }
    ]
  },
  {
    slug: 'simple-vs-compound-interest',
    title: 'Simple Interest vs. Compound Interest Explained',
    category: 'Financial Calculators',
    readTime: '4 min read',
    summary: 'Learn the mathematical difference between linear simple interest and exponential compounding, and when each applies to loans and investments.',
    relatedToolIds: ['simple-interest-calculator', 'compound-interest-calculator', 'sip-calculator'],
    sections: [
      {
        heading: 'Simple Interest',
        body: 'Simple interest is calculated strictly on the original principal amount. It grows linearly over time and is commonly used in short-term personal notes, auto loans, and fixed-coupon bonds.',
        formula: 'I = (P × R × T) / 100',
        example: '$10,000 at 6% for 3 years yields $1,800 in simple interest ($600 per year).'
      },
      {
        heading: 'Compound Interest',
        body: 'Compound interest earns interest on both the original principal and previously accumulated interest. Higher compounding frequencies (monthly or daily) yield higher effective annual returns.',
        formula: 'A = P × (1 + r/n)^(n×t)',
        example: '$10,000 at 6% compounded monthly for 3 years grows to $11,966.81 ($1,966.81 total interest).'
      }
    ]
  },
  {
    slug: 'how-to-calculate-cgpa',
    title: 'How to Calculate CGPA and Convert to Percentage',
    category: 'Student Tools',
    readTime: '3 min read',
    summary: 'A step-by-step guide to credit-weighted GPA/CGPA calculations on 10.0 and 4.0 grading scales.',
    relatedToolIds: ['cgpa-calculator', 'grade-percentage-calculator', 'attendance-calculator'],
    sections: [
      {
        heading: 'Credit-Weighted Averaging',
        body: 'Cumulative Grade Point Average (CGPA) is not a simple arithmetic mean of course grades. Courses with higher credit hours carry proportionally greater weight in your final average.',
        formula: 'CGPA = Σ (Course Credits × Grade Point) / Σ (Total Credits)',
        example: 'A 4-credit course with grade 9 and a 2-credit course with grade 7 yield (36 + 14) / 6 = 8.33 CGPA.'
      }
    ]
  },
  {
    slug: 'attendance-percentage-guide',
    title: 'How College Attendance Percentage & Safe Bunks Work',
    category: 'Student Tools',
    readTime: '3 min read',
    summary: 'Calculate how many classes you can miss while staying above a 75% threshold, or how many consecutive classes are needed to recover from a shortage.',
    relatedToolIds: ['attendance-calculator', 'exam-countdown', 'pomodoro-timer'],
    sections: [
      {
        heading: 'Minimum Attendance Recovery Formula',
        body: 'If your current attendance is below your institution target (commonly 75%), each new class you attend increases both your attended count and total held count by 1.',
        formula: 'Required Classes = ceil((Target% × Total - Attended) / (1 - Target%))',
        example: 'With 20 attended out of 30 classes (66.7%), reaching 75% requires attending (0.75×30 - 20) / 0.25 = 10 consecutive classes.'
      }
    ]
  },
  {
    slug: 'profit-margin-vs-markup',
    title: 'Profit Margin vs. Markup: Avoiding Pricing Mistakes',
    category: 'Business Tools',
    readTime: '4 min read',
    summary: 'Understand why a 50% markup only produces a 33.3% gross profit margin, and how to price products accurately.',
    relatedToolIds: ['business-pricing-calculator', 'break-even-calculator', 'gst-invoice-generator'],
    sections: [
      {
        heading: 'Margin vs. Markup Formulas',
        body: 'Profit margin measures profit as a percentage of the final selling price, while markup measures profit as a percentage of your unit cost.',
        formula: 'Margin % = ((Price - Cost) / Price) × 100  |  Markup % = ((Price - Cost) / Cost) × 100',
        example: 'If an item costs $40 and sells for $60, your profit is $20. Markup is 50% ($20/$40), but gross margin is 33.3% ($20/$60).'
      }
    ]
  },
  {
    slug: 'social-media-image-dimensions',
    title: 'Recommended Image Dimensions & Formats for Social Media',
    category: 'Social & Image Tools',
    readTime: '4 min read',
    summary: 'Reference guide to aspect ratios and pixel dimensions for Instagram, YouTube, LinkedIn, and Facebook, plus choosing between WebP, JPG, and PNG.',
    relatedToolIds: ['social-media-resizer', 'image-compressor', 'image-format-converter'],
    sections: [
      {
        heading: 'Standard Platform Dimensions',
        body: 'Using exact platform aspect ratios prevents automatic cropping and compression artifacts. Standard sizes include: Instagram Square (1080×1080), Instagram Portrait/Reel (1080×1920), YouTube Thumbnail (1280×720), and LinkedIn Link Share (1200×627).'
      },
      {
        heading: 'Choosing JPG vs. PNG vs. WebP',
        body: 'Use JPG for photographs with smooth gradients, PNG for logos or graphics requiring crisp edges and transparency, and WebP for web pages where 25–35% smaller file sizes improve Core Web Vitals.'
      }
    ]
  },
  {
    slug: 'json-formatting-and-url-encoding',
    title: 'JSON Syntax Rules & URL Encoding Explained',
    category: 'Text & Developer Tools',
    readTime: '3 min read',
    summary: 'Common JSON syntax pitfalls (trailing commas, single quotes) and why percent-encoding is required for URL query parameters.',
    relatedToolIds: ['json-formatter-validator', 'url-encoder-decoder', 'markdown-previewer'],
    sections: [
      {
        heading: 'Strict JSON Rules',
        body: 'Unlike JavaScript object literals, valid JSON requires double-quoted property keys, double-quoted strings, and strictly forbids trailing commas or comments.'
      },
      {
        heading: 'Why URL Encoding Matters',
        body: 'Characters like spaces, &, ?, and = have special structural meaning in URLs. Percent-encoding converts unsafe characters into UTF-8 %XX sequences so API parameters transmit reliably.'
      }
    ]
  }
];

export const getGuideBySlug = (slug: string): GuideArticle | undefined =>
  GUIDES.find((g) => g.slug === slug);
