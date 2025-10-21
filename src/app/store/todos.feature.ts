import { Todo } from '../models/todo';
import { createFeature, createReducer, on } from '@ngrx/store';
import { loadTodosSuccess } from './todos.actions';
import { todosFeatureKey } from './todos.state';

export interface State {
  todos: ReadonlyArray<Todo>;
}

export const initialState: State = {
  todos: [],
};

const todosReducer = createReducer(
  initialState,
  on(loadTodosSuccess, (state, { todos }) => ({
    ...state,
    todos,
  }))
);

export const todosFeature = createFeature({
  name: todosFeatureKey,
  reducer: todosReducer,
});
