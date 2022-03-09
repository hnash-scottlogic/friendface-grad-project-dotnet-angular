# Friendface Full Stack

### Project Goal

Create a Spring API which communicates between a frontend client and database storage.

### Taught Skills

- Fundamentals of HTTP-based REST API
- Introduction to Spring
- Relational Database
- Client, Server & Database responsibilities
- Controllers, Services & Repositories

### Getting Started

The first part of this exercise is to revisit some java & maven principles to set up your development environment and project structure for a Spring API.

- Follow the tutorial for setting up the project through [maven](maven.md)
- Follow the tutorial for [spring](spring.md)
- Follow the tutorial for [spring data](spring-data.md)
- Set up swagger on your API by following this [online tutorial](https://www.baeldung.com/swagger-2-documentation-for-spring-rest-api)
  - Note swagger and swagger ui provide you with an auto-generated ui for interacting with your API code. It is a useful tool for visualising what your code exposes and for directly calling the api methods from a web browser
  - Note all of the `io.springfox` dependencies should be as up to date as possible, the versions given in the guide can cause the compilation error `BeanDefinitionStoreException` and so a minimum version of `3.0.0` is suggested

### Tasks

The overall goal here is to get a full stack social network application working. There will be several components we need to put in place that will touch every layer: database, api & client side.

Revisit your React application from the end of the front end task. This should be a good starting point to hook up to your new API.

With regards to testing you should fully unit test _all code in the "service" layer of code_. This is what we consider to be business logic and where any calculation or logic should live. We can consider the "repository" layer (database access) as not necessary to unit test since we will likely be using a framework for this. Tests for the "controller" layer will likely be validation and checking that the service is called correctly.

- Load all user posts in the database to the front end
  - Create a table in the database to store user posts. This table should have a foreign key to the existing `users` table.
  - Create a user post object (or copy the object from the post-sorting task) in the API
  - Create a repository which has a method for returning all user posts from the database. For now we want to return the newest post at the top of the list.
  - Create a service that encapsulates the repository and provides a `getUserPosts` method
  - Create a new controller which will provide an http `get` method which returns all user posts and uses the service above
  - Using your React frontend, call the API when your main feed component first mounts and set this into the component's state
- Asynchronously post new user posts from the front end to the database and have them appear on the screen
  - You will need a new controller method, service method & repository method for `POST`ing new user posts back to the database. You will also want to refresh the feed list so we can see the new post at the top of the listing
- Adjust the get methods above to show a specific number of posts from the database according to a drop-down value in the UI (10, 25, 50). Allow the user to specify the sort method for these user posts


### Extension Tasks
- Read through the content in [annotations](annotations.md)
  - Note we intend to run this task through as a worked through group session since you won't need to use the code written in this section for your API
