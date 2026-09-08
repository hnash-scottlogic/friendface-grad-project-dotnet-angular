# Angular

The first task will be to implement your FriendFace UI from the [first project](https://github.com/ScottLogic/friendface-html-grad-project) in Angular.

Things to note:

- Use at least one pull request (PR) per top-level numbered section below. Mentors will use these to provide feedback for each step
- If you see anything online referring to "AngularJS", that's the original v1 framework created by Google. Angular 2+ was a complete rewrite with a different architecture, so any AngularJS information is irrelevant for this project.

## Setting up for Angular development

1. Install Node.js - a JavaScript runtime environment which allows us to run JS outside of a browser and gives much nicer debug information.
   Angular v22 is compatible with Node.js versions 22, 24 and 26, so we'll install Node.js v24. This is available on the Scott Logic [Company Portal](https://scottlogic.atlassian.net/wiki/spaces/ITSupport/pages/3612475407/Install+Software+from+Company+Portal). In the Apps section, install "Node.js 24 LTS".

2. Install VS Code.
   If it is not already installed, you can install Visual Studio Code from the Company Portal.
   You should then install the [Angular Language Service](https://marketplace.visualstudio.com/items?itemName=Angular.ng-template) in VS Code from the Extensions section (the logo of square blocks in the VS Code Activity Bar). [ESLint](https://marketplace.visualstudio.com/items?itemName=dbaeumer.vscode-eslint), [Prettier](https://marketplace.visualstudio.com/items?itemName=esbenp.prettier-vscode) and [GitLens](https://marketplace.visualstudio.com/items?itemName=eamodio.gitlens) are recommended as well.

3. Install Angular v22 + CLI - Open Command Prompt (in any location) and run `npm install -g @angular/cli@22`. Note the `@22` appended onto the command. This tells npm to get the latest available `22.x` version of the `@angular/cli` package. ([npm](https://en.wikipedia.org/wiki/Npm) is a package manager for node)

4. Add npm location to path

   The `@angular/cli` package should have been installed in the folder `C:\Users\%USERPROFILE%\AppData\Roaming\npm\node_modules`. Add this folder to the Windows environment variable called PATH. When you type commands into a command prompt, Windows searches all the locations in your PATH for a file matching the first word in your command.

   Press the Windows key on your keyboard and type in and run "Edit environment variables for your account". In the top pane, select the PATH row and click Edit. Add an entry in the table with value `%USERPROFILE%\AppData\Roaming\npm`. Click OK in both windows to save & close.

   Restart VS Code if the commands are still not recognised after installing and setting the environment variables.

You now have access to Node.js and the Angular CLI.
A CLI (Command Line Interface) provides short aliases for useful commands. The Angular CLI allows you to set up, manage, and eventually build and run an Angular project. The Angular CLI is a file called `ng.cmd`. Therefore, you call the Angular CLI by typing commands starting with `ng`. The rest of the command is passed as arguments to the script contained within `ng.cmd`.

## 0. What is Angular?

Before starting, review "[What is Angular?](https://angular.dev/overview)" followed by the [Angular essentials guide](https://angular.dev/essentials). These introduce the structure of an Angular application and core concepts relevant to this training.

## 1. Create a new Angular App

Fork this repository and clone the fork into a local folder. For example, in `C:/dev/projects/friendface-grad-project`

Open a command prompt from within VS Code (go to Terminal > New Terminal to bring one up). It is best to choose a "Command Prompt" terminal from the drop-down beside the + in the Terminal window, as opposed to a PowerShell terminal, since PowerShell scripts are disabled by default on Scott Logic laptops.

In the command prompt, run the following in the root folder of your clone to create a new application:

`ng new --skip-git true`

The `skip-git` flag is being used since the project is already in a Git repository

You will be presented with a series of options. Name the project `friendface-grad-project-ui` and then continue with the default options by pressing Enter

- `Stylesheet format: CSS`
- `Server-Side Rendering: No`
- `Ai Tools: None`
This will create a `friendface-grad-project-ui` folder containing a skeleton Angular app.

Set the current directory to `friendface-grad-project-ui` and run the app using `npm run start`. The site will be available locally at <http://localhost:4200/> once up and running.

Now is a good time to commit what `ng new` has generated so that you and your mentor can easily see what was provided and what has changed since.

You should at least make one separate commit per numbered section going forwards.

## 2. Replace test runner vitest with Jest

As of angular 21 [karma has been removed and officially replaced by vitest](https://blog.angular.dev/announcing-angular-v21-57946c34f14b#:~:text=action-,Vitest%20as%20the%20new%20default) however jest is a much more commonly used testing framework and therefore thoroughly tested, this section will show you how to stop using vitest, install ([Jest](https://jestjs.io/)) and then update the configuration files.

- Stop the server by pressing `Ctrl+C` in the console. It's good practice to do this when changing dependencies or configuration files

- Install Jest and Zone

  `npm install --save-dev jest @types/jest jest-preset-angular jest-environment-jsdom zone.js`

- Create a `jest.config.js` file in the project root (`/friendface-grad-project-ui/`):

  ```javascript
  module.exports = {
    preset: "jest-preset-angular",
    setupFilesAfterEnv: ["<rootDir>/setup-jest.ts"],
    testPathIgnorePatterns: ["<rootDir>/node_modules/", "<rootDir>/dist/"],
    transform: { "^.+\\.ts$": "ts-jest" },
    transformIgnorePatterns: ["/node_modules/(?!flat)/"],
  };
  ```

- Create a `setup-jest.ts` file in the project root (next to `jest.config.js`)

  ```typescript
  import { setupZoneTestEnv } from "jest-preset-angular/setup-env/zone";
  setupZoneTestEnv();
  ```

- Replace the `"test": { ... }` section of `angular.json` with:

  ```json
  "test": {
     "builder": "@angular-devkit/build-angular:jest",
     "options": {
        "tsConfig": "tsconfig.spec.json"
     }
  }
  ```

- In `tsconfig.json`, add `"esModuleInterop": true` to the `compilerOptions`
- In `tsconfig.spec.json`, replace `["types": "vitest/globals]"` with `["types": "jest"]`
- In `package.json`, replace `"test": "ng test"` with `"test": "jest"`
- Use `npm run test` to ensure that unit tests are successfully running with Jest
- You might find that the test `"should render title"` fails, this can be resolved by adding `fixture.detectChanges();` directly above `await fixture.whenStable();`

## 3. Create a Header component

The Essentials guide introduced components briefly. It's recommended to take [a deeper dive into components](https://angular.dev/guide/components) before continuing.

Note the [Angular v20 style guide](https://angular.dev/style-guide) removes the default filename suffixes (`.component.ts`, `.service.ts` etc.) when generating files using the CLI.
For example, you'll now get `user.ts` rather than `user.component.ts` and the class is named `User` instead of `UserComponent`.

- If you haven't already, start up the app again with `npm run start`
- Generate a header component in an `/app/components` directory using the [`ng generate component components/header`](https://angular.dev/cli/generate/component) command
- Add the header component to the [`app.ts` component imports](https://angular.dev/guide/components#imports-in-the-component-decorator)
- Replace everything in the `app.html` template with `<app-header/>`. Note the [component selector](https://angular.dev/guide/components/selectors) is `app-header`, not just `header`
- The home page should now show the default `"header works!"` text on the page from the generated component
- In the header component, add a `<header> </header>` element. Inside it, add an `h1` with the text `FriendFace`
- Add styling to the header component's CSS file. Styling should be considered and applied at each step where relevant
- In `app.spec.ts`, remove the `'should render title'` test. Only functional tests will be written in this training, not DOM-based assertions

## 4. Create a Posts component

- Generate a posts component in the `/app/components` directory
- Add the posts component to the app component below the header so that the posts will be visible once they are added
- Generate a `PostModel` [`interface`](https://www.typescriptlang.org/docs/handbook/2/objects.html) in an `/app/types` directory.
  This will represent the post type (author, date, content)
- Add a list of placeholder posts to the posts component using the interface (`posts: PostModel[] = [{...}]`)
- Using Angular's new [control flow syntax](https://angular.dev/guide/templates/control-flow) (`@for`), loop through the placeholder posts and display the author, date and content for each. Older tutorials may use the now-deprecated [`*ngFor`](https://angular.dev/api/common/NgFor).
- Using the [`@empty`](https://angular.dev/guide/templates/control-flow#providing-a-fallback-for-for-blocks-with-the-empty-block) block, display a message if there are no posts. Older tutorials may instead show this using [`*ngIf`](https://angular.dev/api/common/NgIf)

## 5. Create a Post component

- Generate a post component in the `/app/components` directory
- Add an [`input`](https://angular.dev/guide/components/inputs) to the Post component so that it can take in a post object
- Display the [dynamic data](https://angular.dev/essentials/templates) from the input in the template
- Use the newly generated post component in the posts component

## 6 Set up routing and create Author components

- Generate an authors component in the `app/components` directory
- Generate an author component in the `app/components` directory
- Define the [application routes](https://angular.dev/guide/routing/define-routes) in `/src/app/app.routes.ts`
  - Make `/` (the base path) navigate to the posts component
  - Make `/authors` navigate to the authors component
  - Make `/authors/:authorName` navigate to the author component
- In `app.html`, replace `<app-posts/>` with `<router-outlet/>`. This tells Angular where to render the routed components
- In the header component, add a `<nav>` element with `<a>` tags that use [`routerLink`](https://angular.dev/guide/routing/navigate-to-routes) to navigate to the Posts and Authors pages
- Using [`routerLinkActive`](https://angular.dev/api/router/RouterLinkActive), apply styling to highlight the active link in the navbar
- In the author component, display their name by getting it from the [route parameters](https://angular.dev/guide/routing/read-route-state#route-parameters)
- At this stage, routing between Posts, Authors and individual Author pages should be functional through both direct URLs and the navigation bar

## 7. Create a Post Service

A typical approach to share state and functionality in an Angular application is to create an [injectable service](https://angular.dev/guide/di/creating-injectable-service).

- Generate a post service in an `/app/services` directory using the [`ng generate service services/post.service`](https://angular.dev/cli/generate/service) command. Note it is `providedIn: 'root'` which typically suggests a single instance is provided throughout the application
- Move the placeholder posts from the component into the service
- In the posts component, inject the service and use a [TypeScript getter](https://www.typescriptlang.org/docs/handbook/2/classes.html#getters--setters) to expose the posts from the service

## 8. Add CRUD functionality and unit tests to the Post Service

- Add an `id: string` field to the post interface. You can choose how the ID is generated for now but in the future it will be generated by the backend. The ID will be used to update, delete and get a specific post
- Make the list of posts private and add a get method (return all posts)
- Add a create method
- Add a delete method
- Add an update method
- Add a getById method (return one post)
- Add a getByAuthor method (return all posts from a specific author)
- Add unit tests to verify the service logic. See [`Unit Testing with TypeScript and Jest`](https://github.com/ScottLogic/grads-unit-testing-jest?tab=readme-ov-file#unit-testing-with-typescript-and-jest) workshop if you need a refresher

## 9. Add content to the authors and author components

- In the authors component, inject the post service
- Get the posts and extract the unique author names
- Display authors in a list, making the author names clickable so you can go to their author page
- In the author component, get the posts for that author and display their posts

## 10. Create a New Post component

- Generate a post-new component in the `app/components` directory
- Add the post-new component to the app component
- Add a [reactive form](https://angular.dev/guide/forms/reactive-forms) where you can set an author, date and content
- Add a submit button with an [event listener](https://angular.dev/guide/templates/event-listeners) that logs the form data to verify it is working
- Add [form validation](https://angular.dev/guide/forms/form-validation#validating-input-in-reactive-forms) to prevent submitting invalid data
- Inject the post service and call the service `create` method on submit with the form data
- Since you can add posts now, add a delete button to the post component and wire it up to the service as well

## 11. Move the posts to a fake backend

Angular uses [Observables](https://rxjs.dev/guide/observable) for async data, and [RxJS operators](https://rxjs.dev/guide/operators) provide powerful tools to work with them - managing streams, handling HTTP requests and reacting to changes over time. Make sure you understand the basics before continuing.

- Install [json-server](https://www.npmjs.com/package/json-server) using `npm install json-server`
- Create a db.json file in the project root and add the placeholder posts to it
- Run the fake backend with the command `npx json-server db.json`
- Configure [Angular HttpClient](https://angular.dev/guide/http/setup) to let us fetch data over the network
- Update the post service [using HttpClient to make HTTP requests to the fake backend](https://angular.dev/guide/http/making-requests). Note that data is returned as an Observable
- Ensure the posts and authors are updated automatically when a change is made without needing a manual page reload. Using [signals](https://angular.dev/guide/signals) and RxJS operators will help achieve this
- Update the post service tests to reflect that data is now coming from the backend

## 12. Add an artificial network delay and show loading indicators

A fake backend may be instant but the real world isn't. Without loading indicators or optimistic updates, it may not be clear to the user what is happening and the website may appear to be slow or unresponsive.

- [Add an artificial delay to HTTP requests with RxJS](https://www.learnrxjs.io/learn-rxjs/operators/utility/delay) to simulate network latency
- Add a loading indicator to indicate that a post is loading
- Add a loading indicator to indicate that a post is being submitted
- Add a loading indicator to indicate that a post is being deleted

## Post-tutorial FriendFace tasks

You now have most of the knowledge you need to complete this part of the project. Have a browse through the Angular documentation to see what sort of functionality is available. You will have to manage branching strategies, when to make a pull request etc. yourselves.

Here are the Acceptance Criteria - items that must be implemented before you can put down Angular and move onto API work:

Add everything that you had in the [friendface-html-grad-project](https://github.com/ScottLogic/friendface-html-grad-project). Some of this can be copied across but must be written in Angular.

- Add a sort button (you don't need to add functionality as this will be handled by the backend).
- Add a filter button (you don't need to add functionality as this will be handled by the backend).
- Add a like button.

## Extension tasks

We've also added a list of items that would be good for you to learn but are not essential for a minimal app to work:

- Move the `HttpClient` requests to a backend service and use that in your post service instead
- Move the new post component to a dialog that opens when a button is clicked. The button could go in the header
- Add an edit post button which will allow editing the post fields. Aim to make the new post component generic and use that for both scenarios (adding / editing)
- Use [OnPush change detection](https://angular.dev/best-practices/skipping-subtrees)
- Add a dialog to confirm whether a user actually wants to delete a post
- Add SVG icons to the app. For example, a trash icon for deleting and a pencil icon for editing
- Add a toggle to switch between light and dark mode. Any colour used in the component styles should all come from a theme file, based on the selected theme
- Add a [wildcard route](https://angular.dev/guide/routing/common-router-tasks#displaying-a-404-page) so that the app will gracefully redirect from non-existent URLs
