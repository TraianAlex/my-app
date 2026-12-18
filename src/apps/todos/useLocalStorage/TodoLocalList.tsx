import React from 'react';
import { useLocalStorage } from './useLocalStorage';
import 'font-awesome/css/font-awesome.css';
import { TodoItem } from './TodoItem';

const TodoLocalList = ({ setIsEdit }) => {
  const { todos, updateTodo } = useLocalStorage();

  const loading = false;
  const onUpdate = (id) => setIsEdit(id);
  const openCount = todos.filter((todo) => !todo.completed).length;

  const onSetCompleted = (id) => {
    const { title, completed } = todos.find((todo) => todo.id === id);
    const completedTodo = {
      id,
      title,
      completed: !completed,
    };
    updateTodo(id, completedTodo);
  };

  return (
    <section className="todo-list">
      <div className="todo-list-header">
        <h2>Your list</h2>
        <p className="todo-count">
          {openCount} open
        </p>
      </div>
      {!loading && todos.length === 0 && (
        <p className="todo-empty">Nothing here yet. Add the first task above.</p>
      )}
      {!loading &&
        todos &&
        todos
          .reverse()
          .map((todo) => (
            <TodoItem
              key={todo.id}
              todo={todo}
              onSetCompleted={onSetCompleted}
              onUpdate={onUpdate}
            />
          ))}
    </section>
  );
};

export default TodoLocalList;
