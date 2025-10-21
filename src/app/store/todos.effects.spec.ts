import { provideMockActions } from '@ngrx/effects/testing';
import { TestBed } from '@angular/core/testing';
import { TodosEffects } from './todos.effects';
import { of } from 'rxjs';
import { todosFeature } from './todos.feature';
import { TodoApi } from '../services/todo.api';
import { cold, hot } from 'jasmine-marbles';
import { loadTodos, loadTodosFailed, loadTodosSuccess } from './todos.actions';
import { Todo } from '../models/todo';
import { TestHotObservable } from 'jasmine-marbles/src/test-observables';
import { provideMockStore } from '@ngrx/store/testing';

describe('Effects', () => {
  let effects: TodosEffects;
  let actions: TestHotObservable;
  const todoService = jasmine.createSpyObj<TodoApi>('TodoService', ['list']);

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [
        TodosEffects,
        provideMockStore({
          selectors: [{ selector: todosFeature.selectTodos, value: [] }],
        }),
        provideMockActions(() => actions),
        { provide: TodoApi, useValue: todoService },
      ],
    });

    effects = TestBed.inject(TodosEffects);
  });

  describe('loadTodos$', () => {
    it('should dispatch loadTodosSuccess action when todoService.list return a result', () => {
      const mockedTodos: Todo[] = [{ title: 'aTitle', isClosed: true }];
      todoService.list.and.returnValue(of(mockedTodos));

      actions = hot('-a-', {
        a: loadTodos(),
      });

      const expected = cold('-b-', {
        b: loadTodosSuccess({ todos: mockedTodos }),
      });
      expect(effects.loadTodos$).toBeObservable(expected);
    });

    it('should dispatch loadTodosFailed action when todoService.list fails', () => {
      todoService.list.and.returnValue(cold('#'));

      actions = hot('-a-', {
        a: loadTodos(),
      });

      const expected = cold('-b-', {
        b: loadTodosFailed(),
      });
      expect(effects.loadTodos$).toBeObservable(expected);
    });
  });
});
