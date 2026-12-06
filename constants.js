const JOBS = {
  IMPORT_PROCESS: 'ImportProcess',
  IMPORT_PROCESS_CLEAN_FAIL: 'ImportProcessCleanFail',
  INPLIT_AND_SPLIT_PROCESS: 'SplitAndInplitProcess',
  WALLET_PROCESS: 'WalletProcess',
  RESET_WALLET_PROCESS: 'ResetWalletProcess',
  WALLET_RESTORE: 'WalletRestore',
  PROCESS_DIVIDEND_NOTIFICATION: 'ProcessDividendNotification',
  PROCESS_TOP_PURCHASES: 'ProcessTopPurchases'
}

const RENAME_TICKER_GOOGLE_SHEET = {
  'MATIC-POLYGON': 'MATIC'
}

const TRANSACTIONS = {
  MOVIMENTATIONS_OPERATIONS: [
    'Bonificação em Ativos',
    'Compra',
    'Compra Direitos de Subscrição',
    'Recibo de Subscrição em Andamento',
    'Venda',
    'Venda Direitos de Subscrição'
  ],
  PROVENTS_OPERATIONS: [
    'Aluguel',
    'Bonificação em Frações',
    'Dividendo',
    'JCP',
    'Rendimento',
    'Reembolso'
  ],
  BONIFICATION_IN_FRACTIONS: 'Bonificação em Frações'
}

const COLLECTION_NAME = {
  USER: 'user',
  EVENTS: 'events',
  TRANSACTIONS: 'transactions',
  PROVENTS: 'provents',
  PROVENTS_SUBSCRIBERS: 'provents_subscribers',
  IMPORT: 'import',
  SUBSCRIBERS: 'subscribe',
  SUBSCRIBERS_EVENTS: 'subscribe_events',
  SPLIT_INPLIT: 'split_inplit',
  AMORTIZATION: 'amortizations',
  WALLET: 'wallet',
  ANOTATIONS: 'anotations',
  WALLET_TIMELINE: 'wallet_timeline',
  WALLET_TIMELINE_IRPF: 'wallet_irpf',
  WALLET_RESTORES: 'wallet_restores',
  INVOICES: 'invoices',
  OBJECTIVES: 'objectives',
  CONFIGURATIONS: 'configurations',
  CHANGELOG: 'changelog',
  MYDASHBOARD: 'mydashboard',
  TRANSACTIONS_FIXED: 'transactions_fixed',
  BALANCER: 'balancer',
  WALLETS: 'wallets',
  RANKINGS: 'rankings'
}

const CLASS = {
  ACAO: 'Ação',
  FII: 'FII',
  FIAGRO: 'Fiagro',
  FI_INFRA: 'FI-INFRA',
  BDR: 'BDR',
  ETF: 'ETF',
  STOCK: 'STOCK',
  REIT: 'REIT',
  ETF_EUA: 'ETF-EXTERIOR',
  RENDA_FIXA: 'Renda Fixa',
  CRIPTOMOEDA: 'Criptomoeda',
  RENDA_FIXA_OUTROS: 'Renda Fixa - Outros'
}

const TABS = {
  INFORMACOES: 'A. Informações',
  B3: 'B. B3',
  IMPORT: 'C. Importar de Outra Versão',
  DASHBOARD: '0. Dashboard',
  DASHBOARD_CONSOLIDADO: '0.1. Dashboard Consolidado',
  MEUS_ATIVOS: '1. Meus Ativos',
  LANCAMENTO_B3: '2. Lançamentos (B3)',
  LANCAMENTO_MANUAL: '2.1. Lançamentos (Manual)',
  LANCAMENTO_CDB: '2.2. Lançamentos (CDB/LCI/LCA/LC/RDB/DEBÊNTURES)',
  EVOLUCAO_PATRIMONIAL: '2.3. Evolução Patrimonial',
  PROVENTOS: '3. Proventos',
  AMORTIZACOES: '4. Amortizações',
  CALENDARIO: '5. Calendário de Dividendos',
  BALANCEAMENTO: '6. Balanceamento da Carteira',
  BALANCEAMENTO_ATIVO: '6.1. Balanceamento da Carteira por Ativo',
  SIMULADOR_PM: '6.2. Simulador de Novo Preço Médio',
  PRECO_TETO: '7. Preço Teto',
  MEUS_OBJETIVOS: '8. Meus Objetivos',
  VENDAS: '9. Vendas',
  DARF: '10. DARF',
  BENS_DIREITOS: '11. IR Bens e Direitos',
  ANOTACOES: '11.1. Anotações',
  BASE_DADOS: '12. Base de Dados',
  TABELA_DINAMICA: '99. Tabela Dinamica',
  TABELA_DINAMICA_CONSOLIDADO: '99. Tabela Dinamica Consolidado',
  CODIGOS_IRPF: '12.1. Códigos IRPF',
  COTACAO: '99. Cotação',
  ALTAS: '99. Altas e Baixas',
  MOVIMENTACOES_CDB: '99. Movimentações (CDB/LCI/LCA/LC/RDB)',
  MOVIMENTACOES: '99. Movimentações'
}

const EVENTS = {
  IMPORT_TRANSATCION: 'import_transaction',
  IMPORT_TRANSATCION_SHEET: 'import_transaction_sheet',
  UPDATE_WALLET: 'update_wallet',
  STATUS: {
    AWAIT: 'await',
    PROCESSED: 'processed',
    PROCESSING: 'processing',
    FAIL: 'fail',
    AWAIT_VALIDATE: 'await_validate'
  }
}

const MOVIMENTATIONS_OPERATIONS_KEYS = {
  BONIFICACAO: 'Bonificação em Ativos',
  COMPRA: 'Compra',
  VENDA: 'Venda',
  COMPRA_DIREITO_SUBSCRICAO: 'Compra Direitos de Subscrição',
  RECIBO_DIREITO_SUBSCRICAO: 'Recibo de Subscrição em Andamento',
  VENDA_DIREITO_SUBSCRICAO: 'Venda Direitos de Subscrição'
}

const OPERATIONS = {
  VENDA: 'Venda',
  VENDA_DIREITOS: 'Venda Direitos de Subscrição',
  BONIFICACAO: 'Bonificação em Ativos',
  COMPRA: 'Compra',
  COMPRA_DIREITOS: 'Compra Direitos de Subscrição',
  RECIBO_DIREITOS: 'Recibo de Subscrição em Andamento'
}

const OPERATIONS_SALES = {
  DAY_TRADE: 'DAY TRADE',
  SWING_TRADE: 'SWING TRADE DE AÇÃO',
  FII_FIAGRO: 'VENDA DE FII/FIAGRO',
  BDR: 'VENDA DE BDR',
  EXTERNAL: 'VENDA DE AÇÃO ESTRANGEIRA',
  ETF: 'VENDA DE ETF',
  CRIPTO: 'VENDA DE CRIPTOMOEDA',
  RENDA_FIXA: 'RENDA FIXA',
  FI_INFRA: 'VENDA DE FI INFRA',
  SUBSCRIBERS: 'DIREITOS DE SUBSCRIÇÃO'
}

const MOVIMENTATIONS_SUBSCRIBERS = [
  MOVIMENTATIONS_OPERATIONS_KEYS.COMPRA_DIREITO_SUBSCRICAO,
  MOVIMENTATIONS_OPERATIONS_KEYS.VENDA_DIREITO_SUBSCRICAO,
  MOVIMENTATIONS_OPERATIONS_KEYS.RECIBO_DIREITO_SUBSCRICAO
]

const CLASS_EXTERNAL_LIST = [CLASS.ETF_EUA, CLASS.REIT, CLASS.STOCK]

/**
 * Classes elegíveis para o ranking de compras: renda variável + exterior.
 * Exclui renda fixa (Tesouro Direto), renda fixa "outros" e criptomoedas.
 */
const CLASS_RENDA_VARIAVEL_E_EXTERIOR = [
  CLASS.ACAO,
  CLASS.FII,
  CLASS.FIAGRO,
  CLASS.FI_INFRA,
  CLASS.BDR,
  CLASS.ETF,
  CLASS.STOCK,
  CLASS.REIT,
  CLASS.ETF_EUA
]

const CLASS_ACOES = [CLASS.ACAO, CLASS.ETF]

const CLASS_FIXED_LIST = [CLASS.RENDA_FIXA, CLASS.RENDA_FIXA_OUTROS]

const SUBSCRIBERS_IDS = [12, 13, 14, 15]

const MOVIMENTATIONS_WITHOUT_SUBSCRIBERS = [
  MOVIMENTATIONS_OPERATIONS_KEYS.BONIFICACAO,
  MOVIMENTATIONS_OPERATIONS_KEYS.COMPRA,
  MOVIMENTATIONS_OPERATIONS_KEYS.VENDA
]

/**
 * Definição de prefixos da plataforma mydashboard
 */
const MYDASH_PREFIX = {
  CRYPTO: 'CRYPTO'
}

export {
  TABS,
  COLLECTION_NAME,
  CLASS,
  EVENTS,
  JOBS,
  TRANSACTIONS,
  MOVIMENTATIONS_OPERATIONS_KEYS,
  MOVIMENTATIONS_SUBSCRIBERS,
  CLASS_EXTERNAL_LIST,
  CLASS_RENDA_VARIAVEL_E_EXTERIOR,
  CLASS_ACOES,
  CLASS_FIXED_LIST,
  SUBSCRIBERS_IDS,
  MOVIMENTATIONS_WITHOUT_SUBSCRIBERS,
  RENAME_TICKER_GOOGLE_SHEET,
  MYDASH_PREFIX,
  OPERATIONS,
  OPERATIONS_SALES
}
