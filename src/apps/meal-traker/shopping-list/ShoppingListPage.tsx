import React from 'react';
import { BackButton } from '../ui';
import { useShoppingList } from './useShoppingList';
import '../meal-tracker.scss';
import './shopping-list.scss';

const splitShoppingItem = (item) => {
  const separator = item.indexOf(':');
  if (separator === -1) {
    return { name: item, amount: '' };
  }
  return {
    name: item.slice(0, separator).trim(),
    amount: item.slice(separator + 1).trim(),
  };
};

export const ShoppingListPage = () => {
  const { isLoading, items } = useShoppingList();

  return (
    <div className="meal-tracker meal-tracker-page">
      <div className="meal-page-card shopping-list-card">
        <BackButton className="meal-back" />
        <header className="meal-page-header">
          <p className="meal-page-kicker">To buy</p>
          <h1>Shopping List</h1>
          {!isLoading && (
            <p className="meal-page-copy">
              {items.length === 0
                ? 'Everything needed for the planned meals is already on hand.'
                : `${items.length} ${items.length === 1 ? 'item' : 'items'} still needed for the week.`}
            </p>
          )}
        </header>
        {isLoading ? (
          <p className="shopping-list-status">Loading shopping list...</p>
        ) : items.length === 0 ? (
          <p className="shopping-list-status">There are no ingredients to buy!</p>
        ) : (
          <ul className="shopping-list-rows">
            {items.map((item) => {
              const { name, amount } = splitShoppingItem(item);
              return (
                <li key={item} className="shopping-list-row">
                  <span className="shopping-list-name">{name}</span>
                  {amount && <span className="shopping-list-amount">{amount}</span>}
                </li>
              );
            })}
          </ul>
        )}
      </div>
    </div>
  );
};
