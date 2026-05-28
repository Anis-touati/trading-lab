import React from 'react';

const INDICATORS = [
  { label: 'RSI (14)', value: '58.4', signal: 'Haussier', type: 'buy' },
  { label: 'MACD', value: '+124.2', signal: 'Achat', type: 'buy' },
  { label: 'SMA 200', value: '$61,820', signal: 'Au-dessus', type: 'buy' },
  { label: 'Volume 24h', value: '$38.2B', signal: 'Normal', type: 'neutral' },
];

function Indicators() {
  return (
    <div className="indicators">
      {INDICATORS.map(ind => (
        <div key={ind.label} className="ind-card">
          <div className="ind-label">{ind.label}</div>
          <div className={`ind-value ${ind.type === 'buy' ? 'up' : ''}`}>
            {ind.value}
          </div>
          <div className={`ind-signal signal-${ind.type}`}>
            ● {ind.signal}
          </div>
        </div>
      ))}
    </div>
  );
}

export default Indicators;