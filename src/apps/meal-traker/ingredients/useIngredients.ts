import { useState, useEffect, useCallback } from 'react';
import fetcher from 'common/utils/fetcher';
import { Ingredient } from 'common/types';

import { secret } from '../../../env';

export const useIngredients = () => {
  const [isLoading, setIsLoading] = useState(true);
  const [ingredients, setIngredients] = useState<Ingredient[]>([]);

  const loadIngredients = useCallback(async () => {
    setIsLoading(true);
    const ingredients = await fetcher(
      `${secret('REACT_APP_API')}/meal-tracker/ingredients`,
    );
    setIngredients(ingredients);
    setIsLoading(false);
  }, []);

  useEffect(() => {
    loadIngredients();
  }, [loadIngredients]);

  return { isLoading, ingredients, setIngredients };
};
