import { describe, it } from 'node:test';
import assert from 'node:assert/strict';

// 1. EMI Formula Function
function calculateEMI(principal, annualRate, tenureYears) {
  if (tenureYears <= 0 || annualRate <= 0) return tenureYears > 0 ? principal / (tenureYears * 12) : 0;
  const monthlyRate = annualRate / 12 / 100;
  const totalMonths = tenureYears * 12;
  return (principal * monthlyRate * Math.pow(1 + monthlyRate, totalMonths)) / (Math.pow(1 + monthlyRate, totalMonths) - 1);
}

// 2. GST Formula Function
function calculateGST(amount, rate, type) {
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
function calculatePercentage(part, total) {
  if (total === 0) return 0;
  return (part / total) * 100;
}

function calculatePercentChange(oldVal, newVal) {
  if (oldVal === 0) return 0;
  return ((newVal - oldVal) / Math.abs(oldVal)) * 100;
}

// 4. CGPA Weighted Average
function calculateCGPA(semesters) {
  const totalCredits = semesters.reduce((acc, s) => acc + s.credits, 0);
  const weightedPoints = semesters.reduce((acc, s) => acc + s.gpa * s.credits, 0);
  return totalCredits > 0 ? weightedPoints / totalCredits : 0;
}

// 5. Attendance Calculation
function calculateAttendance(attended, total, targetPct) {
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
    const emi = calculateEMI(100000, 8.5, 20);
    assert.equal(Math.round(emi), 868);
  });

  it('handles zero interest loan without division by zero', () => {
    const emi = calculateEMI(12000, 0, 1);
    assert.equal(emi, 1000);
  });

  it('correctly calculates GST addition (exclusive 18%)', () => {
    const res = calculateGST(1000, 18, 'exclusive');
    assert.equal(res.original, 1000);
    assert.equal(res.gst, 180);
    assert.equal(res.total, 1180);
  });

  it('correctly calculates GST removal (inclusive 18%)', () => {
    const res = calculateGST(1180, 18, 'inclusive');
    assert.equal(Math.round(res.original), 1000);
    assert.equal(Math.round(res.gst), 180);
    assert.equal(res.total, 1180);
  });
});

describe('ALLTOOLS HUB – Mathematics & Percentage Test Suite', () => {
  it('calculates what percentage X is of Y', () => {
    assert.equal(calculatePercentage(25, 200), 12.5);
    assert.equal(calculatePercentage(0, 100), 0);
    assert.equal(calculatePercentage(50, 0), 0);
  });

  it('calculates percentage increase and decrease', () => {
    assert.equal(calculatePercentChange(100, 150), 50);
    assert.equal(calculatePercentChange(100, 80), -20);
  });
});

describe('ALLTOOLS HUB – Student Academic & Attendance Test Suite', () => {
  it('calculates weighted CGPA accurately', () => {
    const semesters = [
      { gpa: 8.5, credits: 20 },
      { gpa: 9.0, credits: 22 }
    ];
    const cgpa = calculateCGPA(semesters);
    assert.equal(cgpa.toFixed(2), '8.76');
  });

  it('calculates attendance bunk allowance when above 75% target', () => {
    const res = calculateAttendance(45, 50, 75);
    assert.equal(res.isAbove, true);
    assert.equal(res.classesCanBunk, 10);
  });

  it('calculates attendance classes required when below 75% target', () => {
    const res = calculateAttendance(30, 50, 75);
    assert.equal(res.isAbove, false);
    assert.equal(res.classesToAttend, 30);
  });
});

describe('ALLTOOLS HUB – Text Analysis and Unicode Test Suite', () => {
  it('correctly counts words and characters including emojis and Unicode', () => {
    const text = 'Hello world! 🚀 Exploring ALLTOOLS HUB.';
    const words = text.trim().split(/\s+/).length;
    const chars = text.length;
    assert.equal(words, 6);
    assert.equal(chars, 39);
  });

  it('generates clean SEO URL slugs', () => {
    const generateSlug = (s) =>
      s
        .toLowerCase()
        .normalize('NFD')
        .replace(/[\u0300-\u036f]/g, '')
        .replace(/[^a-z0-9\s-]/g, ' ')
        .trim()
        .split(/\s+/)
        .join('-');
    assert.equal(generateSlug('How to Calculate Home Loan EMI in 2026!'), 'how-to-calculate-home-loan-emi-in-2026');
  });

  it('removes duplicate lines cleanly in Text Cleaner', () => {
    const lines = ['Apple', 'Banana', 'Apple', 'Orange'];
    const deduped = Array.from(new Set(lines));
    assert.deepEqual(deduped, ['Apple', 'Banana', 'Orange']);
  });
});

describe('ALLTOOLS HUB – Phase 2 Calculators & Business Test Suite', () => {
  it('calculates Simple Interest accurately', () => {
    const principal = 10000;
    const rate = 7.5;
    const years = 3;
    const si = (principal * rate * years) / 100;
    assert.equal(si, 2250);
    assert.equal(principal + si, 12250);
  });

  it('calculates Compound Interest accurately (monthly compounding)', () => {
    const P = 10000;
    const r = 0.06;
    const n = 12;
    const t = 3;
    const A = P * Math.pow(1 + r / n, n * t);
    assert.equal(A.toFixed(2), '11966.81');
  });

  it('calculates stacked Discount and Tax accurately', () => {
    const original = 100;
    const afterFirst = original * (1 - 0.2); // 80
    const afterExtra = afterFirst * (1 - 0.1); // 72
    const withTax = afterExtra * 1.1; // 79.2
    assert.equal(afterExtra, 72);
    assert.equal(Number(withTax.toFixed(2)), 79.2);
  });

  it('calculates Tip & Split Bill per person', () => {
    const bill = 120;
    const tip = bill * 0.15;
    const total = bill + tip;
    assert.equal(tip, 18);
    assert.equal(total / 3, 46);
  });

  it('calculates Mean, Median, and Mode accurately', () => {
    const nums = [12, 18, 24, 24, 30, 42];
    const mean = nums.reduce((a, b) => a + b, 0) / nums.length;
    const sorted = [...nums].sort((a, b) => a - b);
    const median = (sorted[2] + sorted[3]) / 2;
    assert.equal(mean, 25);
    assert.equal(median, 24);
  });

  it('calculates Break-Even units and revenue accurately', () => {
    const fixed = 15000;
    const variable = 25;
    const price = 60;
    const margin = price - variable;
    const units = Math.ceil(fixed / margin);
    assert.equal(margin, 35);
    assert.equal(units, 429);
  });

  it('calculates required final exam grade accurately', () => {
    // 88*30 + 82*30 + 91*10 = 2640 + 2460 + 910 = 6010 across 70% weight
    // Target 85% overall -> 8500 total weighted points -> need 2490 / 30 = 83%
    const weightedSum = 88 * 30 + 82 * 30 + 91 * 10;
    const required = (85 * 100 - weightedSum) / 30;
    assert.equal(required, 83);
  });
});
