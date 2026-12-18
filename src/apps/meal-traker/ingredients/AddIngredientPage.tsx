import React from 'react';
import { useNavigate } from 'react-router-dom';
import { toast } from 'react-toastify';
import { useSetState } from 'common/hooks/useSetState';
import { BackButton, Dropdown } from '../ui';
import '../meal-tracker.scss';
import './add-ingredient.scss';

import { secret } from '../../../env';

const unitOptions = ['pounds', 'cups', 'tablespoons', 'teaspoons', 'count'];

export const AddIngredientPage = () => {
  const [{ name, amount, units }, setState] = useSetState({
    name: '',
    amount: 0,
    units: unitOptions[0],
  });
  const navigate = useNavigate();

  const addToIngredients = async () => {
    if (!name || !amount || !units) {
      toast('Please complete all fields!');
      return;
    }
    const newIngredient = { name, amount, units };
    await fetch(`${secret('REACT_APP_API')}/meal-tracker/ingredients`, {
      method: 'post',
      body: JSON.stringify(newIngredient),
      headers: {
        'Content-Type': 'application/json',
      },
    });
    toast('Successfully added ingredient!');
    navigate('/meal-tracker');
  };

  return (
    <div className="meal-tracker meal-tracker-page">
      <div className="meal-page-card add-ingredient-card">
        <BackButton className="meal-back" />
        <header className="meal-page-header">
          <p className="meal-page-kicker">On hand</p>
          <h1>Add Ingredient</h1>
          <p className="meal-page-copy">
            Add what you already have so the shopping list stays accurate.
          </p>
        </header>
        <label className="meal-field">
          <span>Name</span>
          <input
            type="text"
            placeholder="Enter ingredient name here"
            value={name}
            onChange={(e) => setState({ name: e.target.value })}
          />
        </label>
        <label className="meal-field">
          <span>Amount</span>
          <input
            type="number"
            value={amount}
            onChange={(e) => setState({ amount: Number(e.target.value) })}
          />
        </label>
        <label className="meal-field">
          <span>Units</span>
          <Dropdown
            onChange={(e) => setState({ units: e.target.value })}
            options={unitOptions}
            value={units}
          />
        </label>
        <button className="meal-page-submit" type="button" onClick={addToIngredients}>
          Add
        </button>
      </div>
    </div>
  );
};
