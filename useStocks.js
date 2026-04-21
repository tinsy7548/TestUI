import { useState, useEffect, useRef } from 'react'
import {
  INITIAL_STOCKS,
  buildPriceHistories,
  buildTimeLabels,
  tickStocks,
} from '../data/stocks'

export function useStocks() {
  const [stocks, setStocks]      = useState(() => ({ ...INITIAL_STOCKS }))
  const [histories, setHistories]= useState(() => buildPriceHistories(INITIAL_STOCKS))
  const [timeLabels]             = useState(() => buildTimeLabels())

  const stocksRef    = useRef(stocks)
  const historiesRef = useRef(histories)
  stocksRef.current    = stocks
  historiesRef.current = histories

  useEffect(() => {
    const id = setInterval(() => {
      const { stocks: next, histories: nextHist } = tickStocks(
        stocksRef.current,
        historiesRef.current
      )
      setStocks(next)
      setHistories(nextHist)
    }, 3000)
    return () => clearInterval(id)
  }, [])

  return { stocks, histories, timeLabels }
}
