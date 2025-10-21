import { TestBed } from '@angular/core/testing';

import { TodoApi } from './todo.api';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { first } from 'rxjs/operators';
import { Todo } from '../models/todo';
import { provideHttpClient } from '@angular/common/http';

describe('TodoApi', () => {
  let service: TodoApi;
  let httpMock: HttpTestingController;

  beforeEach(() => {
    TestBed.configureTestingModule({ providers: [provideHttpClient(), provideHttpClientTesting()] });
    service = TestBed.inject(TodoApi);
    httpMock = TestBed.inject(HttpTestingController);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });

  it('should list todos', (done: DoneFn) => {
    const mockedTodoList: Todo[] = [{ title: 'todoTitle', isClosed: true }];

    service
      .list()
      .pipe(first())
      .subscribe((res: Todo[]) => {
        expect(res).toEqual(mockedTodoList);
        done();
      }, done.fail);

    const req = httpMock.expectOne((r) => r.url === `/api/todos`);
    expect(req.request.method).toEqual('GET');

    req.flush(mockedTodoList);
  });
});
