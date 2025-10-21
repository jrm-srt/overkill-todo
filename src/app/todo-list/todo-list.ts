import { ChangeDetectionStrategy, Component, inject, OnInit } from '@angular/core';
import { Store } from '@ngrx/store';
import * as todosActions from '../store/todos.actions';
import { MatCard, MatCardContent, MatCardHeader, MatCardTitle } from '@angular/material/card';
import { MatList, MatListItem } from '@angular/material/list';
import { MatCheckbox } from '@angular/material/checkbox';
import { todosFeature } from '../store/todos.feature';
import { AsyncPipe } from '@angular/common';

@Component({
  selector: 'app-todo-list',
  templateUrl: './todo-list.html',
  styleUrls: ['./todo-list.scss'],
  imports: [AsyncPipe, MatCard, MatCardContent, MatCardHeader, MatCardTitle, MatCheckbox, MatList, MatListItem],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class TodoList implements OnInit {
  readonly #store = inject(Store);
  // Note: feel free to use a signal instead of this Observable
  protected readonly todos$ = this.#store.select(todosFeature.selectTodos);

  ngOnInit(): void {
    this.#store.dispatch(todosActions.loadTodos());
  }
}
