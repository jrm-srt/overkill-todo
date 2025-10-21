import { inject, Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Todo } from '../models/todo';

@Injectable({
  providedIn: 'root',
})
export class TodoApi {
  private http = inject(HttpClient);

  list(): Observable<Todo[]> {
    return this.http.get<Todo[]>(`/api/todos`);
  }
}
