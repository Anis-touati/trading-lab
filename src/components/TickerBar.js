import React, { useState, useEffect } from 'react';

const TICKERS = [
  { sym: 'BTC/USD', price: 67482.50, change: 1.87, icon: '₿' },
  { sym: 'ETH/USD', price: 3372.18, change: -0.42, icon: 'Ξ' },
  { sym: 'AAPL', price: 184.15, change: 0.83, icon: '🍎' },
  { sym: 'NVDA', price: 567.32, change: 3.21, icon: '🟢' },
  { sym: 'S&P 500', price: 5248.80, change: 0.31, icon: '📊' },
  { sym: 'EUR/USD', price: 1.0842, change: -0.12, icon: '💶' },
  { sym: 'OR/USD', price: 2342.40, change: 0.54, icon: '🥇' },
];

function TickerBar({ onSelect }) {
  const [tickers, setTickers] = useState(TICKERS);

  useEffect(() => {
    const interval = setInterval(() => {
      setTickers(prev => prev.map(t => ({
        ...t,
        price: parseFloat((t.price + (Math.random() - 0.49) * (t.price * 0.001)).toFixed(2)),
        change: parseFloat((t.change + (Math.random() - 0.5) * 0.05).toFixed(2)),
      })));
    }, 2000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="ticker-bar">
      {tickers.map(t => (
        <div key={t.sym} className="ticker-item" onClick={() => onSelect(t)}>
          <div className="ticker-sym">{t.sym}</div>
          <div className={`ticker-price ${t.change >= 0 ? 'up' : 'down'}`}>
            ${t.price.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
          </div>
          <div className={`ticker-change ${t.change >= 0 ? 'up' : 'down'}`}>
            {t.change >= 0 ? '▲' : '▼'} {Math.abs(t.change).toFixed(2)}%
          </div>
        </div>
      ))}
    </div>
  );
}

export default TickerBar;