// @ts-nocheck
import React from 'react';
import { render } from '@testing-library/react';
import TodoLocalState from './useLocalStorage/TodoLocalState';
import { ConfirmDeleteProvider } from '../../common/components/ConfirmDelete';

const TodoLocalStateProvider = ({ children }) => {
  return (
    <ConfirmDeleteProvider>
      <TodoLocalState>{children}</TodoLocalState>
    </ConfirmDeleteProvider>
  );
};

const contextRender = (ui) =>
  render(ui, { wrapper: TodoLocalStateProvider });

export * from '@testing-library/react';

export { contextRender as render };
