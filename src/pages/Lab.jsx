import { useMemo, useState } from 'react'
import { ArrowUpRight, Calculator, Sigma } from 'lucide-react'

const fmt = (n) => Number.isFinite(n)
  ? new Intl.NumberFormat('en-US', { maximumFractionDigits: 4 }).format(n)
  : '—'

export default function Lab() {
  const [tool, setTool] = useState('statistics')
  const [raw, setRaw] = useState('12, 15, 18, 19, 21, 24, 27, 30')
  const [a, setA] = useState('125')
  const [b, setB] = useState('18')
  const [sd, setSd] = useState('12')
  const [result, setResult] = useState(null)
  const [error, setError] = useState('')

  const stats = useMemo(() => {
    const values = raw.trim().split(/[\s,;]+/).filter(Boolean).map(Number)
    if (!values.length || values.some((value) => !Number.isFinite(value))) return null
    values.sort((x, y) => x - y)
    const n = values.length
    const mean = values.reduce((sum, value) => sum + value, 0) / n
    const median = n % 2 ? values[(n - 1) / 2] : (values[n / 2 - 1] + values[n / 2]) / 2
    const deviation = Math.sqrt(values.reduce((sum, value) => sum + (value - mean) ** 2, 0) / n)
    return { n, mean, median, min: values[0], max: values[n - 1], deviation }
  }, [raw])

  const calculate = () => {
    const x = Number(a)
    const y = Number(b)
    const standardDeviation = Number(sd)
    setResult(null)
    setError('')

    if (a.trim() === '' || b.trim() === '' || !Number.isFinite(x) || !Number.isFinite(y)) {
      setError('Enter valid numbers in both fields.')
      return
    }
    if (tool === 'percentage') {
      setResult({ value: fmt(x * y / 100), detail: y + '% of ' + x })
      return
    }
    if (tool === 'change') {
      if (y === 0) {
        setError('Percentage change is undefined when the original value is zero.')
        return
      }
      setResult({ value: fmt((x - y) / Math.abs(y) * 100) + '%', detail: 'Change from ' + y + ' to ' + x })
      return
    }
    if (sd.trim() === '' || !Number.isFinite(standardDeviation) || standardDeviation === 0) {
      setError('Enter a non-zero standard deviation.')
      return
    }
    setResult({ value: fmt((x - y) / standardDeviation), detail: 'Standardised distance from the mean' })
  }

  const changeTool = (nextTool) => {
    setTool(nextTool)
    setResult(null)
    setError('')
  }

  return (
    <main className="room-page tool-page">
      <header className="tool-header">
        <p className="eyebrow"><span className="status-dot" /> ROOM 02 / THE WORKBENCH</p>
        <h1>The <span>Lab.</span></h1>
        <p>Small analytical tools for quick checks, sanity tests and the occasional statistical rabbit hole.</p>
      </header>
      <div className="tool-tabs" role="group" aria-label="Choose a calculator">
        {[
          ['statistics', 'Descriptive statistics'],
          ['percentage', 'Percentage'],
          ['change', 'Percentage change'],
          ['zscore', 'Z-score'],
        ].map(([id, label]) => (
          <button key={id} type="button" className={tool === id ? 'active' : ''} aria-pressed={tool === id} onClick={() => changeTool(id)}>
            {label}
          </button>
        ))}
      </div>
      {tool === 'statistics' ? (
        <section className="tool-card">
          <div className="section-label"><Sigma size={14} /> DESCRIPTIVE STATISTICS</div>
          <h2>Get to know your data.</h2>
          <p>Enter numeric values separated by commas, spaces or new lines. Standard deviation is calculated as a population statistic.</p>
          <label className="tool-label">DATA VALUES
            <textarea value={raw} onChange={(event) => setRaw(event.target.value)} rows={4} aria-describedby="stats-help" />
          </label>
          <small id="stats-help" className="tool-disclaimer">Every entry must be a valid number.</small>
          {stats ? (
            <div className="stat-grid">
              {Object.entries({ Count: stats.n, Mean: fmt(stats.mean), Median: fmt(stats.median), 'Std. deviation': fmt(stats.deviation), Minimum: fmt(stats.min), Maximum: fmt(stats.max) }).map(([label, value]) => (
                <div className="stat-cell" key={label}><span>{label}</span><strong>{value}</strong></div>
              ))}
            </div>
          ) : <p className="tool-error" role="status">Enter one or more valid numeric values.</p>}
        </section>
      ) : (
        <section className="tool-card">
          <div className="section-label"><Calculator size={14} /> QUICK CALCULATOR</div>
          <h2>{tool === 'percentage' ? 'Percentage of a value' : tool === 'change' ? 'Percentage change' : 'Standard score'}</h2>
          <p>{tool === 'percentage' ? 'Calculate a percentage of a number.' : tool === 'change' ? 'Compare a new value with an original value.' : 'Calculate how many standard deviations a value is from the mean.'}</p>
          <div className="tool-input-grid">
            <label className="tool-label">{tool === 'change' ? 'NEW VALUE' : 'VALUE'}
              <input type="number" inputMode="decimal" value={a} onChange={(event) => setA(event.target.value)} />
            </label>
            <label className="tool-label">{tool === 'change' ? 'ORIGINAL VALUE' : tool === 'percentage' ? 'PERCENT' : 'MEAN'}
              <input type="number" inputMode="decimal" value={b} onChange={(event) => setB(event.target.value)} />
            </label>
            {tool === 'zscore' && (
              <label className="tool-label">STANDARD DEVIATION
                <input type="number" inputMode="decimal" value={sd} onChange={(event) => setSd(event.target.value)} />
              </label>
            )}
          </div>
          <button className="tool-action" type="button" onClick={calculate}>Calculate <ArrowUpRight size={16} /></button>
          {error && <p className="tool-error" role="alert">{error}</p>}
          {result && <div className="tool-result" aria-live="polite"><span>RESULT</span><strong>{result.value}</strong><small>{result.detail}</small></div>}
        </section>
      )}
      <p className="tool-disclaimer">A lightweight learning utility. Check important calculations independently before using them in reports or decisions.</p>
    </main>
  )
}
