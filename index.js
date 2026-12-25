'use strict';
// EMI for a reducing-balance loan. principal in rupees, annualRatePct e.g. 8.5, years e.g. 20.
function emi(principal, annualRatePct, years) {
  if (!(principal > 0) || !(years > 0) || annualRatePct < 0) throw new Error('invalid input');
  const n = Math.round(years * 12);
  const r = annualRatePct / 1200;
  if (r === 0) return Math.round(principal / n);
  return Math.round((principal * r * Math.pow(1 + r, n)) / (Math.pow(1 + r, n) - 1));
}
// Estimate only: caller supplies the state rates. Returns rounded rupee amounts.
function stampDutyEstimate(propertyValue, stampDutyPct, registrationPct) {
  if (!(propertyValue > 0) || stampDutyPct < 0 || registrationPct < 0) throw new Error('invalid input');
  const stampDuty = Math.round((propertyValue * stampDutyPct) / 100);
  const registration = Math.round((propertyValue * registrationPct) / 100);
  return { stampDuty, registration, total: stampDuty + registration };
}
// Indian digit grouping: last 3 digits, then groups of 2.
function formatINR(amount) {
  const neg = amount < 0;
  const s = String(Math.abs(Math.round(amount)));
  if (s.length <= 3) return (neg ? '-' : '') + s;
  const last3 = s.slice(-3);
  let rest = s.slice(0, -3);
  const parts = [];
  while (rest.length > 2) { parts.unshift(rest.slice(-2)); rest = rest.slice(0, -2); }
  if (rest) parts.unshift(rest);
  return (neg ? '-' : '') + parts.join(',') + ',' + last3;
}
module.exports = { emi, stampDutyEstimate, formatINR };
