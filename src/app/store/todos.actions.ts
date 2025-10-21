import { createAction, props } from '@ngrx/store';
import { Todo } from '../models/todo';
import { todosFeatureKey } from './todos.state';

export const loadTodos = createAction(`[${todosFeatureKey}] Load todos`);

export const loadTodosSuccess = createAction(`[${todosFeatureKey}] Load todos success`, props<{ todos: Todo[] }>());

export const loadTodosFailed = createAction(`[${todosFeatureKey}] Load todos failed`);
