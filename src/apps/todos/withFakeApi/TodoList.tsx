import React, { useEffect } from 'react';
import { useFakeApi } from './useFakeApi';
import { useConfirmDelete } from '../../../common/components/ConfirmDelete';
import 'font-awesome/css/font-awesome.css';

const TodoList = () => {
  const { getTodos, todos, loading, onUpdateTodo, deleteTodo } = useFakeApi();
  const confirmDelete = useConfirmDelete();
  const openCount = Array.isArray(todos)
    ? todos.filter((todo) => !todo.completed).length
    : 0;

  const handleDelete = async (id) => {
    const confirmed = await confirmDelete('Delete this todo?');
    if (confirmed) {
      deleteTodo(id);
    }
  };

  useEffect(() => {
    getTodos();
  }, []);

  return (
    <section className="todo-list">
      <div className="todo-list-header">
        <h2>Your list</h2>
        {!loading && (
          <p className="todo-count">
            {openCount} open
          </p>
        )}
      </div>
      {loading && <p className="todo-empty">Loading tasks...</p>}
      {!loading && todos && todos.length === 0 && (
        <p className="todo-empty">Nothing here yet. Add the first task above.</p>
      )}
      {!loading &&
        todos &&
        todos.map((todo) => (
          <div
            key={todo.id}
            className={`todo-item${todo.completed ? ' is-complete' : ''}`}
          >
            <span className={`todo-check${todo.completed ? ' is-done' : ''}`}>
              {todo.completed ? (
                <i className="fa fa-check" aria-hidden="true"></i>
              ) : null}
            </span>
            <p className="todo-text">{todo.title}</p>
            <span className="todo-actions">
              <button
                type="button"
                className="todo-icon"
                aria-label="Edit todo"
                onClick={() => onUpdateTodo(todo)}
              >
                <i className="fa fa-pencil" aria-hidden="true"></i>
              </button>
              <button
                type="button"
                className="todo-icon todo-icon-danger"
                aria-label="Delete todo"
                onClick={() => handleDelete(todo.id)}
              >
                <i className="fa fa-trash" aria-hidden="true"></i>
              </button>
            </span>
          </div>
        ))}
    </section>
  );
};

export default TodoList;
