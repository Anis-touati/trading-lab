import React, { useState, useEffect } from 'react';
import './App.css';
import Navbar from './components/Navbar';
import TickerBar from './components/TickerBar';
import MainChart from './components/MainChart';
import Portfolio from './components/Portfolio';
import Signals from './components/Signals';
import Indicators from './components/Indicators';

function App() {
  const [selectedAsset, setSelectedAsset] = useState({
    sym: 'BTC/USD', price: 67482.50, change: 1.87, icon: '₿'
  });
  const [currentTime, setCurrentTime] = useState(new Date());

  useEffect(() => {
    const timer = setInterval(() => setCurrentTime(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  return (
    <div className="app">
      <Navbar time={currentTime} />
      <TickerBar onSelect={setSelectedAsset} />
      <div className="layout">
        <div className="main-col">
          <MainChart asset={selectedAsset} />
          <Indicators />
          <Signals />
        </div>
        <div className="side-col">
          <Portfolio />
        </div>
      </div>
    </div>
  );
}

export default App;