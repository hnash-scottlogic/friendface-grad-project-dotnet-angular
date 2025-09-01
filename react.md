# React

The first task will be to implement your FriendFace UI from the [first project](https://github.com/ScottLogic/friendface-html-grad-project) in React.

Things to note:

- We'd recommend doing 1 PR per main task below.
- We want to be committing components using React’s _functional_ style as opposed to React’s _class_ style. The tutorial mainly follows the functional style but feel free to experiment with the other style so you are aware of it.

## Task 0 - Getting set-up

1. Install Node.js. We will choose the latest version (at the time of writing) on the Scott Logic [Company Portal](https://scottlogic.atlassian.net/wiki/spaces/ITSupport/pages/3612475407/Install+Software+from+Company+Portal) which is v22. In the Apps sections, install 'Node.js 22 LTS'.
2. Install VS Code. If it is not already installed, you can install it from the Company Portal.
3. Fork this repository and clone the fork locally.

## Task 1 - Skeleton + Header

The supplementary tutorial can be found [here](https://www.youtube.com/watch?v=LDB4uaJ87e0).

The first step is to familiarise yourself with React. The result will be creating the skeleton app with a styled header. Follow the specified parts of the tutorial, recreating the steps on your machine to learn about the features and structure of the React framework.

> Note: don’t follow too closely (only commit code that is relevant to the FriendFace UI). We’re not creating a Task Tracker app here.

1. Watch the Intro and Slide sections (up to Project Demo section).
2. Watch 'Setup React with Vite' and follow the steps below:
   1. Run `npm create vite@latest friendface-ui` in the root of this repo.
   2. Select `React` as the framework
   3. Select `TypeScript` (this page would be beneficial to read: [TS for JS devs](https://www.typescriptlang.org/docs/handbook/typescript-in-5-minutes.html) and if you want to a deeper dive the [handbook](https://www.typescriptlang.org/docs/handbook/intro.html) is a good resource)
   4. Changing the port is optional

This will create a `friendface-ui` folder containing a skeleton React app.
Set the current directory to `friendface-ui` and then run `npm install` (this will install the required packages).
You should now be able to run the default app with `npm run dev`, it will be available locally at <http://localhost:5173/>.

Commit the generated files before you begin adding your own work so that your first PR is easier to review.  
You should at least make one separate PR per numbered section going forwards.

Another useful thing is to install the React Developer Tools extension to your browser of choice, see [here](https://react.dev/learn/react-developer-tools) for more information.

3. Watch the 'File Explanation' section, setting your App’s title to `FriendFace`.
4. Watch the 'Boilerplate Clean-up' section, delete code and tidy the files as the instructor does.
5. Skip the Tailwind CSS section.
6. Watch (and follow along to) the 'JSX Crash Course' section (do not commit the code that the tutorial walks you through).
7. Skip the 'Start Homepage' section as this is just copying in code that is not relevant to us.
8. Watch the 'Navbar Component' section but adjust to the instructions below:
   1. Create the components folder.
   2. Create your first component! Create a `Header` component and add a [header](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/header) element containing a `h1` with the text 'FriendFace' (this should be a .tsx file).
   3. Import it and then add it into App.tsx, removing everything else that is already there, you should see the header appear on your webpage now.
9. Skip 'Image Import' and 'Hero Component'.
10. Watch 'Props' and 'Default Props', have a play around with passing props and default props to your `Header` and then look into typing your props (example [here](https://react.dev/learn/typescript#typescript-with-react-components)).
11. We now want to think about styling our Header component, to do this we will use [Sass](https://sass-lang.com/), which has a few more features than raw CSS. To install Sass run `npm install sass` in your command line.
12. Create a `Header.scss` file, add a class and then add `import "./Header.scss"` to your Header component so you can access the CSS class (see [docs](https://react.dev/learn#adding-styles)). **Going forward, relevant styling should be considered and applied at each step.**

## Task 2 - Create a Posts component

We have now created a basic component, lets create another.
At this point we are moving away from the video tutorial, but feel free to continue watching it if you wish.

1. Create a 'Posts' component in `components`, return a placeholder `<div>` for the moment.
2. In the Posts file add a `PostModel` [interface](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html#interfaces), this will represent the post type (author, date, content).
3. Add a list of placeholder posts to the component using the new interface (`const posts: PostModel[] = [{...}]`).
4. Following the React docs for [rendering lists](https://react.dev/learn#rendering-lists), iterate over the placeholder posts and display each of the fields.
5. Add a [conditional](https://react.dev/learn#conditional-rendering) to display an appropriate message of your choice if the list is empty.
6. Add this component to your App component.

## Task 3 - Create a Post component

Now is a good time to start thinking about how you want to structure your files if you have not done so already as just adding everything to `/components` does not scale well.

1. Add a 'Post' component.
2. Add a prop to the Post component so that we can pass down a post object to it.
3. Render the post data in the Post component.
4. Use the Post component within Posts (this is an advantage of using a framework such as React, we can extract out code into it's own components).

## Task 4 - Routing and Author component

1. Install and set-up [React Router](https://reactrouter.com/home) by following the instillation guide [here](https://reactrouter.com/start/declarative/installation).
2. Follow the next page of the guide, [Routing](https://reactrouter.com/start/declarative/routing), and set up a default route at `path="/` that renders your App component.
3. Now create an Authors component, for the moment just have it contain a Header with the text 'Authors'.
4. Add a route at `/authors` that renders the Authors component.
5. Create an Author component, and add a [dynamic route](https://reactrouter.com/start/declarative/routing#dynamic-segments) at `/authors/:authorName` that will navigate to the Author component.
6. In the Header component, add a [`<nav>`](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/nav) element with [NavLink](https://reactrouter.com/api/components/NavLink) components that navigate to the Posts and Authors page.
7. Follow [this](https://reactrouter.com/api/components/NavLink#classname) documentation to add styling to highlight the active link in the navbar.
8. In the Author component, display their name by getting it from the [route parameters](https://reactrouter.com/api/hooks/useParams).

At this stage, routing between Posts, Authors and Author pages should be functional through both direct navigation and the navigation bar.

## Task 5 - Buttons and Events

In this step, we will create a new component and add a button.

1. Create a custom Button component with a prop to set its text (make sure to style it).
2. Add your Button component into the Posts component.
3. Take a look at the docs for Reacts [useState hook](https://react.dev/reference/react/useState) and add a hook with a boolean value that will alternate the styling of your posts based on its value.
4. Pass an onClick prop to your Button component, this should switch the styling of your posts when the button is clicked.

## Task 6 - Redux React - State Management

In this task we will add a state store using redux. You may want to consider adding the Redux DevTools extension for your chosen browser.

Take a read of [this overview](https://redux.js.org/tutorials/essentials/part-1-overview-concepts) in the Redux docs, this will introduce you to the concepts we will be covering in this section.
Then follow the instructions in this [Quick Start](https://redux.js.org/tutorials/quick-start) guide up until the 'Create a Redux State Slice' section. Remember we are using TypeScript in this project, there is further detail on how to set up Redux with Typescript [here](https://redux.js.org/tutorials/typescript-quick-start) that will be useful as this training progresses.

1. Read the 'Create a Redux State Slice' section so that you understand what a 'Slice' and a 'Reducer' is.
2. Create a folder called features and add a `postsSlice.ts` file.
3. Create a posts slice using [this documentation](https://redux.js.org/tutorials/typescript-quick-start#define-slice-state-and-action-types) as reference. This slice will manage your lists of posts, you can use your dummy data from earlier as the value of the `initialState`.
4. Create an `addPost` reducer that will add a post to your list state. As you read earlier, Redux reducers don't allow mutation (modify in-place) of the input state (i.e. the data stored in the state), in order to follow best practice we suggest you add to your list by returning a new copy of the state with added post (the [spread operator](https://react.dev/learn/updating-arrays-in-state) is useful for this functionality).
5. Make sure you are exporting your reducer as seen in the docs, then add it to your store (see [here](https://redux.js.org/tutorials/quick-start#add-slice-reducers-to-the-store)).
6. Following [this](https://redux.js.org/tutorials/quick-start#use-redux-state-and-actions-in-react-components) section in the docs, import your `addPost` reducer to your Posts component.
7. Add a [`useAppSelector`](https://redux.js.org/tutorials/typescript-quick-start#define-typed-hooks) hook that writes to a `posts` variable, the posts displayed in the UI should now be read from your store.
8. Replace the button from the previous section with a 'Create Post' button that dispatches the `addPost` reducer on click. For the moment, just provide a dummy post as the payload.

## Task 7 - React Forms

1. Create a post [form](https://react.dev/reference/react-dom/components/form) component, the data entered into this form should replace the dummy data used in step 8 of the previous task.
2. Move and link the Submit/Create Post button to the form.
3. Add UI validation to the inputs to prevent submitting the form with invalid data.
4. Since we can now add posts, add a delete button to each post and the functionality to remove a post from state.

## Task 8 - Move the posts to a Mock Backend

A common choice for handling API requests within React Redux projects is [RTK Query](https://redux-toolkit.js.org/rtk-query/overview).

1. Install [json-server](https://www.npmjs.com/package/json-server) using `npm install json-server`.
2. Create a db.json file in the root of this project containing the dummy posts from earlier, see [here](https://github.com/typicode/json-server/tree/v0?tab=readme-ov-file#getting-started) for examples on how to format the data.
3. Run the mock backend with the command `npx json-server db.json`
4. You can now set the `initialState` in 'postsSlice' to an empty array as we will retrieve the data from the mock backend.
5. Create a `/services` folder and add a `posts.ts` file.
6. Read [this](https://redux-toolkit.js.org/tutorials/rtk-query#create-an-api-service) documentation and add a service called `postsApi`.
   - The baseUrl you need should appear in the terminal where your backend is running.
   - If you are not passing any argument to the query then the typing will be `<ResponseType, void>`.
7. Add the service to your store as detailed [here](https://redux-toolkit.js.org/tutorials/rtk-query#add-the-service-to-your-store).
8. We should now be able to add the query to the Posts component, see [here](https://redux-toolkit.js.org/tutorials/rtk-query#use-the-query-in-a-component).
   - Add a conditional for when the query is loading.
   - Add a conditional for when the query returns an error.
   - Handle the scenario that `data` returned from the query is `undefined` (you should see this is the typing of the API response if you hover over the `data` constant in your IDE).
   - Comment out the `useAppSelector` line temporarily and use the API response in it's place.
9. The UI should now display the data from the mock backend, but as a consequence we have broken our Redux store. We will combine the API request and Redux logic now.
   - Add a `addPosts` reducer so we can pass a list of 'Posts' to the store.
   - Read about the [`useEffect`](http://react.dev/reference/react/useEffect) hook and implement one in the Posts component.
     - The hook should be responsible for dispatching the list of Posts returned by the API query to the store.
     - Make sure the hook has an appropriate dependency array.
     - Uncomment out the `useAppSelector` line as the necessary data should now be held in state and render this data.

## Task 9 - Further Tasks

You now have most of the knowledge you need to complete this part of the project. Have a browse through the Angular documentation to see what sort of functionality is available. You will have to manage branching strategies, when to make a pull request etc. yourselves.

Here is a list of the Acceptance Criteria - things that must be met before you can put down React and move onto API work:

- Add basically everything that you had in the [friendface-html-grad-project](https://github.com/ScottLogic/friendface-html-grad-project). Some of this can be copied across but must be written in React.
  - Add a sort button (you don't need to add functionality as this will be handled by the backend).
  - Add a filter button (you don't need to add functionality as this will be handled by the backend).
  - Add a like button.
  - If you have used Reacts class components at any point, the you should migrate them to functional components.

## Extension Tasks

Here's a couple nice to haves that you could look at if you have time:

1. Move the new post component to a dialog that opens when a button is clicked. The button could go in the header.
2. Add a dialog to confirm whether a user actually wants to delete a post.
3. Play around with icons, e.g. a trash icon in the delete button.
4. Add a toggle to switch between light and dark mode. Any colour used in the component styles should all come from a theme file, based on the selected theme.
5. Add a wildcard route so that the app will gracefully redirect to an error page from non-existent URLs
6. Update the Favicon to something more relevant to your app.
