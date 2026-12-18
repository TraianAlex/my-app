import React from 'react';
import { Link } from 'react-router-dom';
import { IngredientsListItem } from './IngredientsListItem';
import './ingredients.scss';

export const IngredientsList = ({ ingredients, isLoading, onDelete }) => {
  return (
    <section className="ingredients-panel">
      <header className="ingredients-header">
        <div>
          <p className="ingredients-kicker">On hand</p>
          <h1>Ingredients</h1>
        </div>
        {!isLoading && (
          <p className="ingredients-count">
            {ingredients.length}{' '}
            {ingredients.length === 1 ? 'item' : 'items'}
          </p>
        )}
      </header>
      {isLoading ? (
        <p className="ingredients-loading">Loading ingredients...</p>
      ) : ingredients.length === 0 ? (
        <p className="ingredients-empty">No ingredients yet.</p>
      ) : (
        <div className="ingredients-rows">
          {ingredients.map((ingredient) => (
            <IngredientsListItem
              key={ingredient.name}
              ingredient={ingredient}
              onDelete={onDelete}
            />
          ))}
        </div>
      )}
      <Link className="ingredients-add" to="/meal-tracker/add-ingredient">
        + Add Ingredient
      </Link>
    </section>
  );
};
