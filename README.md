# MKTRM — Stock Dashboard

A drag-and-drop stock market dashboard built with React + Vite.

## Stack

- **React 18** — UI components
- **Vite** — dev server & bundler
- **Chart.js + react-chartjs-2** — line and bar charts
- No UI library, no Tailwind — pure CSS with custom properties

## Setup

```bash
npm install
npm run dev
```

Then open http://localhost:5173

## Build for production

```bash
npm run build
npm run preview
```

## Project structure

```
src/
├── main.jsx              # Entry point
├── App.jsx               # Root component — layout, widget state, drag-drop
├── index.css             # All styles (CSS custom properties for theming)
├── data/
│   └── stocks.js         # Stock data, price simulation, constants
├── hooks/
│   ├── useStocks.js      # Live price simulation (3s interval)
│   └── useDragDrop.js    # Drag-and-drop state
└── components/
    ├── Topbar.jsx        # Sticky header with ticker tape + clock
    ├── WidgetShell.jsx   # Draggable wrapper for each widget
    └── Widgets.jsx       # All widget types (Price, Line, Watchlist, etc.)
```

## Widgets

| Widget     | Size  | Description                          |
|------------|-------|--------------------------------------|
| Price      | 1×1   | 4-stock metric overview              |
| Line Chart | 2×1   | Intraday price chart, sym-switchable |
| Watchlist  | 1×1   | 5 stocks with sparklines             |
| Order Book | 1×1   | Bid/ask ladder for AAPL              |
| Heatmap    | 2×1   | Color-coded performance grid         |
| Portfolio  | 1×1   | Allocation breakdown + value         |
| News       | 2×1   | Tagged news feed                     |
| Volume     | 1×1   | Bar chart of intraday volume         |

Drag any widget onto another to swap positions. Click ✕ to remove. Use the toolbar to add new widgets.
