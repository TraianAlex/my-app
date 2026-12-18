import React, { useState } from 'react';
import { BackButton } from '../ui';
import { useIngredients } from '../ingredients';
import { RecipeSearchResultsList } from './RecipeSearchResultsList';
import { useRecipeSearchResults } from './useRecipeSearchResults';

export const RecipeSearchPage = () => {
  const [searchString, setSearchString] = useState('');
  const [searchInputValue, setSearchInputValue] = useState('');
  const { ingredients } = useIngredients();
  const { isLoading, searchResults } = useRecipeSearchResults(searchString);

  const onSearch = (event) => {
    event.preventDefault();
    setSearchString(searchInputValue.trim());
  };

  return (
    <div className="meal-tracker">
      <BackButton />
      <div className="centered-container">
        <h1>Add Meal to Plan</h1>
        <form onSubmit={onSearch}>
          <input
            type="text"
            className="d-block w-100 mt-3 mb-3"
            placeholder="Enter keyword here"
            value={searchInputValue}
            onChange={(event) => setSearchInputValue(event.target.value)}
          />
          <button type="submit" className="d-block w-100 mb-3">
            Search
          </button>
        </form>
        {isLoading && <p>Searching...</p>}
        {!isLoading && searchString && searchResults.length === 0 && (
          <p>No recipes found for "{searchString}".</p>
        )}
        <RecipeSearchResultsList
          recipes={searchResults}
          ingredients={ingredients}
        />
      </div>
    </div>
  );
};
