import { writeFileSync } from 'node:fs'
import { fileURLToPath } from 'node:url'
import { dirname, join } from 'node:path'
import { generateIRPF } from '../irpf_report/index.js'
import { buildReportFixture } from '../test/fixtures/irpf-report-fixture.js'

/**
 * Gera o golden output do relatório IRPF a partir da implementação atual
 * (antes da centralização em `irpf_report`). O resultado é gravado em
 * `test/fixtures/irpf-report-golden.json` e consumido pelo teste de contrato,
 * travando o comportamento canônico contra regressões futuras.
 *
 * Uso: node scripts/generate-irpf-golden.mjs
 */
const __dirname = dirname(fileURLToPath(import.meta.url))
const outputPath = join(
  __dirname,
  '..',
  'test',
  'fixtures',
  'irpf-report-golden.json'
)

const result = {
  ricardo2025: generateIRPF({
    year: 2025,
    name: 'Ricardo',
    documentNumber: '01504299671',
    data: buildReportFixture()
  })
}

writeFileSync(outputPath, JSON.stringify(result, null, 2) + '\n', 'utf8')

console.log(`Golden gerado em: ${outputPath}`)
