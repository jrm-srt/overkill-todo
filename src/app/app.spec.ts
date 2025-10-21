import { ComponentFixture, TestBed } from '@angular/core/testing';
import { App } from './app';
import { MatIconModule } from '@angular/material/icon';
import { MatToolbar } from '@angular/material/toolbar';
import { By } from '@angular/platform-browser';
import { provideRouter } from '@angular/router';
import { routes } from './app.routes';
import { MockComponents, MockModule } from 'ng-mocks';

describe('AppComponent', () => {
  let fixture: ComponentFixture<App>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [MockComponents(MatToolbar), MockModule(MatIconModule)],
      providers: [provideRouter(routes)],
    }).compileComponents();
    fixture = TestBed.createComponent(App);
  });

  it('should create the app', () => {
    expect(fixture.componentInstance).toBeTruthy();
  });

  it('should have a router outlet', () => {
    const routerOutlet = fixture.debugElement.query(By.css('router-outlet'));
    expect(routerOutlet).not.toBeNull();
  });

  it('should render title', () => {
    expect(fixture.debugElement.query(By.css('mat-toolbar a')).nativeElement.innerText).toContain('Overkill TODO list');
  });
});
