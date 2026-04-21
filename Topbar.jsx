import { useState, useEffect } from 'react'
import { fmt } from '../data/stocks'

const TICKER_SYMS = ['AAPL', 'MSFT', 'GOOGL', 'TSLA', 'NVDA', 'META', 'AMZN', 'NFLX']

export default function Topbar({ stocks }) {
  const [clock, setClock] = useState('')

  useEffect(() => {
    function tick() {
      setClock(new Date().toLocaleTimeString('en-US', {
        hour: '2-digit', minute: '2-digit', second: '2-digit', hour12: false,
      }))
    }
    tick()
    const id = setInterval(tick, 1000)
    return () => clearInterval(id)
  }, [])

  return (
    <div className="topbar">
      <div className="logo">MKTRM</div>

      <div className="ticker-tape">
        {TICKER_SYMS.map(sym => {
          const s   = stocks[sym]
          const pos = s.chg >= 0
          return (
            <div key={sym} className="tick">
              <span className="sym">{sym}</span>
              <span className={`val ${pos ? 'pos' : 'neg'}`}>${fmt(s.price)}</span>
              <span className={`chg ${pos ? 'pos' : 'neg'}`}>
                {pos ? '▲' : '▼'}{Math.abs(s.pct)}%
              </span>
            </div>
          )
        })}
      </div>

      <div className="topbar-right">
        <div className="live-dot" />
        <span>LIVE</span>
        <span>{clock}</span>
      </div>
    </div>
  )
}
