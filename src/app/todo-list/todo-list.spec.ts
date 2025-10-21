import { ComponentFixture, TestBed } from '@angular/core/testing';

import { TodoList } from './todo-list';
import { MockStore, provideMockStore } from '@ngrx/store/testing';
import { State, todosFeature } from '../store/todos.feature';
import { MatCheckbox } from '@angular/material/checkbox';
import { MatList, MatListItem } from '@angular/material/list';
import { MatCard, MatCardContent, MatCardTitle } from '@angular/material/card';
import { FormsModule } from '@angular/forms';
import { MockComponents, MockDirectives, MockedComponent } from 'ng-mocks';
import { By } from '@angular/platform-browser';

describe('TodoListComponent', () => {
  let component: TodoList;
  let fixture: ComponentFixture<TodoList>;
  let store: MockStore<State>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [TodoList],
      imports: [MockComponents(MatCheckbox, MatListItem, MatList, MatCard), MockDirectives(MatCardContent, MatCardTitle), FormsModule],
      providers: [
        provideMockStore({
          selectors: [
            {
              selector: todosFeature.selectTodos,
              value: [
                { title: 'todo 1', isClosed: false },
                { title: 'todo 2', isClosed: true },
              ],
            },
          ],
        }),
      ],
    }).compileComponents();
  });

  beforeEach(() => {
    store = TestBed.inject(MockStore);
    fixture = TestBed.createComponent(TodoList);

    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should display a title', () => {
    expect(fixture.debugElement.query(By.css('mat-card-title')).nativeElement.innerText).toEqual('TODOs');
  });

  it('should display todos', () => {
    const todoElements = fixture.debugElement.queryAll(By.css('mat-list mat-list-item'));
    expect(todoElements.length).toEqual(2);
    expect(todoElements[0].query(By.css('mat-checkbox')).nativeElement.innerText).toContain('todo 1');
    expect(todoElements[1].query(By.css('mat-checkbox')).nativeElement.innerText).toContain('todo 2');

    const todoCheckboxes: MockedComponent<MatCheckbox>[] = todoElements
      .map((item) => item.query(By.css('mat-checkbox')))
      .map((item) => item.componentInstance);
    expect(todoCheckboxes[0].checked).toBeFalse();
    expect(todoCheckboxes[1].checked).toBeTrue();
  });
});
