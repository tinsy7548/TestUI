import { useState } from 'react'

const PALETTE = {
  'Dark mode backgrounds': [
    { name: 'Page bg',       var: '--bg',       dark: '#0a0c0f', light: '#f4f5f7', usage: 'App background' },
    { name: 'Surface',       var: '--surface',  dark: '#111318', light: '#ffffff', usage: 'Widget / card background' },
    { name: 'Surface 2',     var: '--surface2', dark: '#181b22', light: '#f0f1f4', usage: 'Metric cells, inputs' },
    { name: 'Surface 3',     var: '--surface3', dark: '#1e2128', light: '#e8eaee', usage: 'Progress bars, inset areas' },
    { name: 'Border',        var: '--border',   dark: '#2a2e38', light: '#d1d5de', usage: 'All dividers and outlines' },
  ],
  'Text': [
    { name: 'Primary text',  var: '--text',     dark: '#e2e8f0', light: '#111318', usage: 'Body copy, values' },
    { name: 'Muted text',    var: '--muted',    dark: '#6b7280', light: '#6b7280', usage: 'Labels, captions, metadata' },
  ],
  'Brand & accent': [
    { name: 'Accent / Green', var: '--accent',  dark: '#00d4aa', light: '#00a885', usage: 'Positive change, CTA, live dot' },
    { name: 'Red',            var: '--red',     dark: '#ff4757', light: '#e8293b', usage: 'Negative change, alerts, close' },
    { name: 'Blue',           var: '--blue',    dark: '#4da6ff', light: '#1a7de8', usage: 'Info badges, links, AAPL' },
    { name: 'Amber',          var: '--amber',   dark: '#f59e0b', light: '#d4870a', usage: 'Warnings, NVDA / INTC' },
    { name: 'Purple',         var: '--purple',  dark: '#a78bfa', light: '#7c4dff', usage: 'MSFT, AMD — secondary accent' },
  ],
  'Chart series': [
    { name: 'Series 1',  var: null, dark: '#4da6ff', light: '#1a7de8', usage: 'AAPL, META — primary series' },
    { name: 'Series 2',  var: null, dark: '#a78bfa', light: '#7c4dff', usage: 'MSFT, AMD — secondary series' },
    { name: 'Series 3',  var: null, dark: '#00d4aa', light: '#00a885', usage: 'GOOGL, AMZN — positive series' },
    { name: 'Series 4',  var: null, dark: '#ff4757', light: '#e8293b', usage: 'TSLA, NFLX — negative series' },
    { name: 'Series 5',  var: null, dark: '#f59e0b', light: '#d4870a', usage: 'NVDA, INTC — highlight series' },
  ],
  'Semantic badges': [
    { name: 'Positive bg',  var: null, dark: 'rgba(0,212,170,.15)',  light: 'rgba(0,168,133,.12)', usage: 'Green badge background' },
    { name: 'Positive text', var: null, dark: '#00d4aa',             light: '#00a885',             usage: 'Green badge text' },
    { name: 'Negative bg',  var: null, dark: 'rgba(255,71,87,.15)',  light: 'rgba(232,41,59,.12)', usage: 'Red badge background' },
    { name: 'Negative text', var: null, dark: '#ff4757',             light: '#e8293b',             usage: 'Red badge text' },
    { name: 'Info bg',       var: null, dark: 'rgba(77,166,255,.15)',light: 'rgba(26,125,232,.12)', usage: 'Blue badge background' },
    { name: 'Info text',     var: null, dark: '#4da6ff',             light: '#1a7de8',             usage: 'Blue badge text' },
    { name: 'Warning bg',    var: null, dark: 'rgba(245,158,11,.15)',light: 'rgba(212,135,10,.12)', usage: 'Amber badge background' },
    { name: 'Warning text',  var: null, dark: '#f59e0b',             light: '#d4870a',             usage: 'Amber badge text' },
  ],
}

function isLight(hex) {
  const c = hex.replace('#','')
  if (c.length < 6) return true
  const r = parseInt(c.slice(0,2),16)
  const g = parseInt(c.slice(2,4),16)
  const b = parseInt(c.slice(4,6),16)
  return (r*299 + g*587 + b*114) / 1000 > 140
}

function Swatch({ color, mode }) {
  const [copied, setCopied] = useState(false)
  const hex = mode === 'dark' ? color.dark : color.light
  const isRgba = hex.startsWith('rgba')
  const textColor = isRgba ? '#111318' : isLight(hex) ? '#111318' : '#e2e8f0'

  function copy() {
    navigator.clipboard.writeText(hex)
    setCopied(true)
    setTimeout(() => setCopied(false), 1200)
  }

  return (
    <div
      onClick={copy}
      title={`Click to copy ${hex}`}
      style={{
        background: hex,
        border: '1px solid rgba(255,255,255,.1)',
        borderRadius: 8,
        padding: '14px 12px 10px',
        cursor: 'pointer',
        minWidth: 0,
        transition: 'transform .1s',
        position: 'relative',
      }}
      onMouseEnter={e => e.currentTarget.style.transform = 'scale(1.03)'}
      onMouseLeave={e => e.currentTarget.style.transform = 'scale(1)'}
    >
      <div style={{ fontSize: 11, fontWeight: 600, fontFamily: 'IBM Plex Mono', color: textColor, marginBottom: 3 }}>
        {color.name}
      </div>
      <div style={{ fontSize: 10, fontFamily: 'IBM Plex Mono', color: textColor, opacity: .75, marginBottom: 6 }}>
        {isRgba ? hex.slice(0, 18) + '…' : hex}
      </div>
      {color.var && (
        <div style={{ fontSize: 9, fontFamily: 'IBM Plex Mono', color: textColor, opacity: .55, marginBottom: 4 }}>
          {color.var}
        </div>
      )}
      <div style={{ fontSize: 9, fontFamily: 'IBM Plex Sans', color: textColor, opacity: .6, lineHeight: 1.3 }}>
        {color.usage}
      </div>
      {copied && (
        <div style={{
          position: 'absolute', top: 6, right: 8,
          fontSize: 10, fontFamily: 'IBM Plex Mono',
          color: textColor, opacity: .9,
        }}>✓ copied</div>
      )}
    </div>
  )
}

export default function ColorGuide() {
  const [mode, setMode] = useState('dark')

  return (
    <div style={{
      background: mode === 'dark' ? '#0a0c0f' : '#f4f5f7',
      minHeight: '100vh',
      padding: '32px 28px',
      fontFamily: 'IBM Plex Sans, sans-serif',
      transition: 'background .2s',
    }}>
      {/* Header */}
      <div style={{ display: 'flex', alignItems: 'flex-end', justifyContent: 'space-between', marginBottom: 36 }}>
        <div>
          <div style={{ fontSize: 11, fontFamily: 'IBM Plex Mono', color: '#00d4aa', letterSpacing: 2, marginBottom: 6 }}>
            MKTRM DESIGN SYSTEM
          </div>
          <h1 style={{ fontSize: 28, fontWeight: 600, color: mode === 'dark' ? '#e2e8f0' : '#111318', margin: 0 }}>
            Color palette
          </h1>
          <p style={{ fontSize: 13, color: '#6b7280', marginTop: 6 }}>
            Click any swatch to copy its hex value
          </p>
        </div>

        {/* Mode toggle */}
        <div style={{ display: 'flex', gap: 4, background: mode === 'dark' ? '#181b22' : '#e8eaee', padding: 4, borderRadius: 8 }}>
          {['dark','light'].map(m => (
            <button
              key={m}
              onClick={() => setMode(m)}
              style={{
                padding: '6px 16px',
                border: 'none',
                borderRadius: 6,
                fontSize: 12,
                fontFamily: 'IBM Plex Mono',
                cursor: 'pointer',
                transition: 'all .15s',
                background: mode === m ? (m === 'dark' ? '#2a2e38' : '#ffffff') : 'transparent',
                color: mode === 'dark' ? '#e2e8f0' : '#111318',
                fontWeight: mode === m ? 600 : 400,
              }}
            >
              {m}
            </button>
          ))}
        </div>
      </div>

      {/* Sections */}
      {Object.entries(PALETTE).map(([section, colors]) => (
        <div key={section} style={{ marginBottom: 36 }}>
          <div style={{
            fontSize: 10,
            fontFamily: 'IBM Plex Mono',
            fontWeight: 600,
            letterSpacing: 1.5,
            color: '#6b7280',
            textTransform: 'uppercase',
            marginBottom: 12,
            paddingBottom: 8,
            borderBottom: `1px solid ${mode === 'dark' ? '#2a2e38' : '#d1d5de'}`,
          }}>
            {section}
          </div>
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fill, minmax(160px, 1fr))',
            gap: 10,
          }}>
            {colors.map(c => (
              <Swatch key={c.name} color={c} mode={mode} />
            ))}
          </div>
        </div>
      ))}

      {/* Typography note */}
      <div style={{
        marginTop: 8,
        padding: '20px 24px',
        background: mode === 'dark' ? '#111318' : '#ffffff',
        border: `1px solid ${mode === 'dark' ? '#2a2e38' : '#d1d5de'}`,
        borderRadius: 10,
      }}>
        <div style={{ fontSize: 10, fontFamily: 'IBM Plex Mono', fontWeight: 600, letterSpacing: 1.5, color: '#6b7280', textTransform: 'uppercase', marginBottom: 12 }}>
          Typography
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16 }}>
          {[
            { label: 'Display / numbers', font: 'IBM Plex Mono', weights: '400, 500, 600', usage: 'Prices, tickers, code, labels' },
            { label: 'Body / UI',         font: 'IBM Plex Sans', weights: '400, 500, 600', usage: 'Descriptions, buttons, nav' },
          ].map(t => (
            <div key={t.label} style={{
              background: mode === 'dark' ? '#181b22' : '#f0f1f4',
              borderRadius: 8,
              padding: '12px 14px',
            }}>
              <div style={{ fontSize: 10, color: '#6b7280', fontFamily: 'IBM Plex Mono', marginBottom: 4 }}>{t.label}</div>
              <div style={{ fontSize: 15, fontFamily: t.font, fontWeight: 600, color: mode === 'dark' ? '#e2e8f0' : '#111318', marginBottom: 2 }}>{t.font}</div>
              <div style={{ fontSize: 11, fontFamily: 'IBM Plex Mono', color: '#6b7280' }}>weights: {t.weights}</div>
              <div style={{ fontSize: 11, fontFamily: 'IBM Plex Sans', color: '#6b7280', marginTop: 2 }}>{t.usage}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
