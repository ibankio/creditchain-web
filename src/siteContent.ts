export const heroStats = [
  {
    value: '~600ms',
    label: 'Optimistic finality',
    note: 'Jolteon BFT targets a fast three-round path for settlement.',
  },
  {
    value: '10,000+',
    label: 'Simple transfer TPS',
    note: 'Designed for high-throughput simple flows and 2,000+ complex Move transactions.',
  },
  {
    value: '6 native',
    label: 'Stablecoins at genesis',
    note: 'IUSD, IEUR, IJPY, IGBP, ICNY, and ICAD ship as the Big 6.',
  },
  {
    value: '3 surfaces',
    label: 'Chain, explorer, and SDK',
    note: 'CreditChain Core, Creditscan, and the TypeScript SDK form one builder stack.',
  },
] as const

export const tickerItems = [
  'Jolteon BFT consensus',
  'Move smart contracts',
  'BlockSTM parallel execution',
  'Stablecoin factory',
  'Creditscan explorer',
  'creditchain-ts-sdk',
  'Cross-chain bridge',
  'Operator docs',
] as const

export const productSuite = [
  {
    badge: 'Layer 1 protocol',
    title: 'CreditChain Core',
    summary:
      'The public settlement layer for stablecoins, digital assets, and programmable finance.',
    href: 'https://www.creditchain.org/docs',
    linkLabel: 'Protocol docs',
    secondaryHref: 'https://github.com/ibankio/creditchain',
    secondaryLabel: 'View source',
    points: [
      'CCC gas token, Move VM, BlockSTM execution, and Jolteon BFT consensus',
      'Stablecoin factory, settlement, clearing, bridge, compliance, and custody modules',
      'Deployment paths for public, consortium, private enterprise, and sovereign networks',
    ],
  },
  {
    badge: 'Production explorer',
    title: 'Creditscan',
    summary:
      'The blockchain browser for accounts, blocks, transactions, validators, and analytics.',
    href: 'https://creditscan.creditchain.org',
    linkLabel: 'Open Creditscan',
    secondaryHref: 'https://www.creditchain.org/creditscan',
    secondaryLabel: 'Open /creditscan',
    points: [
      'REST plus indexer-backed explorer with multi-network support',
      'Mainnet, testnet, devnet, and local selection from the browser or query params',
      'Production-ready requirements for RPC, indexer, GraphQL, and analytics services',
    ],
  },
  {
    badge: 'Developer SDK',
    title: 'creditchain-ts-sdk',
    summary:
      'Typed client tooling for transactions, assets, accounts, and custom endpoints.',
    href: 'https://www.creditchain.org/docs',
    linkLabel: 'SDK docs',
    secondaryHref: 'https://docs.creditchain.org',
    secondaryLabel: 'Docs hub',
    points: [
      'CreditChain and CreditChainConfig entrypoints for network-aware clients',
      'Transaction build, simulate, sign, submit, and account management workflows',
      'Examples for local nodes, sponsored transactions, asset transfers, and custom clients',
    ],
  },
] as const

export const capabilities = [
  {
    index: '01',
    title: 'One-click stablecoin issuance',
    text: 'Create institution-branded stablecoins through a single transaction using Move Fungible Asset V2 instead of publishing a new module for every asset.',
  },
  {
    index: '02',
    title: 'Financial-grade settlement primitives',
    text: 'Settlement, clearing, reserve attestation, compliance gates, and custody modules are positioned as first-class parts of the protocol stack.',
  },
  {
    index: '03',
    title: 'Explorer and SDK in the same release train',
    text: 'Creditscan and the TypeScript SDK are documented alongside the chain so operators and builders see one coherent production surface.',
  },
  {
    index: '04',
    title: 'Flexible operating models',
    text: 'Deploy the same architecture as a public network, consortium rail, private enterprise chain, or sovereign financial stack.',
  },
] as const

export const launchSurfaces = [
  {
    title: 'docs.creditchain.org',
    text: 'Protocol, explorer, SDK, and operator guidance under one documentation entrypoint.',
  },
  {
    title: 'Creditscan',
    text: 'Production explorer available at creditscan.creditchain.org and creditchain.org/creditscan.',
  },
  {
    title: 'creditchain-ts-sdk',
    text: 'Typed SDK for transactions, assets, indexing, and network-aware application clients.',
  },
] as const

export const stablecoins = [
  {
    symbol: 'IUSD',
    name: 'iBank US Dollar',
    peg: 'USD',
    iso: '840',
    decimals: '6',
    role: 'Primary settlement currency for global dollar flows.',
    tone: 'linear-gradient(90deg, #2041ff, #36c2ff)',
  },
  {
    symbol: 'IEUR',
    name: 'iBank Euro',
    peg: 'EUR',
    iso: '978',
    decimals: '6',
    role: 'Eurozone settlement rail for institutional transfers.',
    tone: 'linear-gradient(90deg, #36c2ff, #7ed8ff)',
  },
  {
    symbol: 'IJPY',
    name: 'iBank Japanese Yen',
    peg: 'JPY',
    iso: '392',
    decimals: '0',
    role: 'Asia-Pacific settlement with yen-native denomination.',
    tone: 'linear-gradient(90deg, #f1c232, #ffd774)',
  },
  {
    symbol: 'IGBP',
    name: 'iBank British Pound',
    peg: 'GBP',
    iso: '826',
    decimals: '6',
    role: 'Sterling settlement for UK and Commonwealth corridors.',
    tone: 'linear-gradient(90deg, #8191ff, #5b70ff)',
  },
  {
    symbol: 'ICNY',
    name: 'iBank Chinese Yuan',
    peg: 'CNY',
    iso: '156',
    decimals: '6',
    role: 'Greater China and Belt-and-Road oriented settlement asset.',
    tone: 'linear-gradient(90deg, #ff8f9f, #ff6262)',
  },
  {
    symbol: 'ICAD',
    name: 'iBank Canadian Dollar',
    peg: 'CAD',
    iso: '124',
    decimals: '6',
    role: 'North American and commodity-linked treasury flows.',
    tone: 'linear-gradient(90deg, #6fdc9a, #17b978)',
  },
] as const

export const heritage = [
  'Facebook Libra (2019)',
  'Diem (2020)',
  'Aptos (2022)',
  'CreditChain (2026)',
] as const

export const modules = [
  'stablecoin_factory',
  'stablecoin_registry',
  'stablecoin_swap',
  'settlement',
  'clearing',
  'bridge',
  'oracle',
  'compliance',
  'agent_registry',
  'vault',
] as const

export const stablecoinSteps = [
  {
    title: 'Create',
    text: 'Issue a branded stablecoin through the factory module without deploying a new contract per coin.',
  },
  {
    title: 'Govern',
    text: 'Attach issuer controls, reserve attestations, rate limits, freezes, and compliance policies.',
  },
  {
    title: 'Settle',
    text: 'Use the same asset across bridge, clearing, DvP settlement, and multi-currency treasury flows.',
  },
] as const

export const architectureLayers = [
  {
    label: 'Interface',
    detail: 'REST API, gRPC indexer streaming, and WebSocket event delivery.',
  },
  {
    label: 'Ordering',
    detail: 'Mempool and DAG-backed Jolteon consensus for block agreement.',
  },
  {
    label: 'Execution',
    detail: 'BlockSTM parallel execution and the Move VM resource model.',
  },
  {
    label: 'Financial modules',
    detail: 'Stablecoin factory, settlement, bridge, compliance, oracle, and custody.',
  },
  {
    label: 'State',
    detail: 'RocksDB, Jellyfish Merkle Tree, and transaction accumulator proofs.',
  },
  {
    label: 'Network',
    detail: 'Noise protocol transport across validator meshes and full-node sync.',
  },
] as const

export const quickstart = [
  '# Build from source',
  'cargo build --release -p creditchain-node',
  '',
  '# Boot a local 4-validator devnet',
  'cargo run -p creditchain-localnet -- run \\',
  '  --num-validators 4 \\',
  '  --chain-id 52227 \\',
  '  --with-faucet',
  '',
  '# Verify node health',
  'curl http://localhost:8080/v1/-/healthy',
] as const

export const roadmap = [
  'P0 fork verification',
  'P1 crate rebranding',
  'P2 CCC tokenomics',
  'P3 stablecoin modules',
  'P4 settlement and clearing',
  'P5 bridge',
  'P6 compliance and AI agents',
  'P7 testnet hardening',
  'P8 enterprise toolkit',
  'P9 stablecoin factory',
] as const

export const deploymentModels = [
  {
    validators: '50-500 validators',
    title: 'Public mainnet',
    detail: 'Global settlement network with open staking and broad validator participation.',
  },
  {
    validators: '7-21 validators',
    title: 'Consortium',
    detail: 'Invited institutional network for inter-bank settlement and controlled interoperability.',
  },
  {
    validators: '4-7 validators',
    title: 'Private enterprise',
    detail: 'Internal treasury, business-unit settlement, and controlled tokenized asset flows.',
  },
  {
    validators: 'Government-operated',
    title: 'Sovereign',
    detail: 'National or regional digital currency deployments under sovereign administration.',
  },
  {
    validators: 'Core + satellite nodes',
    title: 'Hybrid',
    detail: 'Multi-national operating model for institutions that need both shared and local rails.',
  },
] as const

export const docsCollections = [
  {
    title: 'Protocol and architecture',
    text: 'Core chain design, token model, Move modules, bridge, security model, and deployment guidance.',
    tags: ['Architecture', 'Bridge', 'Operations'],
  },
  {
    title: 'Creditscan browser',
    text: 'Network selection, environment variables, indexer requirements, analytics, and production deployment notes.',
    tags: ['Explorer', 'GraphQL', 'Analytics'],
  },
  {
    title: 'TypeScript SDK',
    text: 'Installation, CreditChainConfig setup, transaction flows, local development, and examples.',
    tags: ['TypeScript', 'API', 'Examples'],
  },
  {
    title: 'Website and content system',
    text: 'Canonical product summaries and content references that can be reused across the main site and docs portal.',
    tags: ['Website', 'Content', 'Docs portal'],
  },
] as const

export const designSeries = [
  {
    title: 'Architecture overview',
    path: 'docs/01_CREDITCHAIN_ARCHITECTURE.md',
    url: 'https://github.com/ibankio/creditchain/blob/main/docs/01_CREDITCHAIN_ARCHITECTURE.md',
  },
  {
    title: 'Token economy reference',
    path: 'docs/02_TOKEN_ECONOMY_REFERENCE.md',
    url: 'https://github.com/ibankio/creditchain/blob/main/docs/02_TOKEN_ECONOMY_REFERENCE.md',
  },
  {
    title: 'Move modules specification',
    path: 'docs/03_MOVE_MODULES_SPEC.md',
    url: 'https://github.com/ibankio/creditchain/blob/main/docs/03_MOVE_MODULES_SPEC.md',
  },
  {
    title: 'Bridge and interop spec',
    path: 'docs/04_BRIDGE_AND_INTEROP_SPEC.md',
    url: 'https://github.com/ibankio/creditchain/blob/main/docs/04_BRIDGE_AND_INTEROP_SPEC.md',
  },
  {
    title: 'Deployment and operations',
    path: 'docs/05_DEPLOYMENT_AND_OPERATIONS.md',
    url: 'https://github.com/ibankio/creditchain/blob/main/docs/05_DEPLOYMENT_AND_OPERATIONS.md',
  },
  {
    title: 'One-click stablecoin',
    path: 'docs/06_ONE_CLICK_STABLECOIN.md',
    url: 'https://github.com/ibankio/creditchain/blob/main/docs/06_ONE_CLICK_STABLECOIN.md',
  },
  {
    title: 'Creditscan browser guide',
    path: 'docs/07_CREDITSCAN_BROWSER_GUIDE.md',
    url: 'https://github.com/ibankio/creditchain/blob/main/docs/07_CREDITSCAN_BROWSER_GUIDE.md',
  },
  {
    title: 'TypeScript SDK guide',
    path: 'docs/08_TYPESCRIPT_SDK_GUIDE.md',
    url: 'https://github.com/ibankio/creditchain/blob/main/docs/08_TYPESCRIPT_SDK_GUIDE.md',
  },
  {
    title: 'Website and docs content map',
    path: 'docs/09_WEBSITE_AND_DOCS_CONTENT_MAP.md',
    url: 'https://github.com/ibankio/creditchain/blob/main/docs/09_WEBSITE_AND_DOCS_CONTENT_MAP.md',
  },
] as const
