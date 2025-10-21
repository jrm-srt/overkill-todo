# Overkill Todo - Project instructions
Our fantastic Product Owner has a wonderful, amazing and revolutionary idea... He wants to build a new Todo application. 
He has a pretty accurate vision of what he wants, and so comes with a backlog containing the following user stories:

## User stories

### 1) List my TODOs
#### Description:
As a user I would like to list my current todos
#### Acceptance criterias:
- A loader is displayed while list is being loaded on backend side
- Each todo item displays its title and state-
- Some hard-coded todos are initialized in this context for demo purpose 

----

### 2) Change a TODO state
#### Description:
As a user I would like to be able to change a todo's state by checking a "box"
#### Acceptance criteria:
- Todo item displays a checkbox beside the title
- Clicking on this checkbox toggles todo's state (done / undone)
- When switching from 'done' to 'undone', todo is moved at the bottom of the list, and displayed "crossed out"

----

### 3) Detail a TODO
#### Description:
As a user I would like to display the details of a todo in a separate or dedicated view.
#### Acceptance criteria:
- I can click on a todo item in the list to access its details view
- Details view displays todo's title, description and state
- The todo's details view can be accessed via an unique URL

----

### 4) Add a new TODO
#### Description:
As a user I would like to add a new todo in my list.
#### Acceptance criteria:
- A dedicated button gives access to a todo creation form, with 2 fields: title and description
- Title is required, description is optional
- A loader is displayed while todo is being created on backend side
- Once created, the new todo takes place at the top of the list

---

## Technical environment
You're working in the WebFactory team, which provides the following technical guidelines:
- The application should be based on [Angular Framework](https://angular.dev/)
- Use [signals](https://angular.dev/essentials/signals) if you are familiar with them (otherwise stick to Observables & co)
- The application should ideally rely on [NgRx](https://ngrx.io/guide/store/) to manage its state (using NgRx store and effects).
   - Note: implementing NgRx for such a little application can obviously seem overkill, but the idea behind it is to check that you are at least familiar with state management concepts
   - Note: if you want to use [NgRx signal store](https://ngrx.io/guide/signals/signal-store) (instead of the Redux store), be my guest
- UI should be based on [Angular Material](https://material.angular.io/) components
- The application should have a mocked backend. We are currently using [angular-in-memory-web-api](https://www.npmjs.com/package/angular-in-memory-web-api), but you could also use [data-mocks library](https://github.com/grug/data-mocks) or any other tool you are used to
- Code quality is very important:
   - Code should be formatted accorded to Angular linting standards
   - Unit tests should be implemented, with 100% code coverage
   - Application should be responsive
- **Each user story should be subject of a dedicated commit**. Commit messages should follow the [conventional commits](https://www.conventionalcommits.org/en/v1.0.0/) specification
- Application code should be accessible from a Github repository, and application should be deployed on Github Pages

---- 

## Bonus
Any extra features can be added, if you've got the time and will to 😉  
For example:
- If you have some knowledge about accessibility, do not hesitate to make the application accessible
- If you want to customize the color theme, enjoy
- You can improve global design
- etc
