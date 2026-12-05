
html ---> it use to display the contents 
css or css library --> help to apply formatting style for the contents. 
JavaScript ---> help to do programming on web page on client side means 
in browser environment. 

DOM(Document Object Model) Operation 
: Using JavaScript we can read, write and update 
html content dynamically. 


JavaScript provided lot of third party library and framework 
which help to read, write and update DOM contents effectively. 

MERN Stack 
MEAN Stack 

jQuery 
Angular Framework (Framework)-----> Google 
React JS          (Library)-------> Facebook. 
Vue JS 
D3 JS 


Before react js, angular framework and vue js 

MPA : Multi page application 
SPA : Single Page application concept. 

MPA

index.html                                    welcome.html 
DOM elements                              
html
  head
    title 
  body 
    div 
    hyper link 

when we move from one page to another page using hyper link or button, using JS
the whole dom loaded in browser buffer memory. 


In SPA rather than loading whole page we load only part of the web page. 
React JS, Angular framework as well as Vue JS provided SPA concept. 
in these technology we use only index.html page 

Introduction to React

1.1 What is React?

React is an open-source JavaScript library used to 
build interactive user interfaces (UI), especially for web applications.

React was originally developed at Facebook (now Meta).

Simple explanation for students:

Consider an employee management application. It contains:

Header

Navigation menu

Employee details

Employee list

Footer

Instead of writing the entire application in one large HTML file, 
React allows us to divide the interface into smaller reusable components.

Component : Component is use to control the view or part of the view. 

For example:

HeaderComponent

EmployeeComponent

EmployeeListComponent

FooterComponent

Each component handles a specific part of the application.

1.2 Why do we need React?

Consider developing an employee application using traditional 
HTML, CSS and JavaScript.

Suppose we need to:

Display employee information.
Add a new employee.
Update employee details.
Delete an employee.
Refresh the employee list automatically.

Using traditional JavaScript, 
developers must manually select HTML elements and update the DOM.

React simplifies this process by 
allowing developers to describe what the
UI should look like based on the current application data.

1.3 Benefits of React

1. Component-based architecture
Breaks a large UI into smaller reusable components.

2. Virtual DOM and efficient UI updates
React maintains an in-memory representation of the UI 
and reconciles changes before applying necessary DOM updates.

3. Reusability
The same component can be reused with different data.

4. One-way data flow
Data is normally passed from parent components to child components through props.

5. Declarative programming
Developers describe the desired UI rather than manually specifying every DOM operation.

6. Ecosystem
React can be combined with routing, API clients, state-management libraries and other tools.

1.4 Applications using React

Examples discussed in the presentation:

Facebook
Instagram
Netflix
BBC

These applications demonstrate how component-based UI development can support large interactive applications.

2. Virtual DOM in React

2.1 What is DOM?

DOM stands for Document Object Model.

When a browser loads an HTML page, it creates a tree-like representation of the HTML document.

Example:

<html>
  <body>
    <h1>Hello</h1>
    <p>Welcome to React</p>
  </body>
</html>

Conceptual DOM tree:

Document
   |
  HTML
   |
  BODY
   |
   +---- H1
   |      |
   |     Hello
   |
   +---- P
          |
       Welcome to React

JavaScript can access and modify DOM elements.

Example without React:

<h1 id="title">Hello</h1>

<button onclick="changeText()">
  Change Text
</button>

<script>
  function changeText() {
    document.getElementById("title").innerText =
      "Welcome to React";
  }
</script>

2.2 What is Virtual DOM?

Virtual DOM is an in-memory representation of the UI that React uses during its rendering process.

When component data changes:

React renders an updated UI representation.

React reconciles the new result with the previous result.

React determines what needs to change.

React commits the necessary updates to the browser DOM.

2.3 Example

Suppose the screen displays:

Employee Name: Tom
Department: IT
Salary: 50000

Now the employee salary changes to 60000.

React updates the UI based on the changed data. It does not require the developer to manually find and modify the salary element.

2.4 Important terminology

Virtual DOM: In-memory representation used by React.

Rendering: Calculating the UI for the current component inputs and state.

Reconciliation: Comparing the previous and next rendered results to determine updates.

Commit: Applying the required changes to the host environment, such as the browser DOM.

Old Version we are/were creating react js project using below steps. 

create-react-app is a node js module help to create react js project. 

1st options 

npm install create-react-app -g
create-react-app demo-app 

2nd option 
npx create-react-app demo-app 


3. Introduction to Vite

3.1 What is Vite?

Vite is a modern frontend development and build tool used to 
create and run applications built with frameworks such as React.

It provides:

Fast development server startup.

Native ES module-based development.

Hot Module Replacement (HMR).

Production build support.

Plugin support.

3.2 What is HMR?

HMR stands for Hot Module Replacement.

It allows modified modules to be updated during development without requiring a complete browser page reload in many cases.

Example:

Start a React application.

Open the application in the browser.

Change a heading in App.jsx.

Save the file.

Vite detects the change.

The browser updates the application.

3.3 Why use Vite?

Faster development startup.

Quick feedback while writing code.

Efficient development workflow.

Support for JavaScript, TypeScript and CSS.

Production build optimization.

3.4 Create a React project using Vite

Prerequisites:

Node.js

npm

VS Code or another code editor

Step 1: Verify Node.js.

node -v
npm -v

Step 2: Create the React project.

npm create vite@latest my-react-app -- --template react

Step 3: Navigate to the project.

cd my-react-app

Step 4: Install dependencies.

npm install

Step 5: Start the development server.

npm run dev

Step 6: Open the URL displayed in the terminal, usually:

http://localhost:5173

3.5 Important Vite commands

npm run dev

Starts the development server.

npm run build

Creates an optimized production build.

npm run preview

Locally previews the production build.

4. React Project Folder Structure

A typical Vite React project looks like this:

my-react-app/
│
├── node_modules/
│
├── public/
│
├── src/
│   ├── assets/
│   ├── App.css
│   ├── App.jsx
│   ├── index.css
│   └── main.jsx
│
├── .gitignore
├── eslint.config.js
├── index.html
├── package.json
├── package-lock.json
└── vite.config.js

4.1 Explanation of important files

node_modules

Contains the installed project dependencies. Generated and maintained by npm.

public

Stores static assets that should be served directly.

src

Main development folder. Contains React components, application logic, styles and assets.

App.jsx

Usually contains the main App component.

App.css

Contains styles used by App.jsx.

index.css

Contains global application styles.

main.jsx

Entry point that mounts the React application into the HTML page.

Example:

import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App.jsx';

ReactDOM.createRoot(
  document.getElementById('root')
).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);

index.html

Contains the HTML document and the root element into which React mounts the application.

Example:

<!doctype html>
<html>
  <head>
    <title>React Application</title>
  </head>

  <body>
    <div id="root"></div>

    <script
      type="module"
      src="/src/main.jsx">
    </script>
  </body>
</html>

package.json

Contains project metadata, dependencies and scripts.

Example:

{
  "scripts": {
    "dev": "vite",
    "build": "vite build",
    "preview": "vite preview"
  }
}

vite.config.js

Contains Vite configuration and plugin settings.

package-lock.json

Records the dependency tree and resolved package versions.

