import React from 'react';

const SIGNALS = [
  { type: 'BUY', asset: 'BTC', desc: 'Croisement SMA 50/200 · Golden Cross détecté', time: '14:32' },
  { type: 'SELL', asset: 'ETH', desc: 'RSI en zone de surachat (78.2) · Divergence baissière', time: '13:18' },
  { type: 'BUY', asset: 'AAPL', desc: 'Support testé à $178.40 · Rebond technique confirmé', time: '11:05' },
  { type: 'BUY', asset: 'NVDA', desc: 'Breakout résistance · Volume +340% au-dessus moyenne', time: '10:47' },
];

function Signals() {
  return (
    <div className="signals-section">
      <div className="section-title">
        <span>Signaux récents</span>
        <span className="see-all">Voir tout</span>
      </div>
      <div className="signals-list">
        {SIGNALS.map((s, i) => (
          <div key={i} className="signal-row">
            <div className={`signal-type type-${s.type.toLowerCase()}`}>
              {s.type}
            </div>
            <div className="signal-asset">{s.asset}</div>
            <div className="signal-desc">{s.desc}</div>
            <div className="signal-time">{s.time}</div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Signals;