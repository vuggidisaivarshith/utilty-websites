import { describe, it, expect } from 'vitest';

// 1. EMI Formula Function
function calculateEMI(principal: number, annualRate: number, tenureYears: number) {
  if (tenureYears <= 0 || annualRate <= 0) return tenureYears > 0 ? principal / (tenureYears * 12) : 0;
  const monthlyRate = annualRate / 12 / 100;
  const totalMonths = tenureYears * 12;
  return (principal * monthlyRate * Math.pow(1 + monthlyRate, totalMonths)) / (Math.pow(1 + monthlyRate, totalMonths) - 1);
}

// 2. GST Formula Function
function calculateGST(amount: number, rate: number, type: 'exclusive' | 'inclusive') {
  if (type === 'exclusive') {
    const gst = (amount * rate) / 100;
    return { original: amount, gst, total: amount + gst };
  } else {
    const original = (amount * 100) / (100 + rate);
    const gst = amount - original;
    return { original, gst, total: amount };
  }
}

// 3. Percentage Formula Function
function calculatePercentage(part: number, total: number) {
  if (total === 0) return 0;
  return (part / total) * 100;
}

function calculatePercentChange(oldVal: number, newVal: number) {
  if (oldVal === 0) return 0;
  return ((newVal - oldVal) / Math.abs(oldVal)) * 100;
}

// 4. CGPA Weighted Average
function calculateCGPA(semesters: Array<{ gpa: number; credits: number }>) {
  const totalCredits = semesters.reduce((acc, s) => acc + s.credits, 0);
  const weightedPoints = semesters.reduce((acc, s) => acc + s.gpa * s.credits, 0);
  return totalCredits > 0 ? weightedPoints / totalCredits : 0;
}

// 5. Attendance Calculation
function calculateAttendance(attended: number, total: number, targetPct: number) {
  const currentPct = total > 0 ? (attended / total) * 100 : 0;
  const isAbove = currentPct >= targetPct;
  const targetDecimal = targetPct / 100;

  let classesToAttend = 0;
  if (!isAbove && targetPct < 100) {
    classesToAttend = Math.max(0, Math.ceil((targetDecimal * total - attended) / (1 - targetDecimal)));
  }

  let classesCanBunk = 0;
  if (isAbove && targetPct > 0) {
    classesCanBunk = Math.max(0, Math.floor(attended / targetDecimal - total));
  }

  return { currentPct, isAbove, classesToAttend, classesCanBunk };
}

describe('ALLTOOLS HUB – Financial Calculators Test Suite', () => {
  it('correctly calculates standard Home Loan EMI', () => {
    // $100,000 for 20 years at 8.5%
    const emi = calculateEMI(100000, 8.5, 20);
    expect(Math.round(emi)).toBe(868);
  });

  it('handles zero interest loan without division by zero', () => {
    const emi = calculateEMI(12000, 0, 1);
    expect(emi).toBe(1000);
  });

  it('correctly calculates GST addition (exclusive 18%)', () => {
    const res = calculateGST(1000, 18, 'exclusive');
    expect(res.original).toBe(1000);
    expect(res.gst).toBe(180);
    expect(res.total).toBe(1180);
  });

  it('correctly calculates GST removal (inclusive 18%)', () => {
    const res = calculateGST(1180, 18, 'inclusive');
    expect(Math.round(res.original)).toBe(1000);
    expect(Math.round(res.gst)).toBe(180);
    expect(res.total).toBe(1180);
  });
});

describe('ALLTOOLS HUB – Mathematics & Percentage Test Suite', () => {
  it('calculates what percentage X is of Y', () => {
    expect(calculatePercentage(25, 200)).toBe(12.5);
    expect(calculatePercentage(0, 100)).toBe(0);
    expect(calculatePercentage(50, 0)).toBe(0);
  });

  it('calculates percentage increase and decrease', () => {
    expect(calculatePercentChange(100, 150)).toBe(50);
    expect(calculatePercentChange(100, 80)).toBe(-20);
  });
});

describe('ALLTOOLS HUB – Student Academic & Attendance Test Suite', () => {
  it('calculates weighted CGPA accurately', () => {
    const semesters = [
      { gpa: 8.5, credits: 20 },
      { gpa: 9.0, credits: 22 }
    ];
    // (8.5*20 + 9.0*22) / 42 = (170 + 198) / 42 = 368 / 42 = 8.7619
    const cgpa = calculateCGPA(semesters);
    expect(cgpa.toFixed(2)).toBe('8.76');
  });

  it('calculates attendance bunk allowance when above 75% target', () => {
    // 45 attended out of 50 = 90%. Target = 75%.
    // 45 / 0.75 = 60 total allowed. 60 - 50 = 10 classes can be bunked safely.
    const res = calculateAttendance(45, 50, 75);
    expect(res.isAbove).toBe(true);
    expect(res.classesCanBunk).toBe(10);
  });

  it('calculates attendance classes required when below 75% target', () => {
    // 30 attended out of 50 = 60%. Target = 75%.
    // (0.75 * 50 - 30) / (1 - 0.75) = (37.5 - 30) / 0.25 = 7.5 / 0.25 = 30
    const res = calculateAttendance(30, 50, 75);
    expect(res.isAbove).toBe(false);
    expect(res.classesToAttend).toBe(30);
  });
});

describe('ALLTOOLS HUB – Text Analysis and Unicode Test Suite', () => {
  it('correctly counts words and characters including emojis and Unicode', () => {
    const text = 'Hello world! 🚀 Exploring ALLTOOLS HUB.';
    const words = text.trim().split(/\s+/).length;
    const chars = text.length;
    expect(words).toBe(5);
    expect(chars).toBe(39);
  });
});
