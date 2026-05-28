import React from 'react';

const POSITIONS = [
  { icon: '₿', sym: 'BTC', qty: '0.842 BTC', value: '$56,820', pnl: '+$8,240', pct: '+17%', up: true },
  { icon: 'Ξ', sym: 'ETH', qty: '12.5 ETH', value: '$42,187', pnl: '+$6,100', pct: '+16.9%', up: true },
  { icon: '🍎', sym: 'AAPL', qty: '85 actions', value: '$15,640', pnl: '+$2,100', pct: '+15.5%', up: true },
  { icon: '🟢', sym: 'NVDA', qty: '18 actions', value: '$10,200', pnl: '-$1,900', pct: '-15.7%', up: false },
];

const EVENTS = [
  { level: 'ÉLEVÉ', title: 'CPI USA · Inflation', time: 'Demain 08h30', type: 'high' },
  { level: 'MED', title: 'Fed · Discours Powell', time: 'Jeudi 14h00', type: 'med' },
  { level: 'BAS', title: 'NVDA · Résultats T2', time: 'Vendredi après clôture', type: 'low' },
];

function Portfolio() {
  return (
    <div className="portfolio-panel">
      <div className="section-title">Portefeuille</div>
      <div className="portfolio-total up">$124,847.32</div>
      <div className="portfolio-sub">
        Performance totale <span className="up">+$18,340 (+17.2%)</span>
      </div>

      <div className="portfolio-list">
        {POSITIONS.map(p => (
          <div key={p.sym} className="position">
            <div className="pos-icon">{p.icon}</div>
            <div className="pos-info">
              <div className="pos-sym">{p.sym}</div>
              <div className="pos-qty">{p.qty}</div>
            </div>
            <div className="pos-value">
              <div className="pos-price">{p.value}</div>
              <div className={`pos-pnl ${p.up ? 'up' : 'down'}`}>
                {p.pnl} {p.pct}
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="section-title" style={{marginTop: '20px'}}>Calendrier éco.</div>
      <div className="events-list">
        {EVENTS.map((e, i) => (
          <div key={i} className="event-row">
            <div className={`event-level level-${e.type}`}>{e.level}</div>
            <div>
              <div className="event-title">{e.title}</div>
              <div className="event-time">{e.time}</div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Portfolio;