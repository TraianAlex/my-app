import React, { useEffect, useState } from 'react';
import { toast } from 'react-toastify';
import firebase from '../../common/firebase/firebase';
import { StockChart } from './stock-chart';
import { useStockHistory } from './use-stock-history';
import { useUserInfo } from './use-user-info';
import './stock.scss';

import { secret } from '../../env';

const formatMoney = (value?: number) =>
  typeof value === 'number' && Number.isFinite(value)
    ? value.toLocaleString('en-US', { style: 'currency', currency: 'USD' })
    : '—';

const formatChange = (value: number) =>
  `${value > 0 ? '+' : ''}${value.toLocaleString('en-US', {
    style: 'currency',
    currency: 'USD',
  })}`;

export const DashboardStocks = () => {
  const [numberOfSharesValue, setNumberOfSharesValue] = useState(0);
  const [fundsAmount, setFundsAmount] = useState('');
  const [tickerInput, setTickerInput] = useState('');
  const [isRefreshing, setIsRefreshing] = useState(false);
  const [isSavingTicker, setIsSavingTicker] = useState(false);
  const [isUpdatingFunds, setIsUpdatingFunds] = useState(false);
  const [userInfo, setUserInfo, reloadUserInfo, userInfoError] = useUserInfo();
  const cashValue = userInfo?.cashValue;
  const sharesValue = userInfo?.sharesValue;
  const numberOfSharesOwned = userInfo?.numberOfSharesOwned;
  const symbol = userInfo?.symbol;
  const {
    stockHistory,
    historyUpdatedAt,
    loadStockHistory,
    error: historyError,
    isLoading,
  } = useStockHistory(symbol);
  const prices = Object.values(stockHistory).map((price) => Number(price));
  const dates = Object.keys(stockHistory);
  const lastPrice = prices.length ? prices[prices.length - 1] : undefined;
  const previousPrice = prices.length > 1 ? prices[prices.length - 2] : undefined;
  const currentPrice = userInfo?.currentSharePrice ?? lastPrice;
  const priceChange =
    typeof lastPrice === 'number' && typeof previousPrice === 'number'
      ? lastPrice - previousPrice
      : undefined;
  const priceChangePct =
    typeof priceChange === 'number' && previousPrice
      ? (priceChange / previousPrice) * 100
      : undefined;
  const isPositive = (priceChange ?? 0) >= 0;
  const chartPositive =
    prices.length > 1 ? prices[prices.length - 1] >= prices[0] : isPositive;
  const totalValue =
    typeof cashValue === 'number' && typeof sharesValue === 'number'
      ? cashValue + sharesValue
      : undefined;
  const orderValue =
    typeof currentPrice === 'number' ? currentPrice * numberOfSharesValue : undefined;
  const hasHistory = dates.length > 0;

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

  const processRequest = async (route: 'buy' | 'sell') => {
    if (numberOfSharesValue <= 0) {
      toast('No shares added');
      return;
    }
    const headers = await authHeaders();
    if (!headers) return;

    const response = await fetch(
      `${secret('REACT_APP_API')}/stock-trading/stocks/${route}`,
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
        `${secret('REACT_APP_API')}/stock-trading/symbol`,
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
        `${secret('REACT_APP_API')}/stock-trading/refresh`,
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
      if (body.stale) {
        toast('Prices are still cached. The next Alpha Vantage refresh is available after 30 minutes.');
      } else {
        toast('Stock history refreshed');
      }
      await Promise.all([reloadUserInfo(), loadStockHistory()]);
    } finally {
      setIsRefreshing(false);
    }
  };

  const buyShares = () => processRequest('buy');
  const sellShares = () => processRequest('sell');

  const updateFunds = async (route: 'add' | 'withdraw') => {
    const amount = Math.round(Number(fundsAmount) * 100) / 100;
    if (!Number.isFinite(amount) || amount <= 0) {
      toast('Enter a positive amount');
      return;
    }
    const headers = await authHeaders();
    if (!headers) return;

    setIsUpdatingFunds(true);
    try {
      const response = await fetch(
        `${secret('REACT_APP_API')}/stock-trading/funds/${route}`,
        {
          method: 'post',
          body: JSON.stringify({ amount }),
          headers,
        },
      );
      const body = await response.json();
      if (response.ok) {
        setUserInfo(body);
        setFundsAmount('');
        toast(
          route === 'add'
            ? `Added ${formatMoney(amount)} to your portfolio`
            : `Withdrew ${formatMoney(amount)} from your portfolio`,
        );
      } else {
        toast(body.message || 'Could not update funds');
      }
    } finally {
      setIsUpdatingFunds(false);
    }
  };

  return (
    <div className="stocks">
      <div className="stocks-shell">
        <header className="stocks-hero">
          <div>
            <p className="stocks-kicker">Portfolio</p>
            <h1>{userInfo ? formatMoney(totalValue) : 'Loading...'}</h1>
            <p className="stocks-hero-copy">
              Cash plus the market value of the shares you hold.
            </p>
          </div>
          <dl className="stocks-metrics">
            <div>
              <dt>Cash</dt>
              <dd>{formatMoney(cashValue)}</dd>
            </div>
            <div>
              <dt>Holdings</dt>
              <dd>{formatMoney(sharesValue)}</dd>
            </div>
            <div>
              <dt>Shares</dt>
              <dd>{numberOfSharesOwned ?? '—'}</dd>
            </div>
          </dl>
        </header>

        <form
          className="stocks-funds"
          onSubmit={(event) => {
            event.preventDefault();
            updateFunds('add');
          }}
        >
          <div>
            <p className="stocks-kicker">Cash</p>
            <h2>Manage funds</h2>
            <p className="stocks-ticket-copy">
              Add or withdraw cash. Available cash is {formatMoney(cashValue)}.
            </p>
          </div>
          <label className="stocks-field">
            <span>Amount</span>
            <input
              type="number"
              min="0.01"
              step="0.01"
              value={fundsAmount}
              placeholder="0.00"
              onChange={(e) => setFundsAmount(e.target.value)}
            />
          </label>
          <div className="stocks-funds-actions">
            <button className="buy-button" type="submit" disabled={isUpdatingFunds}>
              {isUpdatingFunds ? 'Updating...' : 'Add funds'}
            </button>
            <button
              className="sell-button"
              type="button"
              disabled={isUpdatingFunds}
              onClick={() => updateFunds('withdraw')}
            >
              Withdraw funds
            </button>
          </div>
        </form>

        <div className="stocks-grid">
          <section className="stocks-quote">
            <div className="stocks-quote-top">
              <div>
                <p className="stocks-kicker">Quote</p>
                <h2>{symbol || '—'}</h2>
              </div>
              <div className="stocks-price-block">
                <p className="stocks-price">{formatMoney(currentPrice)}</p>
                {typeof priceChange === 'number' &&
                typeof priceChangePct === 'number' ? (
                  <p className={isPositive ? 'stocks-change up' : 'stocks-change down'}>
                    {`${formatChange(priceChange)} (${priceChangePct > 0 ? '+' : ''}${priceChangePct.toFixed(2)}%)`}
                  </p>
                ) : (
                  <p className="stocks-change">Waiting for the latest close</p>
                )}
              </div>
            </div>

            <form
              className="stocks-ticker"
              onSubmit={(event) => {
                event.preventDefault();
                confirmTicker();
              }}
            >
              <label className="stocks-field">
                <span>Ticker</span>
                <input
                  type="text"
                  value={tickerInput}
                  placeholder="TSLA"
                  onChange={(e) => setTickerInput(e.target.value.toUpperCase())}
                />
              </label>
              <button type="submit" disabled={isSavingTicker}>
                {isSavingTicker ? 'Saving...' : 'Set ticker'}
              </button>
              <button
                type="button"
                className="stocks-secondary"
                onClick={refreshHistory}
                disabled={isRefreshing}
              >
                {isRefreshing ? 'Refreshing...' : 'Refresh prices'}
              </button>
            </form>
            <p className="stocks-hint">
              Prices refresh automatically at most every 30 minutes and stay cached.
              {historyUpdatedAt || userInfo?.historyUpdatedAt
                ? ` Last update ${new Date(
                    historyUpdatedAt || userInfo?.historyUpdatedAt || '',
                  ).toLocaleString(undefined, {
                    dateStyle: 'medium',
                    timeStyle: 'short',
                  })}.`
                : ''}
            </p>

            <div className="stocks-chart">
              {hasHistory ? (
                <StockChart
                  xValues={dates}
                  yValues={prices}
                  positive={chartPositive}
                />
              ) : (
                <p className="stocks-empty">
                  {!userInfo || isLoading
                    ? 'Loading price history...'
                    : 'No stock history yet. Set a ticker or refresh prices.'}
                </p>
              )}
            </div>
          </section>

          <aside className="stocks-ticket">
            <p className="stocks-kicker">Order</p>
            <h2>Trade {symbol || 'shares'}</h2>
            <p className="stocks-ticket-copy">
              You currently own {numberOfSharesOwned ?? 0}{' '}
              {numberOfSharesOwned === 1 ? 'share' : 'shares'}.
            </p>
            <label className="stocks-field">
              <span>Quantity</span>
              <input
                type="number"
                min="0"
                value={numberOfSharesValue}
                onChange={(e) => setNumberOfSharesValue(+e.target.value)}
              />
            </label>
            <div className="stocks-order-row">
              <span>Estimated value</span>
              <strong>{formatMoney(orderValue)}</strong>
            </div>
            <div className="stocks-trade-actions">
              <button className="buy-button" type="button" onClick={buyShares}>
                Buy
              </button>
              <button className="sell-button" type="button" onClick={sellShares}>
                Sell
              </button>
            </div>
          </aside>
        </div>
      </div>
    </div>
  );
};
