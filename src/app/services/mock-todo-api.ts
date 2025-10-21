import { Injectable } from '@angular/core';
import { InMemoryDbService } from 'angular-in-memory-web-api';
import { Todo } from '../models/todo';

@Injectable({
  providedIn: 'root',
})
export class MockTodoApi implements InMemoryDbService {
  createDb(): {} {
    const todos: Todo[] = [
      { title: 'Wake up', isClosed: true },
      { title: 'Eat', isClosed: false },
      { title: 'Code', isClosed: false },
      { title: 'Sleep', isClosed: false },
    ];
    return { todos };
  }
}
