import { useState, useEffect } from 'react';
import fetcher from 'common/utils/fetcher';
import { Recipe } from 'common/types';

import { secret } from '../../../env';

export const useRecipeSearchResults = (searchString: string) => {
  const [isLoading, setIsLoading] = useState(false);
  const [searchResults, setSearchResults] = useState<Recipe[]>([]);

  useEffect(() => {
    if (!searchString) {
      setIsLoading(false);
      setSearchResults([]);
      return;
    }

    let cancelled = false;
    const loadSearchResults = async () => {
      setIsLoading(true);
      try {
        const results = await fetcher(
          `${secret('REACT_APP_API')}/meal-tracker/recipes?search=${encodeURIComponent(searchString)}`,
        );
        if (!cancelled) {
          setSearchResults(Array.isArray(results) ? results : []);
        }
      } catch {
        if (!cancelled) {
          setSearchResults([]);
        }
      } finally {
        if (!cancelled) {
          setIsLoading(false);
        }
      }
    };

    loadSearchResults();
    return () => {
      cancelled = true;
    };
  }, [searchString]);

  return { isLoading, searchResults };
};
