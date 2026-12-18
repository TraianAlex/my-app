import { useState, useEffect, useCallback } from 'react';
import fetcher from 'common/utils/fetcher';

import { secret } from '../../../env';

export const useShoppingList = () => {
  const [isLoading, setIsLoading] = useState(true);
  const [items, setItems] = useState([]);

  const loadShoppingList = useCallback(async () => {
    const items = await fetcher(
      `${secret('REACT_APP_API')}/meal-tracker/shopping-list`,
    );
    setIsLoading(false);
    setItems(items);
  }, []);

  useEffect(() => {
    loadShoppingList();
  }, [loadShoppingList]);

  return { isLoading, items };
};
