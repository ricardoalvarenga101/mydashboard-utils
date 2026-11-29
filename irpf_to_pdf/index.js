/**
 * Alias de compatibilidade.
 *
 * Mantém o subpath `irpf_to_pdf` funcionando após o rename para `irpf_report`.
 * Re-exporta o composer renomeado; remove-se este alias quando os consumidores
 * migrarem para `irpf_report`.
 */
export * from '../irpf_report/index.js'
