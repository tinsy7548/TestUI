export const INITIAL_STOCKS = {
  AAPL: { name: 'Apple',     price: 189.43, chg:  2.31, pct:  1.24, color: '#4da6ff' },
  MSFT: { name: 'Microsoft', price: 415.28, chg: -1.87, pct: -0.45, color: '#a78bfa' },
  GOOGL:{ name: 'Alphabet',  price: 172.54, chg:  3.12, pct:  1.84, color: '#00d4aa' },
  TSLA: { name: 'Tesla',     price: 248.91, chg: -6.43, pct: -2.52, color: '#ff4757' },
  NVDA: { name: 'NVIDIA',    price: 875.62, chg: 14.23, pct:  1.65, color: '#f59e0b' },
  META: { name: 'Meta',      price: 511.34, chg:  7.89, pct:  1.57, color: '#4da6ff' },
  AMZN: { name: 'Amazon',    price: 188.72, chg: -0.54, pct: -0.29, color: '#00d4aa' },
  NFLX: { name: 'Netflix',   price: 632.45, chg: 11.23, pct:  1.81, color: '#ff4757' },
  AMD:  { name: 'AMD',       price: 158.32, chg: -2.11, pct: -1.31, color: '#a78bfa' },
  INTC: { name: 'Intel',     price:  43.87, chg:  0.73, pct:  1.69, color: '#f59e0b' },
}

function randomWalk(n, base, vol) {
  const arr = []
  let v = base
  for (let i = 0; i < n; i++) {
    v += (Math.random() - 0.48) * vol
    arr.push(parseFloat(v.toFixed(2)))
  }
  return arr
}

export function buildPriceHistories(stocks) {
  const histories = {}
  Object.keys(stocks).forEach(sym => {
    const s = stocks[sym]
    histories[sym] = randomWalk(60, s.price * 0.95, s.price * 0.008)
  })
  return histories
}

export function buildTimeLabels() {
  const labels = []
  for (let h = 9; h <= 15; h++) {
    for (let m = 0; m < 60; m += 6) {
      if (h === 15 && m > 30) break
      labels.push(`${h}:${m.toString().padStart(2, '0')}`)
    }
  }
  return labels
}

export function fmt(n) {
  return n.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })
}

export function tickStocks(stocks, histories) {
  const next = { ...stocks }
  const nextHist = { ...histories }
  Object.keys(next).forEach(sym => {
    const st = { ...next[sym] }
    const delta = (Math.random() - 0.495) * st.price * 0.003
    st.price = parseFloat(Math.max(st.price + delta, 0.01).toFixed(2))
    st.chg   = parseFloat((st.chg + delta * 0.5).toFixed(2))
    st.pct   = parseFloat(((st.chg / (st.price - st.chg)) * 100).toFixed(2))
    next[sym] = st
    nextHist[sym] = [...(histories[sym] || []).slice(1), st.price]
  })
  return { stocks: next, histories: nextHist }
}

export const DEFAULT_WIDGETS = [
  { id: 1, type: 'price',     size: '1x1' },
  { id: 2, type: 'line',      size: '2x1', sym: 'AAPL' },
  { id: 3, type: 'watchlist', size: '1x1' },
  { id: 4, type: 'heatmap',   size: '2x1' },
  { id: 5, type: 'orderbook', size: '1x1' },
  { id: 6, type: 'portfolio', size: '1x1' },
  { id: 7, type: 'news',      size: '2x1' },
  { id: 8, type: 'bar',       size: '1x1', sym: 'NVDA' },
]

export const WIDGET_SIZES = { line: '2x1', heatmap: '2x1', news: '2x1' }
export const TICKER_SYMS  = ['AAPL', 'MSFT', 'GOOGL', 'TSLA', 'NVDA', 'META', 'AMZN', 'NFLX']
export const WATCHLIST_SYMS = ['AAPL', 'TSLA', 'NVDA', 'META', 'AMD']
export const LINE_SYMS = ['AAPL', 'MSFT', 'GOOGL', 'TSLA', 'NVDA']
