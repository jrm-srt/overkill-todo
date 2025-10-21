import { todosFeature } from './todos.feature';
import { loadTodosSuccess } from './todos.actions';
import { MockTodosState } from '../../../tests/mocks/todos-state.mocks';
import { Todo } from '../models/todo';

describe('Reducer', () => {
  describe('unknown action', () => {
    it('should return the default state', () => {
      const action = {
        type: 'Unknown',
      };
      const state = todosFeature.reducer(MockTodosState.base, action);

      expect(state).toBe(MockTodosState.base);
    });
  });

  describe('loadTodosSuccess action', () => {
    it('should retrieve all todos and update the state', () => {
      const todos: Todo[] = [
        { title: 'Wake up', isClosed: false },
        { title: 'Eat', isClosed: false },
        { title: 'Code', isClosed: false },
        { title: 'Sleep', isClosed: false },
      ];

      const state = todosFeature.reducer(MockTodosState.base, loadTodosSuccess({ todos }));

      expect(state).toEqual({
        ...MockTodosState.base,
        todos,
      });
    });
  });
});
