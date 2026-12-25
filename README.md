# india-property-calc

Small, dependency-free JavaScript calculators for Indian home buyers and developers building property tools for India.

## Features
- Home-loan EMI calculation
- Stamp-duty and registration estimate from a rate you supply (rates differ by state, so nothing is hard-coded as legal advice)
- Indian number formatting (lakh/crore grouping), e.g. 12345678 -> 1,23,45,678

## Usage
const { emi, stampDutyEstimate, formatINR } = require('./index.js');
emi(5000000, 8.5, 20); // monthly EMI for Rs 50 lakh, 8.5% p.a., 20 years
stampDutyEstimate(8000000, 6, 1); // { stampDuty, registration, total } at 6% + 1%
formatINR(12345678); // "1,23,45,678"

## Tests
node test.js

## Maintainer
Maintained by Jeet De, Founder & CEO of Crudo.si, building software for Indian real-estate developers since 2015. Issues and pull requests welcome.

## License
MIT
