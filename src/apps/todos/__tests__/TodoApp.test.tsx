// @ts-nocheck
import React from 'react';
import { render, fireEvent, waitFor } from '@testing-library/react';
import { TodoApp } from '../TodoApp';
import { ConfirmDeleteProvider } from '../../../common/components/ConfirmDelete';

const renderTodoApp = () =>
  render(
    <ConfirmDeleteProvider>
      <TodoApp />
    </ConfirmDeleteProvider>,
  );

describe('<TodoApp />', () => {
  it('Renders without crashing', () => {
    const { getByText } = renderTodoApp();
    expect(getByText('Todo App with Local Storage')).toBeInTheDocument();
  });

  describe('The default UI', () => {
    it('Renders no default todo items', () => {
      const { queryByText } = renderTodoApp();
      expect(queryByText('clean the house')).toBeNull();
    });

    it('Has an input field', () => {
      const { getByTestId } = renderTodoApp();
      expect(getByTestId('todo-input')).toBeInTheDocument();
    });

    it('Has an save button', () => {
      const { getByRole } = renderTodoApp();
      expect(getByRole('submit').textContent).toBe('Save');
    });
  });

  describe('Adding items', () => {
    it('When the Save button is pressed, if the input field is empty, prevent item from being added', () => {
      const { getByRole, getByTestId } = renderTodoApp();

      const form = getByTestId('todo-form');
      const input = getByTestId('todo-input');

      // Prefer fireEvent over userEvent: jest-environment-jsdom-fourteen
      // lacks Document.getSelection required by @testing-library/user-event@14.
      fireEvent.change(input, { target: { value: 'a' } });
      fireEvent.click(getByRole('submit'));

      expect(input).toBeRequired();
      expect(form).toHaveFormValues({ title: 'a' });

      const error = getByTestId('todo-error');
      expect(error).toBeInTheDocument();
      expect(error).toHaveTextContent('Please enter a todo!');
    });

    it('When the save button is pressed, if the input field has text, it creates a new todo item', () => {
      const { getByRole, getByTestId, getByText } = renderTodoApp();

      const event = { target: { value: 'buy milk' } };
      fireEvent.change(getByTestId('todo-input'), event);
      expect(getByTestId('todo-input').value).toBe('buy milk');
      fireEvent.click(getByRole('submit'));

      const event2 = { target: { value: 'Create more tests' } };
      fireEvent.change(getByTestId('todo-input'), event2);
      expect(getByTestId('todo-input').value).toBe('Create more tests');
      fireEvent.click(getByRole('submit'));

      expect(getByText('buy milk')).toBeInTheDocument();
      expect(getByText('Create more tests')).toBeInTheDocument();
    });
  });

  describe('Deleting items', () => {
    it('When the delete button is pressed for the first todo item, it removes the entire item and the first toDoItem should be buy milk', async () => {
      const { queryAllByTestId, getByRole } = renderTodoApp();

      const todoText = queryAllByTestId('todo-text');
      const deleteButtons = queryAllByTestId('delete-button');

      expect(queryAllByTestId('todo-item').length).toBe(2);
      fireEvent.click(deleteButtons[0]);
      fireEvent.click(getByRole('button', { name: 'Yes' }));

      await waitFor(() => {
        expect(queryAllByTestId('todo-item').length).toBe(1);
      });
      expect(todoText[0].textContent).toEqual('buy milk');
    });

    it('means that because the first toDoItem was deleted, the first toDoItem should now be buy milk', async () => {
      const { queryAllByTestId, queryByText, getByRole } = renderTodoApp();

      const deleteButtons = queryAllByTestId('delete-button');
      fireEvent.click(deleteButtons[0]);
      fireEvent.click(getByRole('button', { name: 'Yes' }));

      await waitFor(() => {
        expect(queryByText('buy milk')).toBeNull();
      });
    });

    it('keeps the todo when deletion is declined', () => {
      const { getByRole, getByTestId, queryAllByTestId } = renderTodoApp();

      fireEvent.change(getByTestId('todo-input'), {
        target: { value: 'keep this todo' },
      });
      fireEvent.click(getByRole('submit'));

      const deleteButtons = queryAllByTestId('delete-button');
      const countBefore = queryAllByTestId('todo-item').length;
      fireEvent.click(deleteButtons[deleteButtons.length - 1]);
      fireEvent.click(getByRole('button', { name: 'No' }));

      expect(queryAllByTestId('todo-item').length).toBe(countBefore);
    });
  });
});
