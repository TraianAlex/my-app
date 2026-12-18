import React from 'react';
import { Link } from 'react-router-dom';
import fetcher from 'common/utils/fetcher';
import '../meal-tracker.scss';
import { MealsList, useMeals } from '../meals';
import { IngredientsList, useIngredients } from '../ingredients';
import { useConfirmDelete } from 'common/components/ConfirmDelete';

import { secret } from '../../../env';

export const HomePage = () => {
  const confirmDelete = useConfirmDelete();
  const { meals, isLoading: isLoadingMeals, setMeals } = useMeals();
  const {
    ingredients,
    isLoading: isLoadingIngredients,
    setIngredients,
  } = useIngredients();

  const onDeleteMeal = async (id) => {
    const confirmed = await confirmDelete('Delete this planned meal?');
    if (!confirmed) {
      return;
    }
    const updatedMeals = await fetcher(
      `${secret('REACT_APP_API')}/meal-tracker/meals/${id}`,
      { method: 'delete' },
    );
    setMeals(updatedMeals);
  };

  const onDeleteIngredient = async (name) => {
    const confirmed = await confirmDelete(`Delete ingredient "${name}"?`);
    if (!confirmed) {
      return;
    }
    const updatedIngredients = await fetcher(
      `${secret('REACT_APP_API')}/meal-tracker/ingredients/${name}`,
      { method: 'delete' },
    );
    setIngredients(updatedIngredients);
  };

  return (
    <div className="d-flex flex-column meal-tracker meal-tracker-home">
      <div className="d-flex flex-wrap justify-content-around">
        <div className="column meals-column">
          <MealsList
            isLoading={isLoadingMeals}
            meals={meals}
            onDelete={onDeleteMeal}
          />
        </div>
        <div className="column ingredients-column">
          <IngredientsList
            isLoading={isLoadingIngredients}
            ingredients={ingredients}
            onDelete={onDeleteIngredient}
          />
          <Link className="shopping-list-link" to="/meal-tracker/shopping-list">
            <button className="shopping-list-button" type="button">
              Generate Shopping List
            </button>
          </Link>
        </div>
      </div>
    </div>
  );
};
