import { TABS } from '../index.js';
import { generateIRPF } from '../irpf_report/index.js';
import {mockRicardo2025} from '../irpf_report/mocks/fullData.js'

console.log('TABS keys count', Object.keys(TABS).length);
console.log('generateIRPF type', typeof generateIRPF);

// quick no-data call (should handle empty data)
try {
  const pdf = generateIRPF({ year: 2025, name: 'Test', documentNumber: '00000000000', data: mockRicardo2025 });
  console.log('generateIRPF returned', typeof pdf);
} catch (err) {
  console.error('Error calling generateIRPF:', err && err.stack ? err.stack : err);
}
