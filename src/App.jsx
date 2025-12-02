import React from 'react';
import stockData from './data/nvda-stock.json';
import './App.css';

function App() {
  const isPositive = stockData.change >= 0;

  return (
    <div className="dashboard">
      <header className="header">
        <h1>Stock Dashboard</h1>
      </header>

      <main className="main-content">
        <div className="stock-card">
          <div className="stock-header">
            <div>
              <h2 className="symbol">{stockData.symbol}</h2>
              <p className="company-name">{stockData.companyName}</p>
            </div>
            <div className="price-info">
              <div className="current-price">${stockData.currentPrice.toFixed(2)}</div>
              <div className={`change ${isPositive ? 'positive' : 'negative'}`}>
                {isPositive ? '▲' : '▼'} ${Math.abs(stockData.change).toFixed(2)} ({isPositive ? '+' : ''}{stockData.changePercent.toFixed(2)}%)
              </div>
            </div>
          </div>

          <div className="stats-grid">
            <div className="stat-item">
              <span className="stat-label">Previous Close</span>
              <span className="stat-value">${stockData.previousClose.toFixed(2)}</span>
            </div>
            <div className="stat-item">
              <span className="stat-label">Day High</span>
              <span className="stat-value">${stockData.dayHigh.toFixed(2)}</span>
            </div>
            <div className="stat-item">
              <span className="stat-label">Day Low</span>
              <span className="stat-value">${stockData.dayLow.toFixed(2)}</span>
            </div>
            <div className="stat-item">
              <span className="stat-label">Volume</span>
              <span className="stat-value">{(stockData.volume / 1000000).toFixed(2)}M</span>
            </div>
            <div className="stat-item">
              <span className="stat-label">Market Cap</span>
              <span className="stat-value">${stockData.marketCap}</span>
            </div>
            <div className="stat-item">
              <span className="stat-label">52 Week Range</span>
              <span className="stat-value">${stockData.fiftyTwoWeekLow.toFixed(2)} - ${stockData.fiftyTwoWeekHigh.toFixed(2)}</span>
            </div>
          </div>

          <div className="historical-section">
            <h3>Recent Price History</h3>
            <div className="history-list">
              {stockData.historicalData.map((item, index) => (
                <div key={index} className="history-item">
                  <span className="history-date">{item.date}</span>
                  <span className="history-price">${item.price.toFixed(2)}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}

export default App;
