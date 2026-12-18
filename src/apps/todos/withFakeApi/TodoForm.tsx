import React, { useEffect, useState } from 'react';
import { displayError } from '../../../common/utils/utils';
import { useFakeApi } from './useFakeApi';

const TodoForm = () => {
  const [error, setError] = useState('');
  const { todo, title, setTodoTitle, createTodo, updateTodo } = useFakeApi();

  const onCreateTodo = (e) => {
    e.preventDefault();

    if (title === '' || title.length < 2) {
      displayError('Please enter a todo!', setError);
      return;
    }

    const newTodo = todo
      ? { id: todo.id, title, completed: false }
      : { title, completed: false };

    todo ? updateTodo(newTodo) : createTodo(newTodo);
  };

  useEffect(() => {
    if (todo) {
      setTodoTitle(todo.title);
    }
  }, [todo]);

  return (
    <>
      <form className="todo-form" onSubmit={onCreateTodo}>
        <label className="todo-field">
          <span>{todo ? 'Edit task' : 'New task'}</span>
          <input
            type="text"
            name="title"
            onChange={({ target }) => setTodoTitle(target.value)}
            value={title}
            placeholder="Things you wanna do..."
            required
          />
        </label>
        <button type="submit" className="todo-save">
          Save
        </button>
      </form>
      {error && <p className="todo-error">{error}</p>}
    </>
  );
};

export default TodoForm;
