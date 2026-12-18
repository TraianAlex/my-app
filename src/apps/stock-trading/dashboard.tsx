import React, { useEffect, useState } from 'react';
import { toast } from 'react-toastify';
import firebase from '../../common/firebase/firebase';
import { StockChart } from './stock-chart';
import { useStockHistory } from './use-stock-history';
import { useUserInfo } from './use-user-info';
import './stock.scss';

export const DashboardStocks = () => {
  const [numberOfSharesValue, setNumberOfSharesValue] = useState(0);
  const [tickerInput, setTickerInput] = useState('');
  const [isRefreshing, setIsRefreshing] = useState(false);
  const [isSavingTicker, setIsSavingTicker] = useState(false);
  const [userInfo, setUserInfo, reloadUserInfo, userInfoError] = useUserInfo();
  const cashValue = userInfo?.cashValue;
  const sharesValue = userInfo?.sharesValue;
  const numberOfSharesOwned = userInfo?.numberOfSharesOwned;
  const symbol = userInfo?.symbol;
  const { stockHistory, loadStockHistory, error: historyError, isLoading } =
    useStockHistory(symbol);
  /**
   * @type {number[]}
   */
  const prices = Object.values(stockHistory);

  useEffect(() => {
    if (symbol) setTickerInput(symbol);
  }, [symbol]);

  useEffect(() => {
    if (userInfoError) toast(userInfoError);
  }, [userInfoError]);

  useEffect(() => {
    if (historyError) toast(historyError);
  }, [historyError]);

  const authHeaders = async () => {
    const user = firebase.auth().currentUser;
    if (!user) {
      toast('Please sign in to trade stocks');
      return null;
    }
    return {
      AuthToken: await user.getIdToken(),
      'Content-Type': 'application/json',
    };
  };

  const processRequest = async (/** @type {'buy' | 'sell'} */ route) => {
    if (numberOfSharesValue <= 0) {
      toast('No shares added');
      return;
    }
    const headers = await authHeaders();
    if (!headers) return;

    const response = await fetch(
      `${process.env.REACT_APP_API}/stock-trading/stocks/${route}`,
      {
        method: 'post',
        body: JSON.stringify({ numberOfShares: numberOfSharesValue }),
        headers,
      },
    );
    const updatedUserInfo = await response.json();
    if (response.ok) {
      setUserInfo(updatedUserInfo);
      toast(`Successfully processed ${numberOfSharesValue} shares`);
    } else {
      toast(updatedUserInfo.message);
    }
    setNumberOfSharesValue(0);
  };

  const confirmTicker = async () => {
    const nextSymbol = tickerInput.trim().toUpperCase();
    if (!nextSymbol) {
      toast('Enter a ticker symbol');
      return;
    }
    const headers = await authHeaders();
    if (!headers) return;

    setIsSavingTicker(true);
    try {
      const response = await fetch(
        `${process.env.REACT_APP_API}/stock-trading/symbol`,
        {
          method: 'post',
          body: JSON.stringify({ symbol: nextSymbol }),
          headers,
        },
      );
      const body = await response.json();
      if (!response.ok) {
        toast(body.message || 'Could not update ticker');
        return;
      }
      setUserInfo({
        cashValue: body.cashValue,
        numberOfSharesOwned: body.numberOfSharesOwned,
        sharesValue: body.sharesValue,
        symbol: body.symbol,
        currentSharePrice: body.currentSharePrice,
        historyUpdatedAt: body.historyUpdatedAt,
      });
      toast(`Ticker set to ${body.symbol}`);
      await loadStockHistory();
    } finally {
      setIsSavingTicker(false);
    }
  };

  const refreshHistory = async () => {
    const headers = await authHeaders();
    if (!headers) return;

    setIsRefreshing(true);
    try {
      const response = await fetch(
        `${process.env.REACT_APP_API}/stock-trading/refresh`,
        {
          method: 'post',
          headers,
        },
      );
      const body = await response.json();
      if (!response.ok) {
        toast(body.message || 'Could not refresh prices');
        return;
      }
      toast('Stock history refreshed');
      await Promise.all([reloadUserInfo(), loadStockHistory()]);
    } finally {
      setIsRefreshing(false);
    }
  };

  const buyShares = () => processRequest('buy');
  const sellShares = () => processRequest('sell');

  return (
    <div className="stocks">
      <h2 className="section-heading">Stock Trading App</h2>
      <div className="centered-container ticker-controls">
        <input
          type="text"
          value={tickerInput}
          placeholder="Ticker (e.g. TSLA)"
          className="d-block w-100 mb-2"
          onChange={(e) => setTickerInput(e.target.value.toUpperCase())}
        />
        <div className="ticker-actions">
          <button onClick={confirmTicker} disabled={isSavingTicker}>
            {isSavingTicker ? 'Saving...' : 'Set ticker'}
          </button>
          <button onClick={refreshHistory} disabled={isRefreshing}>
            {isRefreshing ? 'Refreshing...' : 'Refresh prices'}
          </button>
        </div>
        <p className="ticker-hint">
          Active ticker: <strong>{symbol || '...'}</strong>. Free Alpha Vantage
          allows 25 requests/day and 5/minute; prices auto-refresh every 12
          hours and stay cached between refreshes.
        </p>
      </div>
      {Object.keys(stockHistory).length > 0 ? (
        <div className="centered-container">
          <StockChart
            xValues={Object.keys(stockHistory)}
            yValues={Object.values(stockHistory)}
          />
          <div className="financial-info-section">
            <div className="info-item">
              Current Share Price: ${prices[prices.length - 1]}
            </div>
            <div className="info-item">
              You currently own {numberOfSharesOwned} shares
            </div>
            <div className="info-item">Cash Balance: ${cashValue}</div>
            <div className="info-item">Portfolio Value: ${sharesValue}</div>
            <div className="info-item">
              Total Value: ${cashValue + sharesValue}
            </div>
            <input
              type="number"
              value={numberOfSharesValue}
              className="d-block w-100 mb-3"
              onChange={(e) => setNumberOfSharesValue(+e.target.value)}
            />
            <div>
              <button className="buy-button" onClick={buyShares}>
                Buy
              </button>
              <button className="sell-button" onClick={sellShares}>
                Sell
              </button>
            </div>
          </div>
        </div>
      ) : (
        <p>{isLoading ? 'Loading...' : 'No stock history yet. Set a ticker or refresh.'}</p>
      )}
    </div>
  );
};
