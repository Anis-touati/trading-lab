import React, { useState, useEffect } from 'react';
import { LineChart, Line, XAxis, YAxis, Tooltip, ResponsiveContainer, ReferenceLine } from 'recharts';

function generateData(base, points) {
  let price = base;
  return Array.from({ length: points }, (_, i) => {
    price += (Math.random() - 0.48) * 800;
    const hour = Math.floor(i / 2);
    const min = i % 2 === 0 ? '00' : '30';
    return {
      time: `${hour.toString().padStart(2, '0')}:${min}`,
      price: parseFloat(price.toFixed(2)),
      sma: null,
    };
  }).map((d, i, arr) => ({
    ...d,
    sma: i < 19 ? null : parseFloat(
      (arr.slice(i - 19, i + 1).reduce((a, b) => a + b.price, 0) / 20).toFixed(2)
    ),
  }));
}

const TIMEFRAMES = ['1m', '5m', '15m', '1H', '4H', '1D', '1W'];

function CustomTooltip({ active, payload }) {
  if (active && payload && payload.length) {
    return (
      <div className="custom-tooltip">
        <p className="tooltip-time">{payload[0]?.payload?.time}</p>
        <p className="up">Prix: ${payload[0]?.value?.toLocaleString()}</p>
        {payload[1]?.value && <p className="tooltip-sma">SMA20: ${payload[1]?.value?.toLocaleString()}</p>}
      </div>
    );
  }
  return null;
}

function MainChart({ asset }) {
  const [data, setData] = useState(() => generateData(65000, 48));
  const [tf, setTf] = useState('1H');

  useEffect(() => {
    setData(generateData(asset.price - 2000, 48));
  }, [asset, tf]);

  const minPrice = Math.min(...data.map(d => d.price));
  const maxPrice = Math.max(...data.map(d => d.price));

  return (
    <div className="chart-section">
      <div className="chart-header">
        <div className="chart-asset">
          <div className="asset-icon">{asset.icon}</div>
          <div>
            <div className="asset-name">{asset.sym}</div>
            <div className="asset-sub">Crypto · Binance · Spot</div>
          </div>
        </div>
        <div className="asset-price">
          <div className={`current-price ${asset.change >= 0 ? 'up' : 'down'}`}>
            ${asset.price.toLocaleString('en-US', { minimumFractionDigits: 2 })}
          </div>
          <div className={`price-change ${asset.change >= 0 ? 'up' : 'down'}`}>
            {asset.change >= 0 ? '▲' : '▼'} {Math.abs(asset.change).toFixed(2)}%
          </div>
        </div>
      </div>

      <div className="timeframes">
        {TIMEFRAMES.map(t => (
          <button key={t} className={`tf ${tf === t ? 'active' : ''}`} onClick={() => setTf(t)}>
            {t}
          </button>
        ))}
      </div>

      <div className="chart-wrap">
        <ResponsiveContainer width="100%" height={260}>
          <LineChart data={data} margin={{ top: 5, right: 10, bottom: 5, left: 10 }}>
            <XAxis dataKey="time" tick={{ fill: '#4A6080', fontSize: 10 }} tickLine={false} interval={7} />
            <YAxis domain={[minPrice * 0.999, maxPrice * 1.001]} tick={{ fill: '#4A6080', fontSize: 10 }} tickLine={false} orientation="right" tickFormatter={v => '$' + Math.round(v).toLocaleString()} />
            <Tooltip content={<CustomTooltip />} />
            <ReferenceLine y={data[0]?.price} stroke="#1E2F48" strokeDasharray="3 3" />
            <Line type="monotone" dataKey="price" stroke="#4A9EFF" strokeWidth={2} dot={false} activeDot={{ r: 4, fill: '#4A9EFF' }} />
            <Line type="monotone" dataKey="sma" stroke="rgba(255,184,0,0.6)" strokeWidth={1.5} strokeDasharray="4 4" dot={false} />
          </LineChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}

export default MainChart;