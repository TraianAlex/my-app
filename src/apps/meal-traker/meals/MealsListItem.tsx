import React from 'react';
import { Link } from 'react-router-dom';

export const MealsListItem = ({ meal, date, isToday, onDelete }) => {
  const weekday = date.toLocaleDateString(undefined, { weekday: 'short' });
  const month = date.toLocaleDateString(undefined, { month: 'short' });
  const recipeName = meal?.recipe?.name;

  return (
    <article
      className={`meal-day${meal ? ' has-meal' : ' is-empty'}${
        isToday ? ' is-today' : ''
      }`}
    >
      <div className="meal-date">
        <span className="meal-weekday">{isToday ? 'Today' : weekday}</span>
        <strong>{date.getDate()}</strong>
        <span className="meal-month">{month}</span>
      </div>
      <div className="meal-info">
        <p className="meal-name">{recipeName || 'No meal planned'}</p>
        <p className="meal-meta">
          {meal ? 'Ready for this day' : 'Choose a recipe to fill this day'}
        </p>
      </div>
      {meal ? (
        <button
          type="button"
          className="meal-delete"
          onClick={() => onDelete(meal._id)}
          aria-label={`Delete ${recipeName || 'planned meal'}`}
        >
          <span className="fa fa-trash" aria-hidden="true" />
        </button>
      ) : (
        <Link
          className="meal-add"
          to={`/meal-tracker/recipes?date=${date.toString()}`}
        >
          Add
        </Link>
      )}
    </article>
  );
};
