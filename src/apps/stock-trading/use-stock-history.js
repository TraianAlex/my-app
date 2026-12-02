import { useState, useEffect } from 'react';

const zip = (/** @type {string[]} */ keys, /** @type {number[]} */ values) =>
  keys.reduce(
    (acc, key, i) => ({
      ...acc,
      [key]: values[i],
    }),
    {},
  );

export const useStockHistory = () => {
  const [stockHistory, setStockHistory] = useState({});

  useEffect(() => {
    const loadStockHistory = async () => {
      const response = await fetch(
        `${process.env.REACT_APP_API}/stock-trading/stock-history`,
      );
      const fullHistory = await response.json();
      const series = fullHistory?.['Time Series (Daily)'];
      if (!series) {
        return;
      }

      // Alpha Vantage lists the newest day first. The chart and the
      // "current price" label expect oldest first.
      const times = Object.keys(series).reverse();
      const priceSnapshots = times.map((time) => series[time]['4. close']);

      setStockHistory(zip(times, priceSnapshots));
    };

    loadStockHistory();
    const interval = setInterval(loadStockHistory, 300000);
    return () => clearInterval(interval);
  }, []);

  return stockHistory;
};
