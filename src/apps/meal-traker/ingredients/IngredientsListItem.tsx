import React from 'react';

export const IngredientsListItem = ({ ingredient, onDelete }) => {
  return (
    <article className="ingredient-row">
      <div className="ingredient-info">
        <p className="ingredient-name">{ingredient.name}</p>
        <p className="ingredient-amount">
          {ingredient.amount} {ingredient.units}
        </p>
      </div>
      <button
        type="button"
        className="ingredient-delete"
        onClick={() => onDelete(ingredient.name)}
        aria-label={`Delete ${ingredient.name}`}
      >
        <span className="fa fa-trash" aria-hidden="true" />
      </button>
    </article>
  );
};
