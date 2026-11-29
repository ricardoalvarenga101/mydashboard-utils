import { mockRicardo2025 } from '../../irpf_report/mocks/fullData.js'

/**
 * Fixture de entrada (reportJSON) para os testes de contrato do relatório IRPF.
 *
 * Reusa o mock real `mockRicardo2025` (sells/provents/itensWalletFiltered/cdbs/
 * tds/reembolso) e devolve um clone profundo para evitar mutação acidental, já
 * que a composição pode alterar o objeto de entrada (ex.: `composeProvents`
 * remove `provents.external`).
 */
const buildReportFixture = () => JSON.parse(JSON.stringify(mockRicardo2025))

export { buildReportFixture }
