import { inject, Injectable } from '@angular/core';
import { Actions, createEffect, ofType } from '@ngrx/effects';
import { loadTodos, loadTodosFailed, loadTodosSuccess } from './todos.actions';
import { catchError, map, switchMap } from 'rxjs/operators';
import { TodoApi } from '../services/todo.api';

@Injectable()
export class TodosEffects {
  readonly #actions$ = inject(Actions);
  readonly #todoService = inject(TodoApi);

  loadTodos$ = createEffect(() => {
    return this.#actions$.pipe(
      ofType(loadTodos),
      switchMap(() =>
        this.#todoService.list().pipe(
          map((todos) => loadTodosSuccess({ todos })),
          catchError(() => [loadTodosFailed()])
        )
      )
    );
  });
}
