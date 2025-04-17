# Angular

The first task will be to implement your FriendFace UI from the [first project](https://github.com/ScottLogic/friendface-html-grad-project) in Angular.

> Things to note:
> - We'd recommend doing 1 pull request per top-level numbered section below.
> - If you see anything online relating to "AngularJS", that refers to the v1 release of Angular, before the project became maintained by Google. Angular v2 was a total redesign, and any information regarding AngularJS should be treated as irrelevant.

We are going to be following the official tutorial for Angular v18, but re-creating FriendFace instead of the housing portal app suggested by the tutorial.

Note that v18 is not the latest version, but later versions have brought in some fairly major changes which are yet to be widely adopted. We've designed this tutorial to be modern but reflective of the sort of code you're likely to see on our client projects (e.g. we're sticking with structural directives in templates like `*ngFor` instead of new(ish) control flows like `@for`).

## Setting up for Angular development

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

## 1. [Hello world](https://v18.angular.dev/tutorials/first-app/01-hello-world)

### 1.1 (Don't) download the default app

The first page of the tutorial instructs you to download a zip file of a default app. This doesn't match its own instructions and isn't what we want, so we're going to skip it and make our own.

We can set up a new app in the way the Angular CLI wants you to.

Fork this repo and clone the fork into a local folder.

Open a command prompt from within VS Code (go to Terminal > New Terminal to bring one up). It is best to choose a "Command Prompt" terminal from the drop-down beside the + in the Terminal window, as opposed to a PowerShell terminal, since PowerShell scripts are disabled by default on Scott Logic laptops.

In the command prompt, run the following in the root folder of your clone:

`ng new --routing false --skip-git true`

We are using the `--routing false` flag for now, although you will add routing to your project later on. We also `skip-git` since you are already working in a Git repo.

You will be presented with a series of options. The default options are fine (no to sending usage data, no to autocomplete, stylesheets as CSS, no to SSR) so you can just press Enter to accept the defaults. The only exception is when you are asked for a project name. Enter `friendface-grad-project-ui`.

This will create a `friendface-grad-project-ui` folder containing a skeleton Angular app.

Whenever you see the tutorial refer to the `first-app` folder, think of it as meaning this `friendface-grad-project-ui` folder.

Now is a good time to commit what ng new has generated so that you and your mentor can easily see what was provided and what has changed since.

### 1.2 Try out the default app

Follow the tutorial running `npm install` and `ng serve`.

### 1.3 Review the files in the project

Follow the tutorial. The only differences you might see are:

- `favicon.ico` is in a different place (the `public` folder)
- there is no `assets` folder

### 1.4 Create `Hello World`

Follow the tutorial. Use the title "FriendFace" instead of "Homes", including inside `app.component.ts`.

At step 4, you are instructed to look for a `template` variable inside the `@Component` decorator of `app.component.ts`. You will instead find a `templateUrl` variable pointing to `app.component.html`. This is a more standard and robust way of specifying the HTML template of an Angular component. Change the contents of the `app.component.html` file to `<h1>Hello world!</h1>` as instructed (delete all of the provided sample content).

## 2. [Create a Home component](https://v18.angular.dev/tutorials/first-app/02-HomeComponent)

Read the explanation of Angular components.

### 2.1 Create the HomeComponent

Follow the tutorial adding a HomeComponent.

Just like the tutorial says, this doesn't actually change the way the app renders right now. We're just setting up the structure of our app.

### 2.2 Add the new component to your app's layout

At step 4, put the suggested template into `app.component.html` rather than inline in a `template` variable.

This template references a logo file which you won't have. Instead, try adding a styled FriendFace app header into the `<header>` tag of `app.component.html` using HTML and CSS. For example, a coloured bar across the top of the screen saying "FriendFace" in a custom font. Check that it displays properly.

### 2.3 Add features to `HomeComponent`

Here's where we're going to diverge from the tutorial for a bit, since the tutorial wants you to build a housing app. We'll do FriendFace stuff instead!

Our HomeComponent is going to contain two more components: one for submitting posts, which will have a form, and one for displaying posts which have been submitted.

Add another component by running:

`ng generate component submit-post`

Use the template given for the HomeComponent in your new SubmitPostComponent. (Leave the styles alone for now.) This template adds an input box, which is going to become the box where a user types the text they want to post.

We'll add this component to our site in the next section.

## 3. [Create the application’s PostList component](https://v18.angular.dev/tutorials/first-app/03-HousingLocation)

### 3.1 Create the `DisplayPostComponent`

Follow the tutorial. It gets you to run another `ng generate component` command. Call the new one `display-post`.

### 3.2 Add the new component to your app's layout

Follow the tutorial, repeating the steps for both `SubmitPostComponent` and `DisplayPostComponent` rather than `HousingLocationComponent`.

Notice the extra import of `CommonModule` from `@angular/common`.

At this point you can serve your app and view the two components you have created. You should see the text "display-post works!" beneath a not-very-pretty looking input box and button.

Change the button text from "Search" to "Post" and tweak the input placeholder text to something more appropriate.

Note that we won't actually make the input and button do anything until a little later.

Change the text on the DisplayPostComponent to some different placeholder text contained in a `<pre>` tag. You could use the well-known "lorem ipsum" placeholder text which is widely available online.

### 3.3 Add the styles for the component

Time to use your CSS skills to make that form look a bit prettier.

Play around with the following CSS rules to change the appearance of the input box and button: `padding`, `border`, `border-radius` and `color`.

## 4. [Creating an interface](https://v18.angular.dev/tutorials/first-app/04-interfaces)

Read the explanation of interfaces.

### 4.1 Create a new Angular interface

Create an interface called `post` (instead of `housingLocation`). 

### 4.2 Add properties to the new interface

Give this interface the same fields as the example post in the HTML-only version of the project: `author`, `date` and `content` (all strings). You can add more fields to this interface (e.g. number of likes, icon colour hex code) as your Angular app grows in functionality.

### 4.3 Create a test [post] for your app

Add a single example `post` to your HomeComponent (instead of a `housingLocation`).

## 5. [Add an input parameter to the component](https://v18.angular.dev/tutorials/first-app/05-inputs)

This is where we start getting the Angular components talking to each other - a key feature of any Angular app.

Follow the tutorial, inputting the example `post` from the HomeComponent into the DisplayPostComponent.

## 6. [Add a property binding to a component’s template](https://v18.angular.dev/tutorials/first-app/06-property-binding)

Follow the tutorial, completing the implementation of the `@Input()` field on DisplayPostComponent.

## 7. [Add an interpolation to a component’s template](https://v18.angular.dev/tutorials/first-app/07-dynamic-template-values)

Another key feature of an Angular app is how a component can manipulate what's on screen.

Read the tutorial. Your goal here is to display the example post on screen.

Once you have the author, date and content displaying, take some time to add styling.

## 8. [Use *ngFor to list objects in component](https://v18.angular.dev/tutorials/first-app/08-ngFor)

This section introduces your first structural directive, `*ngFor`. In Angular, a directive can feed some information to, and somehow change, a component which is part of your template. A structural directive can be used on *any* tag in your template, and its effect is to somehow manipulate that tag. The `*ngFor` directive is used to repeat a tag.

Follow the tutorial, changing your single example `post` into multiple example posts in a `postList`, and displaying one DisplayPostComponent per post.

## 9. [Angular services](https://v18.angular.dev/tutorials/first-app/09-services)

Follow the tutorial, moving your `postList` into a PostsService.

Instead of `getHousingLocationById`, implement a `getPostsByAuthor` method which accepts an author's name and returns all posts they have written.

## 10-11. [Add routes to the application](https://v18.angular.dev/tutorials/first-app/10-routing)

Follow the tutorial, creating an AuthorComponent (instead of Details) and creating a route for it.

Users should be able to navigate to `author/:authorName` and view only the posts authored by that person, reusing the components you created earlier.

// TODO: this involves a string param, check if any URL decoding magic is needed - could direct to assume single string no spaces for now?

Because you set up your FriendFace header in AppComponent, the same place where the `router-outlet` tag is added, this header should automatically appear on all the routes of your app.

## 12. [Create Post Input Form](https://v18.angular.dev/tutorials/first-app/12-forms)

### 12.1 Add a method to send form data
We'll add a `submitPost` function to the PostsService which takes everything you need to create a new post.

### 12.2 Add the form functions to the SubmitPostComponent
This is where we give our SubmitPostComponent code control of the form inputs.

### 12.3 Add the form's markup to the SubmitPostComponent
In this section we're looking specifically at the \<form> tag and what's inside it.
Ensure that the `formGroup` property on your form tag matches the name of the formGroup we just added to the code, and that your button event matches the handler.

### 12.4 Test your app's new form
Congrats! You created a working form.
There are other, more complex, ways to handle forms in Angular but this is a great one to have under your belt.

## 13. Search

We're going to skip this page for now, but feel free to revisit it and experiment if you have time later.

## 14. [Add HTTP communication to your app](https://v18.angular.dev/tutorials/first-app/14-http)

Add json-server to your project as instructed, but replace the content of db.json with example post objects.
Update your PostsService to use this mock server and work through handling the asynchronocity of this new way of getting post data.

## Post-tutorial FriendFace tasks

You now have most of the knowledge you need to complete this part of the project. The steps in this task will be mostly up to you as developers. We'd recommend having a browse through the Angular documentation to see what sort of functionality is available. You will have to manage branching strategies, when to make a PR etc. yourselves.

Here are the Acceptance Criteria - items that must be implemented before you can put down Angular and move onto API work:

Add everything that you had in the [friendface-html-grad-project](https://github.com/ScottLogic/friendface-html-grad-project). Some of this can be copied across but must be written in Angular.
  * Add [UI validation](https://angular.dev/tutorials/learn-angular/18-forms-validation) to your form
  * Add a sort button (you don't need to add functionality as this will be handled by the backend).
  * Add a filter button (you don't need to add functionality as this will be handled by the backend).
  * Add a like button.

## Extension tasks

We've also added a list of items that would be nice to have, but are not essential:
- Add a message in the posts list if there are no posts using `*ngIf`
- Add a [wildcard route](https://angular.dev/guide/routing/common-router-tasks#setting-up-wildcard-routes) so that your app will gracefully redirect from non-existant URLs
- Give your app a snazzy favicon
- Try changing your post list to use control flow instead of structural directives - use @ngFor instead of the *ngFor we used on #8
