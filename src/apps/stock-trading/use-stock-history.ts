import { useState, useEffect, useCallback } from 'react';
import firebase from '../../common/firebase/firebase';

import { secret } from '../../env';

const zip = (keys: string[], values: number[]) =>
  keys.reduce<Record<string, number>>(
    (acc, key, i) => ({
      ...acc,
      [key]: values[i],
    }),
    {},
  );

export const useStockHistory = (symbol) => {
  const [stockHistory, setStockHistory] = useState<Record<string, number>>({});
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const loadStockHistory = useCallback(async () => {
    const user = firebase.auth().currentUser;
    if (!user || !symbol) {
      setStockHistory({});
      return;
    }

    setIsLoading(true);
    try {
      const response = await fetch(
        `${secret('REACT_APP_API')}/stock-trading/stock-history`,
        {
          headers: {
            AuthToken: await user.getIdToken(),
          },
        },
      );
      const fullHistory = await response.json();
      if (!response.ok) {
        setError(fullHistory.message || 'Could not load stock history');
        return;
      }

      const series = fullHistory?.['Time Series (Daily)'];
      if (!series) {
        setError('Stock history is not loaded yet');
        return;
      }

      // Alpha Vantage lists the newest day first. The chart and the
      // "current price" label expect oldest first.
      const times = Object.keys(series).reverse();
      const priceSnapshots = times.map((time) => series[time]['4. close']);

      setStockHistory(zip(times, priceSnapshots));
      setError('');
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Could not load stock history');
    } finally {
      setIsLoading(false);
    }
  }, [symbol]);

  useEffect(() => {
    loadStockHistory();
    const interval = setInterval(loadStockHistory, 300000);
    return () => clearInterval(interval);
  }, [loadStockHistory]);

  return { stockHistory, loadStockHistory, error, isLoading };
};
