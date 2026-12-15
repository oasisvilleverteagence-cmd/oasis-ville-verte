export interface MortgageInput {
  propertyPrice: number; // in MAD
  downPayment: number; // in MAD
  durationYears: number; // e.g. 15, 20, 25
  annualInterestRate: number; // e.g. 4.5%
}

export interface MortgageResult {
  monthlyPayment: number;
  principalAmount: number;
  downPaymentPercent: number;
  totalInterest: number;
  totalPaid: number;
  amortizationBreakdown?: {
    principalPercent: number;
    interestPercent: number;
  };
}

/**
 * Standard mortgage payment calculation
 */
export function calculateMortgage(input: MortgageInput): MortgageResult {
  const { propertyPrice, downPayment, durationYears, annualInterestRate } = input;

  const validPrice = Math.max(0, propertyPrice || 0);
  const validDownPayment = Math.min(validPrice, Math.max(0, downPayment || 0));
  const principalAmount = Math.max(0, validPrice - validDownPayment);
  const validYears = Math.max(1, Math.min(30, durationYears || 20));
  const months = validYears * 12;
  const annualRate = Math.max(0.1, annualInterestRate || 4.5);
  const monthlyRate = annualRate / 100 / 12;

  if (principalAmount <= 0) {
    return {
      monthlyPayment: 0,
      principalAmount: 0,
      downPaymentPercent: 100,
      totalInterest: 0,
      totalPaid: 0,
      amortizationBreakdown: { principalPercent: 100, interestPercent: 0 },
    };
  }

  // M = P * (r * (1 + r)^n) / ((1 + r)^n - 1)
  const numerator = monthlyRate * Math.pow(1 + monthlyRate, months);
  const denominator = Math.pow(1 + monthlyRate, months) - 1;
  const monthlyPayment = Math.round(principalAmount * (numerator / denominator));

  const totalPaid = Math.round(monthlyPayment * months);
  const totalInterest = Math.max(0, totalPaid - principalAmount);
  const downPaymentPercent = validPrice > 0 ? Math.round((validDownPayment / validPrice) * 100) : 0;

  const principalPercent = totalPaid > 0 ? Math.round((principalAmount / totalPaid) * 100) : 100;
  const interestPercent = totalPaid > 0 ? 100 - principalPercent : 0;

  return {
    monthlyPayment,
    principalAmount,
    downPaymentPercent,
    totalInterest,
    totalPaid,
    amortizationBreakdown: {
      principalPercent,
      interestPercent,
    },
  };
}
