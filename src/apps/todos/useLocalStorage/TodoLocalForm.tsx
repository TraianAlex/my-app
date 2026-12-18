import React, { useEffect, useState } from 'react';
import { displayError, generateId } from '../../../common/utils/utils';
import { useLocalStorage } from './useLocalStorage';

const TodoLocalForm = ({ isEdit, setIsEdit }) => {
  const { todos, createTodo, updateTodo } = useLocalStorage();
  const [title, setTitle] = useState('');
  const [error, setError] = useState('');

  const onCreateTodo = (e) => {
    e.preventDefault();

    if (title === '' || title.length < 2) {
      displayError('Please enter a todo!', setError);
      return;
    }

    const newTodo = {
      id: generateId(todos),
      title,
      completed: false,
    };

    isEdit ? updateTodo(isEdit, newTodo) : createTodo(newTodo);

    setTitle('');
    setIsEdit('');
  };

  useEffect(() => {
    if (isEdit) {
      const { title } = todos.find((todo) => todo.id === isEdit);
      setTitle(title);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isEdit]);

  return (
    <>
      <form
        className="todo-form"
        onSubmit={onCreateTodo}
        data-testid="todo-form"
      >
        <label className="todo-field">
          <span>{isEdit ? 'Edit task' : 'New task'}</span>
          <input
            type="text"
            name="title"
            data-testid="todo-input"
            onChange={({ target }) => setTitle(target.value)}
            value={title}
            placeholder="Things you wanna do..."
            required
          />
        </label>
        <button type="submit" role="submit" className="todo-save">
          Save
        </button>
      </form>
      {error && (
        <p className="todo-error" data-testid="todo-error">
          {error}
        </p>
      )}
    </>
  );
};

export default TodoLocalForm;
