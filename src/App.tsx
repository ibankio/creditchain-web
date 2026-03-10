import type { CSSProperties } from 'react'
import './App.css'
import {
  architectureLayers,
  capabilities,
  deploymentModels,
  designSeries,
  docsCollections,
  heroStats,
  heritage,
  launchSurfaces,
  modules,
  productSuite,
  quickstart,
  roadmap,
  stablecoinSteps,
  stablecoins,
  tickerItems,
} from './siteContent'

function App() {
  const year = new Date().getFullYear()

  return (
    <div className="site-shell">
      <div className="site-noise" aria-hidden="true" />

      <header className="topbar">
        <a className="brand" href="#top" aria-label="CreditChain home">
          <img className="brand-logo" src="/creditchain-logo.svg" alt="CreditChain" />
        </a>

        <nav className="topnav" aria-label="Primary">
          <a href="#products">Products</a>
          <a href="#stablecoins">Stablecoins</a>
          <a href="#architecture">Architecture</a>
          <a href="#deployments">Deployments</a>
          <a href="#docs">Docs</a>
        </nav>

        <a
          className="nav-cta"
          href="https://docs.creditchain.org"
          target="_blank"
          rel="noreferrer"
        >
          Open docs
        </a>
      </header>

      <main id="top">
        <section className="section hero">
          <div className="hero-copy" data-reveal="hero">
            <p className="eyebrow">CreditChain Public Chain</p>
            <h1>
              The public chain for stablecoins, settlement, and programmable
              finance.
            </h1>
            <p className="hero-lead">
              CreditChain combines Jolteon BFT, Move, BlockSTM, Creditscan, and
              the CreditChain TypeScript SDK into a production-ready stack for
              institutions, operators, and builders.
            </p>

            <div className="hero-actions">
              <a
                className="button button--primary"
                href="https://www.creditchain.org/docs"
                target="_blank"
                rel="noreferrer"
              >
                Read documentation
              </a>
              <a
                className="button button--secondary"
                href="https://creditscan.creditchain.org"
                target="_blank"
                rel="noreferrer"
              >
                Open Creditscan
              </a>
              <a
                className="button button--ghost"
                href="https://github.com/ibankio/creditchain"
                target="_blank"
                rel="noreferrer"
              >
                View source
              </a>
            </div>

            <div className="hero-stats">
              {heroStats.map((stat) => (
                <article className="stat-card" key={stat.label}>
                  <span className="stat-value">{stat.value}</span>
                  <h2>{stat.label}</h2>
                  <p>{stat.note}</p>
                </article>
              ))}
            </div>
          </div>

          <div className="hero-visual" data-reveal="visual">
            <div className="board-card board-card--dark">
              <p className="panel-label">Production stack</p>
              <h2>Core chain, browser, SDK, and docs aligned.</h2>
              <p className="visual-copy">
                The production surface is not just the chain. It also includes
                the Creditscan browser, the TypeScript SDK, and a comprehensive
                docs layer for operators and developers.
              </p>

              <div className="stack-list">
                {productSuite.map((product) => (
                  <article className="stack-item" key={product.title}>
                    <span>{product.badge}</span>
                    <strong>{product.title}</strong>
                    <p>{product.summary}</p>
                  </article>
                ))}
              </div>
            </div>

            <div className="board-card board-card--light">
              <p className="panel-label panel-label--dark">Launch surfaces</p>
              <div className="surface-grid">
                {launchSurfaces.map((surface) => (
                  <article className="surface-item" key={surface.title}>
                    <strong>{surface.title}</strong>
                    <p>{surface.text}</p>
                  </article>
                ))}
              </div>

              <div className="token-ribbon" aria-label="Genesis stablecoins">
                {stablecoins.map((coin) => (
                  <span className="token-pill" key={coin.symbol}>
                    {coin.symbol}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section className="ticker" aria-label="CreditChain capabilities">
          {tickerItems.map((item) => (
            <span className="ticker-item" key={item}>
              {item}
            </span>
          ))}
        </section>

        <section className="section content-section" id="products">
          <div className="section-heading">
            <p className="eyebrow">Product Suite</p>
            <h2>Three production surfaces, one coherent CreditChain story.</h2>
            <p>
              The website positions the chain, the explorer, and the SDK as one
              platform so users understand how to transact, observe, and build
              without leaving the CreditChain ecosystem.
            </p>
          </div>

          <div className="suite-grid">
            {productSuite.map((product) => (
              <article className="suite-card" key={product.title}>
                <span className="card-kicker">{product.badge}</span>
                <h3>{product.title}</h3>
                <p>{product.summary}</p>
                <ul className="card-points">
                  {product.points.map((point) => (
                    <li key={point}>{point}</li>
                  ))}
                </ul>
                <div className="card-actions">
                  <a
                    className="card-link"
                    href={product.href}
                    target="_blank"
                    rel="noreferrer"
                  >
                    {product.linkLabel}
                  </a>
                  <a
                    className="card-link card-link--secondary"
                    href={product.secondaryHref}
                    target="_blank"
                    rel="noreferrer"
                  >
                    {product.secondaryLabel}
                  </a>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="section content-section" id="why">
          <div className="section-heading">
            <p className="eyebrow">Why CreditChain</p>
            <h2>Built for operators, institutions, and serious builder teams.</h2>
            <p>
              CreditChain extends the Libra to Diem to Aptos lineage with
              stablecoin issuance, settlement modules, browser tooling, and SDK
              support shaped around real production workflows.
            </p>
          </div>

          <div className="feature-grid">
            {capabilities.map((feature) => (
              <article className="feature-card" key={feature.title}>
                <span className="feature-index">{feature.index}</span>
                <h3>{feature.title}</h3>
                <p>{feature.text}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="section split-section" id="stablecoins">
          <div className="split-copy">
            <div className="section-heading section-heading--left">
              <p className="eyebrow">Stablecoin Platform</p>
              <h2>
                Launch with the Big 6, then mint branded stablecoins in one
                transaction.
              </h2>
              <p>
                CreditChain starts with six native institutional currencies and
                expands through a Move FA V2 factory that enables runtime asset
                creation without shipping a new smart contract for every coin.
              </p>
            </div>

            <div className="heritage-row" aria-label="CreditChain heritage">
              {heritage.map((item) => (
                <span className="heritage-chip" key={item}>
                  {item}
                </span>
              ))}
            </div>

            <div className="module-panel">
              <p className="panel-label panel-label--dark">Factory workflow</p>
              <div className="step-list">
                {stablecoinSteps.map((step) => (
                  <article className="step-item" key={step.title}>
                    <strong>{step.title}</strong>
                    <p>{step.text}</p>
                  </article>
                ))}
              </div>
            </div>

            <div className="module-panel">
              <p className="panel-label panel-label--dark">Core modules</p>
              <div className="module-list">
                {modules.map((moduleName) => (
                  <span className="module-badge" key={moduleName}>
                    {moduleName}
                  </span>
                ))}
              </div>
            </div>
          </div>

          <div className="stablecoin-grid">
            {stablecoins.map((coin) => (
              <article
                className="stablecoin-card"
                key={coin.symbol}
                style={{ '--card-accent': coin.tone } as CSSProperties}
              >
                <div className="stablecoin-card__top">
                  <strong>{coin.symbol}</strong>
                  <span>{coin.peg}</span>
                </div>
                <h3>{coin.name}</h3>
                <p>{coin.role}</p>
                <div className="stablecoin-card__meta">
                  <span>Decimals: {coin.decimals}</span>
                  <span>ISO: {coin.iso}</span>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="section split-section architecture-section" id="architecture">
          <div className="split-copy">
            <div className="section-heading section-heading--left">
              <p className="eyebrow">Architecture</p>
              <h2>
                Consensus, execution, storage, and financial modules designed
                as one coherent stack.
              </h2>
              <p>
                CreditChain combines a DAG-backed HotStuff variant, BlockSTM
                parallel execution, Move resource safety, and audit-friendly
                state proofs to support financial-grade throughput and control.
              </p>
            </div>

            <div className="architecture-stack">
              {architectureLayers.map((layer) => (
                <article className="stack-layer" key={layer.label}>
                  <span>{layer.label}</span>
                  <p>{layer.detail}</p>
                </article>
              ))}
            </div>
          </div>

          <div className="ops-panel">
            <div className="code-panel">
              <p className="panel-label panel-label--dark">Quick start</p>
              <pre>
                <code>{quickstart.join('\n')}</code>
              </pre>
            </div>

            <div className="roadmap-panel">
              <p className="panel-label panel-label--dark">Implementation roadmap</p>
              <div className="roadmap-list">
                {roadmap.map((item) => (
                  <span className="roadmap-chip" key={item}>
                    {item}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section className="section content-section" id="deployments">
          <div className="section-heading">
            <p className="eyebrow">Deployment Models</p>
            <h2>One chain architecture, multiple operating environments.</h2>
            <p>
              CreditChain is designed to support public settlement, invited
              validator sets, internal enterprise rails, and sovereign-grade
              deployments without fragmenting the underlying protocol model.
            </p>
          </div>

          <div className="deployment-grid">
            {deploymentModels.map((model) => (
              <article className="deployment-card" key={model.title}>
                <span>{model.validators}</span>
                <h3>{model.title}</h3>
                <p>{model.detail}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="section content-section" id="docs">
          <div className="section-heading">
            <p className="eyebrow">Docs And Source</p>
            <h2>
              Chain docs, explorer docs, SDK docs, and website copy all in one
              map.
            </h2>
            <p>
              The docs portal should explain how to run the chain, operate
              Creditscan, integrate the SDK, and reuse canonical site content
              without splitting knowledge across separate repos.
            </p>
          </div>

          <div className="docs-grid">
            {docsCollections.map((collection) => (
              <article className="resource-card" key={collection.title}>
                <h3>{collection.title}</h3>
                <p>{collection.text}</p>
                <div className="tag-row">
                  {collection.tags.map((tag) => (
                    <span className="tag-pill" key={tag}>
                      {tag}
                    </span>
                  ))}
                </div>
              </article>
            ))}
          </div>

          <div className="hero-actions doc-actions">
            <a
              className="button button--primary"
              href="https://docs.creditchain.org"
              target="_blank"
              rel="noreferrer"
            >
              Open docs hub
            </a>
            <a
              className="button button--secondary"
              href="https://www.creditchain.org/docs"
              target="_blank"
              rel="noreferrer"
            >
              Open /docs
            </a>
          </div>

          <div className="series-panel">
            <p className="panel-label panel-label--dark">Design series</p>
            <div className="series-list">
              {designSeries.map((doc) => (
                <a
                  className="series-link"
                  href={doc.url}
                  key={doc.title}
                  target="_blank"
                  rel="noreferrer"
                >
                  <strong>{doc.title}</strong>
                  <span>{doc.path}</span>
                </a>
              ))}
            </div>
            <p className="series-note">
              Token economy values in the reference document are illustrative and
              explicitly marked non-binding in the source docs.
            </p>
          </div>
        </section>
      </main>

      <footer className="footer">
        <div className="footer-brand">
          <a className="brand brand--footer" href="#top">
            <img className="brand-logo" src="/creditchain-logo.svg" alt="CreditChain" />
          </a>
          <p>
            Public chain, production explorer, developer SDK, and documentation
            system for CreditChain financial infrastructure.
          </p>
        </div>

        <div className="footer-links">
          <a href="https://www.creditchain.org" target="_blank" rel="noreferrer">
            www.creditchain.org
          </a>
          <a href="https://creditscan.creditchain.org" target="_blank" rel="noreferrer">
            creditscan.creditchain.org
          </a>
          <a
            href="https://www.creditchain.org/creditscan"
            target="_blank"
            rel="noreferrer"
          >
            /creditscan
          </a>
          <a href="https://docs.creditchain.org" target="_blank" rel="noreferrer">
            docs.creditchain.org
          </a>
          <a
            href="https://www.creditchain.org/docs"
            target="_blank"
            rel="noreferrer"
          >
            /docs
          </a>
          <a
            href="https://github.com/ibankio/creditchain"
            target="_blank"
            rel="noreferrer"
          >
            GitHub
          </a>
        </div>

        <p className="footer-copy">
          Copyright (c) {year} CreditChain Research Lab. All rights reserved.
        </p>
      </footer>
    </div>
  )
}

export default App
