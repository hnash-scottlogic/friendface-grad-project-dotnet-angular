# Angular

The first task will be to implement your FriendFace UI from the [first project](https://github.com/ScottLogic/friendface-html-grad-project) in Angular.

> Things to note:
> - We'd recommend doing 1 pull request per top-level numbered section below.
> - If you see anything online relating to "AngularJS", that refers to the v1 release of Angular, before the project became maintained by Google. Angular v2 was a total redesign, and any information regarding AngularJS should be treated as irrelevant.

We are going to be following the official tutorial for Angular v18, but re-creating FriendFace instead of the housing portal app suggested by the tutorial.

Note that v18 is not the latest version, but later versions have brought in some fairly major changes which are yet to be widely adopted. We've designed this tutorial to be modern but reflective of the sort of code you're likely to see on our client projects (e.g. we're sticking with structural directives in templates like `*ngFor` instead of new(ish) control flows like `@for`).

# Setting up for Angular development

Open up the official Angular tutorial, found [here](https://v18.angular.dev/tutorials/first-app).

Scroll to the "Local development environment" section. Let's tick off these requirements:
1. Node.js - a JavaScript runtime environment which allows us to run JS outside of a browser and gives much nicer debug information.
Angular v18 is compatible with Node.js versions 18, 20 and 22, so we'll install Node.js v22. This is available on the Scott Logic [Company Portal](https://scottlogic.atlassian.net/wiki/spaces/ITSupport/pages/3612475407/Install+Software+from+Company+Portal). In the Apps section, install "Node.js 22 LTS".
2. Angular v18 + CLI - Open Command Prompt (in any location) and run `npm install -g @angular/cli@18`. Note the `@18` appended onto the command suggested on the tutorial. This tells npm to get the latest available `18.x` version of the `@angular/cli` package. ([npm](https://en.wikipedia.org/wiki/Npm) is a package manager for node)
3. IDE - VS Code.
   If it is not already installed, you can install Visual Studio Code from the Company Portal.
   You should then install the Angular Language Service in VS Code from the Extensions section (the logo of square blocks in the VS Code Activity Bar).

4. Add npm location to path

   The `@angular/cli` package should have been installed in the folder `C:\Users\%USERPROFILE%\AppData\Roaming\npm`. We need to add this folder to the Windows environment variable called PATH. When you type commands into a command prompt, Windows searches all the locations in your PATH for a file matching the first word in your command.

   Press the Windows key on your keyboard and type in and run "Edit environment variables for your account". In the top pane, select the PATH row and click Edit. Add an entry in the table with value `%USERPROFILE%\AppData\Roaming\npm`. Click OK in both windows to save & close.

You now have access to Node.js and the Angular CLI.
A CLI (Command Line Interface) provides short aliases for useful commands. The Angular CLI allows you to set up, manage, and eventually build and run an Angular project. The Angular CLI is a file called `ng.cmd`. Therefore, you call the Angular CLI by typing commands starting with `ng`. The rest of the command is passed as arguments to the script contained within `ng.cmd`.

Clicking the right-arrow `>` from the [tutorial home/setup page](https://v18.angular.dev/tutorials/first-app) takes you to [page 1 of the tutorial proper](https://v18.angular.dev/tutorials/first-app/01-hello-world). Note that the left-arrow is disabled on the latter page - confusingly it doesn't allow you to go directly back to the home page. No big deal, just scroll back up to our original link if you need to get back there.

# 1. Hello world

## 1.1 (Don't) download the default app

The first page of the tutorial instructs you to download a zip file of a default app. This doesn't match its own instructions and isn't what we want, so we're going to skip it and make our own.

We can set up a new app in the way the Angular CLI wants you to. Open a command prompt and run:

`cd C:\Dev`

(where this is whichever folder you have been using for other FriendFace tasks), followed by:

`ng new --routing false`

We are using the `--routing false` flag for now, although you will add routing to your project later on.

You will be presented with a series of options. The default options are fine (no to sending usage data, stylesheets as CSS, no to SSR) so you can just press Enter to accept the defaults. The only exception is when you are asked for a project name. Enter `friendface-grad-project`.

This will create a `C:\Dev\friendface-grad-project` folder containing a skeleton Angular app.

Whenever you see the tutorial refer to the `first-app` folder, think of it as meaning this `friendface-grad-project` folder.

// TODO: will this happen? Do they need a "put it in git" step?
In Visual Studio Code, open this folder (File > Open Folder). You may get a prompt asking if you want to open the associated Git repository - accept this.

Now is a good time to commit what ng new has generated so that you and your mentor can easily see what was provided and what has changed since.

Note that terminal commands from this point on are most easily run from within VS Code (go to Terminal > New Terminal to bring one up). It is best to choose a "Command Prompt" terminal from the drop-down beside the + in the Terminal window, as opposed to a PowerShell terminal, since PowerShell scripts are disabled by default on Scott Logic laptops.

## 1.2 Try out the default app

Follow the tutorial running `npm install` and `ng serve`.

## 1.3 Review the files in the project

Follow the tutorial. The only differences you might see are:

- `favicon.ico` is in a different place (the `public` folder)
- there is no `assets` folder

## 1.4 Create `Hello World`

Follow the tutorial. Use the title "FriendFace" instead of "Homes", including inside `app.component.ts`.

At step 4, you are instructed to look for a `template` variable inside the `@Component` decorator of `app.component.ts`. You will instead find a `templateUrl` variable pointing to `app.component.html`. This is a more standard and robust way of specifying the HTML template of an Angular component. Change the contents of the `app.component.html` file to `<h1>Hello world!</h1>` as instructed (delete all of the provided sample content).

# 2. Create home component

Read the explanation of Angular components.

## 2.1 Create the HomeComponent

Follow the tutorial adding a HomeComponent.

Just like the tutorial says, this doesn't actually change the way the app renders right now. We're just setting up the structure of our app.

## 2.2 Add the new component to your app's layout

At step 4, put the suggested template into `app.component.html` rather than inline in a `template` variable.

This template references a logo file which you won't have. Instead, try adding a styled FriendFace app header into the `<header>` tag of `app.component.html` using HTML and CSS. For example, a coloured bar across the top of the screen saying "FriendFace" in a custom font. Check that it displays properly.

## 2.3 Add features to `HomeComponent`

Here's where we're going to diverge from the tutorial for a bit, since the tutorial wants you to build a housing app. We'll do FriendFace stuff instead!

Our HomeComponent is going to contain two more components: one for submitting posts, which will have a form, and one for displaying posts which have been submitted.

Add another component by running:

`ng generate component submit-post`

Use the template given for the HomeComponent in your new SubmitPostComponent. (Leave the styles alone for now.) This template adds an input box, which is going to become the box where a user types the text they want to post.

We'll add this component to our site in the next section.

# 3. Create the application’s [PostList] component

## 3.1 Create the [`DisplayPostComponent`]

Follow the tutorial. It gets you to run another `ng generate component` command. Call the new one `display-post`.

## 3.2 Add the new component to your app's layout

Follow the tutorial, repeating the steps for both `SubmitPostComponent` and `DisplayPostComponent` rather than `HousingLocationComponent`.

Notice the extra import of `CommonModule` from `@angular/common`.

At this point you can serve your app and view the two components you have created. You should see the text "display-post works!" beneath a not-very-pretty looking input box and button.

Change the button text from "Search" to "Post" and tweak the input placeholder text to something more appropriate.

Note that we won't actually make the input and button do anything until a little later.

Change the text on the DisplayPostComponent to some different placeholder text contained in a `<pre>` tag. You could use the well-known "lorem ipsum" placeholder text which is widely available online.

## 3.3 Add the styles for the component

Time to use your CSS skills to make that form look a bit prettier.

Play around with the following CSS rules to change the appearance of the input box and button: `padding`, `border`, `border-radius` and `color`.

# 4. Creating an interface

Read the explanation of interfaces.

## 4.1 Create a new Angular interface

Create an interface called `post` (instead of `housingLocation`). 

## 4.2 Add properties to the new interface

Give this interface the same fields as the example post in the HTML-only version of the project: `author`, `date` and `content` (all strings).

## 4.3 Create a test [post] for your app

Add a single example `post` to your HomeComponent (instead of a `housingLocation`).

# 5. Add an input parameter to the component

This is where we start getting the Angular components talking to each other - a key feature of any Angular app.

Follow the tutorial, inputting the example `post` from the HomeComponent into the DisplayPostComponent.

# 6. Add a property binding to a component’s template

Follow the tutorial, completing the implementation of the `@Input()` field on DisplayPostComponent.

# 7. Add an interpolation to a component’s template

Another key feature of an Angular app is how a component can manipulate what's on screen.

Read the tutorial. Your goal here is to display the example post on screen.

Once you have the author, date and content displaying, take some time to add styling.

# 8. Use *ngFor to list objects in component

This section introduces your first structural directive, `*ngFor`. In Angular, a directive can feed some information to, and somehow change, a component which is part of your template. A structural directive can be used on *any* tag in your template, and its effect is to somehow manipulate that tag. The `*ngFor` directive is used to repeat a tag.

Follow the tutorial, changing your single example `post` into multiple example posts in a `postList`, and displaying one DisplayPostComponent per post.

# 9. Angular services

Follow the tutorial, moving your `postList` into a PostsService.

Instead of `getHousingLocationById`, implement a `getPostsByAuthor` method which accepts an author's name and returns all posts they have written.

# 10. Add routes to the application

Follow the tutorial, creating an AuthorComponent (instead of Details) and creating a route for it.

Users should be able to navigate to `author/:authorName` and view only the posts authored by that person, reusing the components you created earlier.

// TODO: this involves a string param, check if any URL decoding magic is needed

Because you set up your FriendFace header in AppComponent, the same place where the `router-outlet` tag is added, this header should automatically appear on all the routes of your app.

// P11 does router links, are we going to have them make a link somewhere? e.g. make the name on a post be a router link?

# 11. 

# 12. Create Post Input Form

Follow the tutorial, adding the submit function code to your PostsService and the form markup and code to the ___ component.


// whack it in an existing component below the For? It needs to be somewhere straightforward
// Starts assuming they have the buttons from the Details page one - should we whack that in the bottom of the posts list component?

// concept of model?

// mock server with json-server p.14

// later, full-stack section: hook server up to own API 

// NgRx would be an extension task
### Task 3 - Redux React Tutorial - State Management

   2. Set up your submit button to dispatch a dummy post to your store. Do not expect the page to be updated to display the post yet - this will be implemented in task 4.


## Task 4 - Angular Crash Course

// TODO: look at this and see what we can do in Angular
Tutorial found [here](https://www.youtube.com/watch?v=w7ejDZ8SWv8), same one as Task 1 and 2.

You now have most of the knowledge you need to complete this part of the project. The steps in this task will be mostly up to you as developers. We'd recommend reading through the rest of the tutorial where you take or leave the functionality that you want. You will have to manage branching strategies, when to make a PR etc. yourselves.

Here is a list of the Acceptance Criteria - things that must be met before you can put down ANgular and move onto API work:
* Add basically everything that you had in the [friendface-html-grad-project](https://github.com/ScottLogic/friendface-html-grad-project). Some of this can be copied across but must be written in Angular.
  * Add UI validation to fields. // is there a good tutorial for this?

  // DO the next two conflict with the author page?
  * Add a sort button (you don't need to add functionality as this will be handled by the backend).
  * Add a filter button (you don't need to add functionality as this will be handled by the backend).
  * Add a like button.

// TODO: update below
* The UI must be able to call out to your backend. Use the `useEffect` hook to do this.
  * Part 27, 28 and 30 of the tutorial show you how to do this with a mock backend. We can switch this to your real backend in the next task. It may be useful to look at the [JS Async](https://www.w3schools.com/js/js_callback.asp) pages on W3schools for this.


-------

We've added a list of some steps that will be nice, but not essential, to add:
- Unit test your __ component (pick one with a service?) This one might not be fun but knowing how to configure the Angular test bed will be handy later.
This one could be a task in itself - add Jest with npm (?), run tests, test a component, mock a service, mock a child component. Discuss isolating things for test with mentor.
- Encapsulate the new post form in its own component instead of keeping it directly in the posts component
- Add a message in the posts list if there are no posts using ngIf
- Read-up on Redux & RxJS and what sort of considerations might prompt one to use a store in an Angular app (LINK)
Add a bit of state to... cache something? What is justifiable but easy?
- Try changing your post list to use control flow instead of structural directives - use @ngFor instead of the *ngFor we used on p8
- Give your app a snazy favicon, preferably an SVG
- Allow the user to switch to dark mode (? specify how to avoid rabbithole)
- Think about all the things you'd have to change to add an extra bit of data to each post (i.e. a new property to store in DB). Now change your service's submit method to take a postDto instead of separate parameters
- Add eslint with typescript rules. Try customising your rules to add/remove...