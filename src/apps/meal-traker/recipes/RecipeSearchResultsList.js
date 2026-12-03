import React from 'react';
import { RecipeSearchResultsListItem } from './RecipeSearchResultsListItem';

export const RecipeSearchResultsList = ({ ingredients, recipes }) => {
  const recipeList = Array.isArray(recipes) ? recipes : [];

  return (
    <>
      {recipeList.map((recipe) => (
        <RecipeSearchResultsListItem
          key={recipe._id || recipe.id}
          recipe={recipe}
          ingredients={ingredients}
        />
      ))}
    </>
  );
};
