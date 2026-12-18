import React, { useState } from 'react';
import './todo-style.scss';
import TodoLocalList from './useLocalStorage/TodoLocalList';
import TodoLocalForm from './useLocalStorage/TodoLocalForm';
import TodoLocalState from './useLocalStorage/TodoLocalState';
import TodoForm from './withFakeApi/TodoForm';
import TodoState from './withFakeApi/TodoState';
import TodoList from './withFakeApi/TodoList';

export const TodoApp = () => {
  const [isEdit, setIsEdit] = useState(null);
  const [toggle, setToggle] = useState(true);

  return (
    <div className="todo-app">
      <div className="todo-shell">
        <header className="todo-header">
          <div>
            <p className="todo-kicker">Tasks</p>
            <h1>
              Todo App with {toggle ? 'Local Storage' : 'Context and fakeAPI'}
            </h1>
            <p className="todo-copy">
              Add a task, mark it done, and keep the list in one place.
            </p>
          </div>
          <div className="todo-mode" role="group" aria-label="Todo data source">
            <button
              type="button"
              className={toggle ? 'is-active' : ''}
              onClick={() => setToggle(true)}
            >
              Local storage
            </button>
            <button
              type="button"
              className={!toggle ? 'is-active' : ''}
              onClick={() => setToggle(false)}
            >
              Fake API
            </button>
          </div>
        </header>
        {toggle ? (
          <TodoLocalState>
            <TodoLocalForm isEdit={isEdit} setIsEdit={setIsEdit} />
            <TodoLocalList setIsEdit={setIsEdit} />
          </TodoLocalState>
        ) : (
          <TodoState>
            <TodoForm />
            <TodoList />
          </TodoState>
        )}
      </div>
    </div>
  );
};
