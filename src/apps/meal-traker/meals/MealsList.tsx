import React from 'react';
import { MealsListItem } from './MealsListItem';
import './meals.scss';

const next7Days = Array(7)
  .fill(undefined)
  .map((_, i) => {
    const date = new Date();
    date.setDate(date.getDate() + i);
    return date;
  });

const datesAreSameDay = (date1, date2) =>
  date1.getYear() === date2.getYear() &&
  date1.getMonth() === date2.getMonth() &&
  date1.getDate() === date2.getDate();

export const MealsList = ({ meals, isLoading, onDelete }) => {
  const plannedCount = isLoading
    ? 0
    : next7Days.filter((date) =>
        meals.find((meal) => datesAreSameDay(date, meal.plannedDate)),
      ).length;

  return (
    <section className="meals-list">
      <header className="meals-header">
        <div>
          <p className="meals-kicker">Next 7 days</p>
          <h1>Planned Meals</h1>
        </div>
        {!isLoading && (
          <p className="meals-count">
            {plannedCount} of 7 planned
          </p>
        )}
      </header>
      {isLoading ? (
        <p className="meals-loading">Loading meals...</p>
      ) : (
        <div className="meals-days">
          {next7Days.map((date, index) => {
            const mealForDay = meals.find((meal) =>
              datesAreSameDay(date, meal.plannedDate),
            );

            return (
              <MealsListItem
                key={index}
                meal={mealForDay}
                date={date}
                isToday={index === 0}
                onDelete={onDelete}
              />
            );
          })}
        </div>
      )}
    </section>
  );
};
