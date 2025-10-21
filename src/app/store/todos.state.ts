import { Todo } from '../models/todo';

export const todosFeatureKey = 'todos';

export interface TodosState {
  todos: ReadonlyArray<Todo>;
}
