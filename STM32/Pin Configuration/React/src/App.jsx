import { useState } from 'react'

const toolPath = './legacy/STM32H743_Family_PinMap.html'

export default function App() {
  const [reloadKey, setReloadKey] = useState(0)
  const [showInfo, setShowInfo] = useState(false)

  return (
    <main className="app-shell">
      <header className="react-header">
        <div className="brand-mark" aria-hidden="true">H7</div>
        <div className="brand-copy">
          <div className="eyebrow">MCU PIN CONFIGURATION · REACT EDITION</div>
          <h1>STM32H743 <span>Pin Mapper</span></h1>
          <p>Package-aware pin planning, alternate functions and export tools.</p>
        </div>
        <div className="header-actions">
          <button className="quiet-button" onClick={() => setShowInfo(v => !v)} aria-expanded={showInfo}>
            {showInfo ? 'Hide migration notes' : 'Migration notes'}
          </button>
          <button className="primary-button" onClick={() => setReloadKey(k => k + 1)}>Reload tool ↻</button>
        </div>
      </header>

      {showInfo && (
        <section className="migration-note">
          <strong>React migration stage 1</strong>
          <p>The outer application is React. To avoid breaking the existing verified pin data and engineering workflows, the original tool is loaded locally below. This keeps its search, package options, diagram, assignment checks and export functions working while the internals are migrated to React components.</p>
          <p>This page does not require an internet connection for the local tool itself, except that the legacy source currently requests Google Fonts from an external CDN.</p>
        </section>
      )}

      <section className="tool-frame" aria-label="STM32H743 pin configuration tool">
        <iframe
          key={reloadKey}
          title="STM32H743 family pin configuration"
          src={toolPath}
          loading="eager"
          allow="clipboard-read; clipboard-write"
        />
      </section>
      <footer className="app-footer">
        <span>MCU Pin Configuration</span>
        <span>Verify all pin assignments against the exact package datasheet before hardware release.</span>
      </footer>
    </main>
  )
}
