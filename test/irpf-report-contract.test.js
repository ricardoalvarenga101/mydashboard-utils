import { test } from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { fileURLToPath } from 'node:url'
import { dirname, join } from 'node:path'
import { generateIRPF } from '../irpf_report/index.js'
import { buildReportFixture } from './fixtures/irpf-report-fixture.js'

const __dirname = dirname(fileURLToPath(import.meta.url))
const goldenPath = join(__dirname, 'fixtures', 'irpf-report-golden.json')
const golden = JSON.parse(readFileSync(goldenPath, 'utf8'))

/**
 * Testes de contrato do relatório IRPF.
 *
 * Garantem paridade de resultado entre a implementação atual e a futura
 * (após a centralização em `irpf_report`). Qualquer divergência no resultado
 * faz o teste falhar e impede o merge.
 */

test('generateIRPF produz a mesma docDefinition do golden (paridade)', () => {
  const result = generateIRPF({
    year: 2025,
    name: 'Ricardo',
    documentNumber: '01504299671',
    data: buildReportFixture()
  })
  // O contrato real é o JSON serializado (salvo no bucket); normaliza ambos os
  // lados para comparar o comportamento serializável.
  assert.deepEqual(JSON.parse(JSON.stringify(result)), golden.ricardo2025)
})
