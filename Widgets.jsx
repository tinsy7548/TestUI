import { useState, useEffect, useRef } from 'react'
import {
  Chart as ChartJS,
  CategoryScale, LinearScale, PointElement, LineElement,
  BarElement, Filler, Tooltip,
} from 'chart.js'
import { Line, Bar } from 'react-chartjs-2'
import { fmt } from '../data/stocks'

ChartJS.register(CategoryScale, LinearScale, PointElement, LineElement, BarElement, Filler, Tooltip)

/* ── shared header ── */
function WHead({ title, badge, badgeClass, extra, onClose }) {
  return (
    <div className="whead">
      <span className="wtitle">{title}</span>
      <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
        {badge && <span className={`wbadge ${badgeClass || 'b'}`}>{badge}</span>}
        {extra}
        <button className="close-btn" onClick={onClose}>✕</button>
      </div>
    </div>
  )
}

/* ── LINE CHART ─────────────────────────────────────────────────────────── */
const LINE_SYMS = ['AAPL', 'MSFT', 'GOOGL', 'TSLA', 'NVDA']

export function LineWidget({ widget, stocks, histories, timeLabels, onClose, onChangeSym }) {
  const sym = widget.sym || 'AAPL'
  const s   = stocks[sym]
  const pos = s.chg >= 0
  const data = histories[sym] || []

  const chartData = {
    labels: timeLabels.slice(0, data.length),
    datasets: [{
      data,
      borderColor:     pos ? '#00d4aa' : '#ff4757',
      borderWidth:     1.5,
      pointRadius:     0,
      fill:            true,
      backgroundColor: pos ? 'rgba(0,212,170,.08)' : 'rgba(255,71,87,.08)',
      tension:         0.3,
    }],
  }

  const options = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: { display: false },
      tooltip: {
        mode: 'index', intersect: false,
        callbacks: { label: ctx => `$${fmt(ctx.raw)}` },
        backgroundColor: '#1e2128', titleColor: '#6b7280',
        bodyColor: '#e2e8f0', borderColor: '#2a2e38', borderWidth: 1,
      },
    },
    scales: {
      x: { display: true, grid: { color: 'rgba(255,255,255,.04)' }, ticks: { color: '#4b5563', font: { size: 9, family: 'IBM Plex Mono' }, maxTicksLimit: 8 } },
      y: { display: true, position: 'right', grid: { color: 'rgba(255,255,255,.04)' }, ticks: { color: '#4b5563', font: { size: 9, family: 'IBM Plex Mono' }, callback: v => `$${Math.round(v)}` } },
    },
  }

  return (
    <>
      <WHead
        title={`${sym} — 1D`}
        badge={`${pos ? '+' : ''}${s.pct}%`}
        badgeClass={pos ? 'g' : 'r'}
        onClose={onClose}
      />
      <div className="wbody" style={{ paddingBottom: 6 }}>
        <div style={{ display: 'flex', alignItems: 'baseline', gap: 8, marginBottom: 8 }}>
          <span style={{ fontSize: 22, fontWeight: 600, fontFamily: 'IBM Plex Mono' }}>${fmt(s.price)}</span>
          <span className={`msub ${pos ? 'pos' : 'neg'}`}>{pos ? '+' : ''}{fmt(s.chg)}</span>
        </div>
        <div style={{ display: 'flex', gap: 4, marginBottom: 8 }}>
          {LINE_SYMS.map(k => (
            <button key={k} className={`add-btn${k === sym ? ' active' : ''}`}
              style={{ padding: '3px 8px', fontSize: 10 }}
              onClick={() => onChangeSym(widget.id, k)}>{k}</button>
          ))}
        </div>
        <div style={{ position: 'relative', height: 160 }}>
          <Line data={chartData} options={options} />
        </div>
      </div>
    </>
  )
}

/* ── PRICE OVERVIEW ─────────────────────────────────────────────────────── */
export function PriceWidget({ stocks, onClose }) {
  const syms = Object.keys(stocks).slice(0, 4)
  return (
    <>
      <WHead title="Market Overview" onClose={onClose} />
      <div className="wbody">
        <div className="metric-grid">
          {syms.map(sym => {
            const s = stocks[sym]; const pos = s.chg >= 0
            return (
              <div key={sym} className="metric">
                <div className="mlabel">{sym}</div>
                <div className={`mval ${pos ? 'pos' : 'neg'}`}>${fmt(s.price)}</div>
                <div className={`msub ${pos ? 'pos' : 'neg'}`}>{pos ? '+' : ''}{fmt(s.chg)} ({pos ? '+' : ''}{s.pct}%)</div>
              </div>
            )
          })}
        </div>
      </div>
    </>
  )
}

/* ── WATCHLIST ──────────────────────────────────────────────────────────── */
const WATCHLIST_SYMS = ['AAPL', 'TSLA', 'NVDA', 'META', 'AMD']

export function WatchlistWidget({ stocks, histories, onClose }) {
  return (
    <>
      <WHead title="Watchlist" onClose={onClose} />
      <div className="wbody" style={{ paddingTop: 4 }}>
        <div className="stock-list">
          {WATCHLIST_SYMS.map(sym => {
            const s   = stocks[sym]; const pos = s.chg >= 0
            const d   = (histories[sym] || []).slice(-10)
            const mn  = Math.min(...d), mx = Math.max(...d)
            const pts = d.map((v, i) => `${(i / 9) * 56},${20 - ((v - mn) / (mx - mn || 1)) * 16}`).join(' ')
            return (
              <div key={sym} className="stock-row">
                <div>
                  <div className="sname">{sym}</div>
                  <div className="sfull">{s.name}</div>
                </div>
                <svg width="60" height="24" viewBox="0 0 60 24">
                  <polyline points={pts} fill="none" stroke={pos ? '#00d4aa' : '#ff4757'} strokeWidth="1.5" />
                </svg>
                <div>
                  <div className="sprice">${fmt(s.price)}</div>
                  <div className={`schg ${pos ? 'pos' : 'neg'}`}>{pos ? '+' : ''}{s.pct}%</div>
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </>
  )
}

/* ── ORDER BOOK ─────────────────────────────────────────────────────────── */
export function OrderBookWidget({ stocks, onClose }) {
  const base = stocks['AAPL'].price
  const asks = Array.from({ length: 5 }, (_, i) => ({ p: (base + (i + 1) * 0.12).toFixed(2), q: Math.floor(Math.random() * 900 + 100) }))
  const bids = Array.from({ length: 5 }, (_, i) => ({ p: (base - (i + 1) * 0.12).toFixed(2), q: Math.floor(Math.random() * 900 + 100) }))
  return (
    <>
      <WHead title="Order Book" badge="AAPL" badgeClass="b" onClose={onClose} />
      <div className="wbody" style={{ paddingTop: 6 }}>
        <div className="ob-grid">
          <div>
            <div className="ob-label" style={{ color: '#ff4757' }}>Asks</div>
            {asks.map((a, i) => (
              <div key={i} className="ob-row ask">
                <span style={{ color: '#ff4757' }}>{a.p}</span>
                <span style={{ color: '#6b7280' }}>{a.q}</span>
              </div>
            ))}
          </div>
          <div>
            <div className="ob-label" style={{ color: '#00d4aa' }}>Bids</div>
            {bids.map((b, i) => (
              <div key={i} className="ob-row bid">
                <span style={{ color: '#00d4aa' }}>{b.p}</span>
                <span style={{ color: '#6b7280' }}>{b.q}</span>
              </div>
            ))}
          </div>
        </div>
        <div style={{ textAlign: 'center', fontSize: 11, color: '#6b7280', fontFamily: 'IBM Plex Mono', marginTop: 8, paddingTop: 8, borderTop: '1px solid #2a2e38' }}>
          Spread: <span style={{ color: '#e2e8f0' }}>$0.12</span>
        </div>
      </div>
    </>
  )
}

/* ── HEATMAP ────────────────────────────────────────────────────────────── */
export function HeatmapWidget({ stocks, onClose }) {
  return (
    <>
      <WHead title="Market Heatmap" badge="S&P 500" badgeClass="a" onClose={onClose} />
      <div className="wbody">
        <div className="heatmap">
          {Object.keys(stocks).map(sym => {
            const s = stocks[sym]; const pos = s.chg >= 0
            const intensity = Math.min(Math.abs(s.pct) / 3, 1)
            const bg = pos
              ? `rgba(0,212,170,${0.15 + intensity * 0.5})`
              : `rgba(255,71,87,${0.15 + intensity * 0.5})`
            return (
              <div key={sym} className="hm-cell" style={{ background: bg }}>
                <div className="hm-sym">{sym}</div>
                <div className={`hm-chg ${pos ? 'pos' : 'neg'}`}>{pos ? '+' : ''}{s.pct}%</div>
              </div>
            )
          })}
        </div>
      </div>
    </>
  )
}

/* ── PORTFOLIO ──────────────────────────────────────────────────────────── */
const HOLDINGS = [
  { sym: 'AAPL',  pct: 32, val: 24310, color: '#4da6ff' },
  { sym: 'NVDA',  pct: 28, val: 21230, color: '#f59e0b' },
  { sym: 'MSFT',  pct: 22, val: 16660, color: '#a78bfa' },
  { sym: 'GOOGL', pct: 11, val:  8330, color: '#00d4aa' },
  { sym: 'Other', pct:  7, val:  5300, color: '#2a2e38' },
]

export function PortfolioWidget({ onClose }) {
  return (
    <>
      <WHead title="Portfolio" badge="+8.4%" badgeClass="g" onClose={onClose} />
      <div className="wbody">
        <div style={{ marginBottom: 4 }}>
          <div style={{ fontSize: 11, color: '#6b7280', fontFamily: 'IBM Plex Mono' }}>Total Value</div>
          <div style={{ fontSize: 22, fontWeight: 600, fontFamily: 'IBM Plex Mono' }}>$75,830</div>
        </div>
        <div className="portfolio-bar">
          {HOLDINGS.map(h => <div key={h.sym} className="pbar-seg" style={{ width: `${h.pct}%`, background: h.color }} />)}
        </div>
        {HOLDINGS.map(h => (
          <div key={h.sym} className="port-row">
            <div className="pdot" style={{ background: h.color }} />
            <span className="pname">{h.sym}</span>
            <span className="ppct">{h.pct}%</span>
            <span className="pval">${h.val.toLocaleString()}</span>
          </div>
        ))}
      </div>
    </>
  )
}

/* ── NEWS ───────────────────────────────────────────────────────────────── */
const NEWS_ITEMS = [
  { tag: 'MACRO',    tc: '#f59e0b', tbg: 'rgba(245,158,11,.15)', title: 'Fed holds rates steady amid resilient jobs data, signals caution on cuts', time: '2m ago' },
  { tag: 'TECH',     tc: '#4da6ff', tbg: 'rgba(77,166,255,.15)',  title: 'NVIDIA announces next-gen Blackwell GPU architecture at GTC conference',  time: '14m ago' },
  { tag: 'EARNINGS', tc: '#00d4aa', tbg: 'rgba(0,212,170,.15)',   title: 'Apple Q1 results beat estimates; services revenue hits record $23.1B',    time: '38m ago' },
  { tag: 'ALERT',    tc: '#ff4757', tbg: 'rgba(255,71,87,.15)',   title: 'Tesla cuts Model Y prices for fourth time this year in key markets',       time: '1h ago'  },
]

export function NewsWidget({ onClose }) {
  return (
    <>
      <WHead title="News Feed" onClose={onClose} />
      <div className="wbody" style={{ paddingTop: 4 }}>
        <div className="news-list">
          {NEWS_ITEMS.map((n, i) => (
            <div key={i} className="news-item">
              <span className="ntag" style={{ color: n.tc, background: n.tbg }}>{n.tag}</span>
              <div className="ntitle">{n.title}</div>
              <div className="ntime">{n.time}</div>
            </div>
          ))}
        </div>
      </div>
    </>
  )
}

/* ── VOLUME BAR ─────────────────────────────────────────────────────────── */
export function BarWidget({ widget, stocks, timeLabels, onClose }) {
  const sym  = widget.sym || 'NVDA'
  const s    = stocks[sym]
  const pos  = s.chg >= 0
  const vols = useRef(Array.from({ length: 20 }, () => Math.floor(Math.random() * 9e6 + 1e6))).current
  const cols = vols.map((_, i) => i % 3 === 0 ? 'rgba(255,71,87,.7)' : 'rgba(0,212,170,.7)')

  const chartData = {
    labels: timeLabels.slice(0, 20),
    datasets: [{ data: vols, backgroundColor: cols, borderWidth: 0 }],
  }

  const options = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: { display: false },
      tooltip: {
        callbacks: { label: ctx => `${(ctx.raw / 1e6).toFixed(1)}M shares` },
        backgroundColor: '#1e2128', titleColor: '#6b7280',
        bodyColor: '#e2e8f0', borderColor: '#2a2e38', borderWidth: 1,
      },
    },
    scales: {
      x: { display: true, grid: { display: false }, ticks: { color: '#4b5563', font: { size: 8, family: 'IBM Plex Mono' }, maxTicksLimit: 6 } },
      y: { display: true, position: 'right', grid: { color: 'rgba(255,255,255,.04)' }, ticks: { color: '#4b5563', font: { size: 8, family: 'IBM Plex Mono' }, callback: v => `${(v / 1e6).toFixed(0)}M` } },
    },
  }

  return (
    <>
      <WHead title={`${sym} Volume`} badge={`${pos ? '+' : ''}${s.pct}%`} badgeClass={pos ? 'g' : 'r'} onClose={onClose} />
      <div className="wbody">
        <div style={{ position: 'relative', height: 175 }}>
          <Bar data={chartData} options={options} />
        </div>
      </div>
    </>
  )
}
