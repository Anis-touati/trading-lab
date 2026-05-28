import React from 'react';

function Navbar({ time }) {
  const tabs = ['Marchés', 'Portefeuille', 'Screener', 'Backtesting', 'Alertes'];
  const [active, setActive] = React.useState('Marchés');

  return (
    <nav className="navbar">
      <div className="nav-logo">
        <div className="logo-mark">📈</div>
        <span>Trading<strong>Lab</strong></span>
      </div>
      <div className="nav-tabs">
        {tabs.map(tab => (
          <div
            key={tab}
            className={`nav-tab ${active === tab ? 'active' : ''}`}
            onClick={() => setActive(tab)}
          >
            {tab}
          </div>
        ))}
      </div>
      <div className="nav-right">
        <div className="clock">{time.toLocaleTimeString('fr-CA')}</div>
        <div className="live-badge">
          <span className="dot"></span> MARKET LIVE
        </div>
      </div>
    </nav>
  );
}

export default Navbar;