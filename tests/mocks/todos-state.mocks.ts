import { State } from '../../src/app/store/todos.feature';

export abstract class MockTodosState {
  static readonly base: State = {
    todos: [],
  };
}
