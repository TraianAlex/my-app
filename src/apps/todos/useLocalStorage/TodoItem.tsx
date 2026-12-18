import React from 'react';
import { useLocalStorage } from './useLocalStorage';
import { useConfirmDelete } from '../../../common/components/ConfirmDelete';

export const TodoItem = ({ todo, onSetCompleted, onUpdate }) => {
  const { deleteTodo } = useLocalStorage();
  const confirmDelete = useConfirmDelete();

  const handleDelete = async () => {
    const confirmed = await confirmDelete('Delete this todo?');
    if (confirmed) {
      deleteTodo(todo.id);
    }
  };

  return (
    <div
      className={`todo-item${todo.completed ? ' is-complete' : ''}`}
      data-testid="todo-item"
    >
      <button
        type="button"
        className="todo-check"
        aria-label={todo.completed ? 'Mark as open' : 'Mark as done'}
        aria-pressed={Boolean(todo.completed)}
        onClick={() => onSetCompleted(todo.id)}
      >
        {todo.completed ? <i className="fa fa-check" aria-hidden="true"></i> : null}
      </button>
      <span
        className="todo-text"
        onClick={() => onSetCompleted(todo.id)}
        data-testid="todo-text"
      >
        {todo.title}
      </span>
      <span className="todo-actions">
        <button
          type="button"
          className="todo-icon"
          aria-label="Edit todo"
          onClick={() => onUpdate(todo.id)}
        >
          <i className="fa fa-pencil" aria-hidden="true"></i>
        </button>
        <button
          type="button"
          className="todo-icon todo-icon-danger"
          aria-label="Delete todo"
          onClick={handleDelete}
          data-testid="delete-button"
        >
          <i className="fa fa-trash" aria-hidden="true"></i>
        </button>
      </span>
    </div>
  );
};
