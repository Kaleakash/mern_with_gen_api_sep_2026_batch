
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

5. First React Application

5.1 Create App.jsx

function App() {
  return (
    <div>
      <h1>Hello, React!</h1>
      <p>My first React application.</p>
    </div>
  );
}

export default App;

5.2 Explanation

function App() defines a functional component.

return specifies the UI to render.

JSX describes the UI structure.

export default App makes the component available to other modules.

5.3 Output

Hello, React!
My first React application.

Trainer explanation:

React components are JavaScript functions that return React elements. JSX is commonly used to describe those elements.

6. JSX in React

6.1 What is JSX?

JSX stands for JavaScript XML.

It is a syntax extension that allows developers to write HTML-like markup inside JavaScript code.

Example:

function App() {
  const name = "Tom";

  return (
    <div>
      <h1>Hello {name}</h1>
    </div>
  );
}

Output:

Hello Tom

6.2 Why use JSX?

Improves readability.

Combines UI markup with JavaScript expressions.

Supports dynamic content.

Makes component development easier.

Supports conditional rendering.

6.3 JavaScript expressions inside JSX

Use curly braces {} to insert JavaScript expressions.

function App() {
  const employeeName = "John";
  const salary = 50000;

  return (
    <div>
      <h1>{employeeName}</h1>
      <p>Salary: {salary}</p>
      <p>Annual Salary: {salary * 12}</p>
    </div>
  );
}

export default App;

6.4 JSX rules

Return one root element, or use a React Fragment.

Close all elements.

Use className instead of HTML class.

Use camelCase event names such as onClick.

Use curly braces for JavaScript expressions.

Use htmlFor instead of for on a label.

Example:

function App() {
  return (
    <>
      <h1>Employee Details</h1>
      <p>React Training</p>
    </>
  );
}

A fragment groups elements without adding an extra DOM wrapper.

7. Component-Based Architecture

7.1 What is a component?

A component is a reusable and independent piece of the user interface.

Example: Employee Management Application.

App
 |
 +---- Header
 |
 +---- Navigation
 |
 +---- EmployeeList
 |        |
 |        +---- Employee
 |        +---- Employee
 |        +---- Employee
 |
 +---- Footer

Each component has a specific responsibility.

7.2 Benefits

Reusability.

Maintainability.

Separation of responsibilities.

Easier testing.

Better organization.

Easier collaboration between developers.

7.3 Types of React components

The presentation introduces two types:

1. Functional components

JavaScript functions that return JSX.

function Welcome() {
  return <h1>Welcome to React</h1>;
}

export default Welcome;

2. Class components

ES6 classes that extend React.Component.

import React from 'react';

class Welcome extends React.Component {
  render() {
    return <h1>Welcome to React</h1>;
  }
}

export default Welcome;

7.4 Functional vs Class Components

Functional component

Class component

JavaScript function

ES6 class

Returns JSX

Uses render()

Uses Hooks for state and effects

Uses state and lifecycle methods

No this keyword for component access

Uses this

Preferred in modern React

Common in older React codebases




export default Footer;

App.jsx:

import Header from './components/Header';
import Footer from './components/Footer';

function App() {
  return (
    <div>
      <Header />
      <h2>Welcome to Employee Dashboard</h2>
      <Footer />
    </div>
  );
}

export default App;

The same component can be imported and reused in multiple places.

8. React Hooks and Lifecycle Management

8.1 What are Hooks?

Hooks are special React functions that allow functional components to use React features such as state, context, references and effects.

Examples:

useState

useEffect

useRef

useContext

8.2 Rules of Hooks

Call Hooks at the top level of a React function component or custom Hook.

Do not call Hooks inside loops, conditions or nested functions.

Call Hooks only from React function components or custom Hooks.

Follow the use naming convention for custom Hooks.

8.3 Types of Hooks covered in the presentation

Hook

Purpose

useState

Manages component state

useEffect

Handles side effects

useRef

Stores mutable references and accesses DOM elements

useContext

Shares data across components without passing props at every level

 useState Hook

9.1 What is state?

State is data maintained by a React component that can change over time.

Examples:

Counter value.

Login status.

Employee list.

Shopping cart items.

Form input values.

When state is updated using its setter function, React schedules a re-render so the UI can reflect the new state.

9.2 Syntax

const [state, setState] = useState(initialValue);

Explanation:

state: Current value.

setState: Function used to update the state.

initialValue: Initial state value.

9.3 Example 1: Counter application

import { useState } from 'react';

function Counter() {

  const [count, setCount] = useState(0);

  function increment() {
    setCount(count + 1);
  }

  function decrement() {
    setCount(count - 1);
  }

  return (
    <div>
      <h1>Counter: {count}</h1>

      <button onClick={increment}>
        Increment
      </button>

      <button onClick={decrement}>
        Decrement
      </button>
    </div>
  );
}

export default Counter;

Explanation:

Initial count is 0.

User clicks Increment.

setCount updates the state.

React renders the updated counter value.

9.4 Example 2: State with string

import { useState } from 'react';

function Message() {

  const [message, setMessage] = useState("Hello");

  return (
    <div>
      <h2>{message}</h2>

      <button onClick={() => setMessage("Welcome to React")}>
        Change Message
      </button>
    </div>
  );
}

export default Message;

9.5 Example 3: State with Boolean

import { useState } from 'react';

function LoginStatus() {

  const [isLoggedIn, setIsLoggedIn] = useState(false);

  return (
    <div>
      <h2>
        {isLoggedIn ? "Welcome User" : "Please Login"}
      </h2>

      <button onClick={() => setIsLoggedIn(!isLoggedIn)}>
        Toggle Login
      </button>
    </div>
  );
}

export default LoginStatus;

9.6 Example 4: State with an object

import { useState } from 'react';

function Employee() {

  const [employee, setEmployee] = useState({
    name: "Tom",
    department: "IT",
    salary: 50000
  });

  function updateSalary() {
    setEmployee({
      ...employee,
      salary: 60000
    });
  }

  return (
    <div>
      <h2>{employee.name}</h2>
      <p>{employee.department}</p>
      <p>{employee.salary}</p>

      <button onClick={updateSalary}>
        Update Salary
      </button>
    </div>
  );
}

export default Employee;

The spread operator preserves the other employee properties while changing salary.

9.7 Example 5: State with an array

import { useState } from 'react';

function EmployeeList() {

  const [employees, setEmployees] = useState([
    "Tom",
    "John"
  ]);

  function addEmployee() {
    setEmployees([...employees, "David"]);
  }

  return (
    <div>
      <h2>Employees</h2>

      {employees.map((employee, index) => (
        <p key={index}>{employee}</p>
      ))}

      <button onClick={addEmployee}>
        Add Employee
      </button>
    </div>
  );
}

export default EmployeeList;

Trainer note: For production lists, prefer stable unique IDs as keys instead of array indexes.

10. useEffect Hook

10.1 What is useEffect?

useEffect is a React Hook used to synchronize a component with external systems and perform side effects.

Examples:

Fetching data from APIs.

Setting up subscriptions.

Managing timers.

Registering event listeners.

Updating browser document title.

10.2 Syntax

useEffect(() => {
  // Side-effect logic

  return () => {
    // Cleanup logic
  };
}, [dependencies]);

10.3 Example 1: Run after initial mount

import { useEffect } from 'react';

function App() {

  useEffect(() => {
    console.log("Component mounted");
  }, []);

  return <h1>Hello React</h1>;
}

export default App;

An empty dependency array means the effect is scheduled after the component's initial commit. Development Strict Mode may run an additional setup/cleanup cycle to help identify problems.

10.4 Example 2: Run when state changes

import { useState, useEffect } from 'react';

function Counter() {

  const [count, setCount] = useState(0);

  useEffect(() => {
    document.title = `Count: ${count}`;
  }, [count]);

  return (
    <div>
      <h2>{count}</h2>

      <button onClick={() => setCount(count + 1)}>
        Increment
      </button>
    </div>
  );
}

export default Counter;

Whenever count changes, the effect updates the browser tab title.

10.5 Example 3: Timer with cleanup

import { useEffect, useState } from 'react';

function Timer() {

  const [seconds, setSeconds] = useState(0);

  useEffect(() => {

    const timer = setInterval(() => {
      setSeconds(previous => previous + 1);
    }, 1000);

    return () => clearInterval(timer);

  }, []);

  return <h2>Seconds: {seconds}</h2>;
}

export default Timer;

The cleanup function clears the interval when the component is removed.

10.6 Dependency array summary

Syntax

Meaning

useEffect(fn)

Runs after every relevant commit

useEffect(fn, [])

Runs after initial mount, with development Strict Mode considerations

useEffect(fn, [count])

Runs after initial mount and when count changes

11. useRef Hook

11.1 What is useRef?

useRef stores a mutable value between renders without triggering a re-render when its current value changes.

It is also commonly used to reference DOM elements.

11.2 Example: Focus an input field

import { useRef } from 'react';

function Login() {

  const inputRef = useRef(null);

  function focusInput() {
    inputRef.current.focus();
  }

  return (
    <div>
      <input
        ref={inputRef}
        placeholder="Enter username"
      />

      <button onClick={focusInput}>
        Focus Input
      </button>
    </div>
  );
}

export default Login;

Explanation:

useRef(null) creates a reference.

ref={inputRef} connects the reference to the input element.

inputRef.current provides access to that DOM element.

Calling focus() places the cursor in the input.

11.3 Difference between useState and useRef

useState

useRef

Stores component state

Stores mutable reference

Updating state schedules a re-render

Updating ref.current does not schedule a re-render

Used for UI data

Used for DOM references and values that do not need rendering

12. useContext Hook

12.1 What is Context?

Context allows components to share data without manually passing props through every intermediate component.

Example use cases:

Logged-in user.

Theme.

Language preference.

Application-wide settings.

12.2 Problem: Prop drilling

Suppose the component structure is:

App
 |
 +---- Header
 |
 +---- Dashboard
         |
         +---- Profile

If App has user data and Profile needs it, the data may have to be passed through Dashboard even when Dashboard does not use it.

This is called prop drilling.

12.3 Solution: Context API

UserContext.jsx:

import { createContext } from 'react';

const UserContext = createContext();

export default UserContext;

App.jsx:

import UserContext from './UserContext';
import Profile from './Profile';

function App() {

  const user = "Akash";

  return (
    <UserContext.Provider value={user}>
      <Profile />
    </UserContext.Provider>
  );
}

export default App;

Profile.jsx:

import { useContext } from 'react';
import UserContext from './UserContext';

function Profile() {

  const user = useContext(UserContext);

  return <h2>Welcome {user}</h2>;
}

export default Profile;

Output:

Welcome Akash

The Profile component reads the shared value directly from context.

13. Props in React

13.1 What are props?

Props stands for properties.

Props are used to pass data from a parent component to a child component.

Example:

Parent Component
       |
       | name = "John"
       |
       v
Child Component
       |
       v
Display John

13.2 Features of props

One-way data flow.

Read-only for the receiving component.

Supports component reusability.

Supports different data types.

Allows components to receive callback functions.

13.3 Example 1: Passing a string

Greet.jsx:

function Greet(props) {

  return <h1>Hello {props.name}</h1>;

}

export default Greet;

App.jsx:

import Greet from './Greet';

function App() {

  return (
    <div>
      <Greet name="John" />
      <Greet name="Mary" />
      <Greet name="Rock" />
    </div>
  );

}

export default App;

Output:

Hello John
Hello Mary
Hello Rock

One component is reused with three different values.

13.4 Example 2: Destructuring props

function Employee({ name, department, salary }) {

  return (
    <div>
      <h2>{name}</h2>
      <p>{department}</p>
      <p>{salary}</p>
    </div>
  );

}

export default Employee;

App.jsx:

import Employee from './Employee';

function App() {

  return (
    <div>
      <Employee
        name="Tom"
        department="IT"
        salary={50000}
      />

      <Employee
        name="John"
        department="HR"
        salary={45000}
      />
    </div>
  );

}

export default App;

13.5 Passing an object as props

function Employee({ employee }) {

  return (
    <div>
      <h2>{employee.name}</h2>
      <p>{employee.department}</p>
    </div>
  );

}

export default Employee;

App.jsx:

import Employee from './Employee';

function App() {

  const emp = {
    name: "Tom",
    department: "IT"
  };

  return <Employee employee={emp} />;
}

export default App;

13.6 Props vs State

Props

State

Passed from parent to child

Managed by the component

Read-only to receiving component

Updated using a setter or state-management mechanism

Used for communication

Used for changing application data

Helps component reusability

Helps dynamic UI updates

Important: Props and state are not competing concepts. They work together.

14. ES6 Concepts Used in React

The presentation introduces several JavaScript ES6 features.

14.1 Arrow functions

Traditional function:

function add(a, b) {
  return a + b;
}

Arrow function:

const add = (a, b) => {
  return a + b;
};

Short form:

const add = (a, b) => a + b;

React example:

const Welcome = () => {
  return <h1>Welcome</h1>;
};

14.2 Template literals

Template literals use backticks.

const name = "John";

const message = `Welcome ${name}`;

14.3 Destructuring

Object destructuring:

const employee = {
  name: "Tom",
  salary: 50000
};

const { name, salary } = employee;

console.log(name);
console.log(salary);

Array destructuring:

const numbers = [10, 20];

const [first, second] = numbers;

React example:

const [count, setCount] = useState(0);

14.4 Spread operator

const employee = {
  name: "Tom",
  department: "IT"
};

const updatedEmployee = {
  ...employee,
  salary: 50000
};

Spread operator is commonly used to create updated arrays and objects without mutating the previous state.

15. Event Handling in React

15.1 What is event handling?

Event handling means responding to user actions.

Examples:

Button click.

Mouse movement.

Form submission.

Input change.

Keyboard event.

15.2 Steps

Define an event handler.

Attach it to a JSX element.

Write the logic that should execute when the event occurs.

15.3 HTML vs React event handling

HTML:

<button onclick="showMessage()">
  Click
</button>

React:

<button onClick={showMessage}>
  Click
</button>

Differences:

HTML

React

onclick

onClick

Often uses inline string handler syntax

Uses function references

Browser DOM event

React event system

15.4 Example 1: Click event

function App() {

  function showMessage() {
    alert("Button clicked");
  }

  return (
    <button onClick={showMessage}>
      Click Me
    </button>
  );
}

export default App;

Important: Use onClick={showMessage}, not onClick={showMessage()}. The latter invokes the function during rendering.

15.5 Example 2: Arrow function event handler

function App() {

  return (
    <button
      onClick={() => alert("Welcome to React")}
    >
      Click
    </button>
  );

}

export default App;

15.6 Example 3: Passing parameters

function App() {

  function greet(name) {
    alert("Welcome " + name);
  }

  return (
    <div>
      <button onClick={() => greet("Tom")}>
        Tom
      </button>

      <button onClick={() => greet("John")}>
        John
      </button>
    </div>
  );

}

export default App;

15.7 Example 4: Input change event

import { useState } from 'react';

function App() {

  const [name, setName] = useState("");

  function handleChange(event) {
    setName(event.target.value);
  }

  return (
    <div>
      <input
        type="text"
        value={name}
        onChange={handleChange}
      />

      <h2>Hello {name}</h2>
    </div>
  );
}

export default App;

15.8 Example 5: Form submit event

import { useState } from 'react';

function Login() {

  const [username, setUsername] = useState("");

  function handleSubmit(event) {

    event.preventDefault();

    alert("Welcome " + username);

  }

  return (
    <form onSubmit={handleSubmit}>

      <input
        value={username}
        onChange={(event) =>
          setUsername(event.target.value)
        }
        placeholder="Username"
      />

      <button type="submit">
        Login
      </button>

    </form>
  );
}

export default Login;

event.preventDefault() prevents the browser's default form submission behavior.

15.9 React Synthetic Events

React provides a consistent event interface across supported browsers.

The event object provides information such as:

Event type.

Target element.

Current target.

Keyboard or mouse event details.

Example:

function App() {

  function handleClick(event) {
    console.log(event.type);
    console.log(event.target);
  }

  return (
    <button onClick={handleClick}>
      Click
    </button>
  );
}

export default App;

16. Conditional Rendering

16.1 What is conditional rendering?

Conditional rendering means displaying different UI elements based on a condition.

Real-world example:

In a banking application:

If the customer is logged in, display Account Dashboard.

Otherwise, display Login Page.

16.2 Method 1: if/else

import { useState } from 'react';

function UserGreeting() {

  const [isLoggedIn] = useState(false);

  if (isLoggedIn) {
    return <h1>Welcome John</h1>;
  } else {
    return <h1>Welcome Guest</h1>;
  }

}

export default UserGreeting;

16.3 Method 2: Element variables

import { useState } from 'react';

function UserGreeting() {

  const [isLoggedIn] = useState(true);

  let message;

  if (isLoggedIn) {
    message = <h1>Welcome John</h1>;
  } else {
    message = <h1>Welcome Guest</h1>;
  }

  return message;
}

export default UserGreeting;

16.4 Method 3: Ternary operator

Syntax:

condition ? trueValue : falseValue

React example:

import { useState } from 'react';

function UserGreeting() {

  const [isLoggedIn, setIsLoggedIn] = useState(false);

  return (
    <div>
      {
        isLoggedIn
          ? <h1>Welcome John</h1>
          : <h1>Welcome Guest</h1>
      }

      <button onClick={() => setIsLoggedIn(!isLoggedIn)}>
        Toggle Login
      </button>
    </div>
  );
}

export default UserGreeting;

16.5 Method 4: Short-circuit operator

The && operator renders the right-hand expression when the condition is truthy.

function UserGreeting() {

  const isLoggedIn = true;

  return (
    <div>
      {isLoggedIn && <h1>Welcome John</h1>}
    </div>
  );

}

export default UserGreeting;

Important: Avoid directly using a number as the left side when you do not want that number rendered. For example, {count && <p>...</p>} can render 0 when count is zero. Use {count > 0 && <p>...</p>} instead.

17. Assisted Practice – React Components

Problem statement

Create a React application using Vite.

Requirements:

Create a Header component.

Create an Employee component.

Create a Footer component.

Import and use all components inside App.jsx.

Run and verify the application.

Expected output:

Employee Management System

Employee Name: Tom
Department: IT

Copyright 2026

Suggested duration: 15 minutes.

18. Assisted Practice – Event Handling

Problem statement

Create a React application that demonstrates event handling.

Requirements:

Create a button.

Handle the click event.

Display a message when the button is clicked.

Add an input field.

Display the entered text dynamically.

Expected outcome: Students understand event handling and dynamic UI updates.

Suggested duration: 15 minutes.

19. Assisted Practice – Props and State

Problem statement

Develop an Employee application using React props and state.

Requirements:

Create an Employee component.

Pass employee name, department and salary using props.

Display employee information.

Use useState to manage salary.

Add a button to increase salary.

Display the updated salary.

Expected outcome:

Understand parent-child communication.

Understand props.

Understand state.

Understand how state updates refresh the UI.

Suggested duration: 15 minutes.

20. Assisted Practice – Conditional Rendering

Problem statement

Create a React application that displays different content based on login status.

Requirements:

Create a LoginStatus component.

Maintain login status using useState.

Display Welcome Guest when logged out.

Display Welcome User when logged in.

Add a button to toggle login status.

Suggested duration: 15 minutes.

21. Final Mini Project – React Note-Taking Application

Project objective

Develop a simple React Note-Taking application that allows users to add and delete notes dynamically.

This project combines the main concepts covered in the lesson:

React components.

JSX.

Props.

State.

Event handling.

Conditional rendering.

21.1 Functional requirements

Display the application heading.

Provide an input field to enter a note.

Add a note using an Add button.

Display all notes.

Delete individual notes.

Display a message when there are no notes.

21.2 Suggested component structure

src/
 |
 +---- components/
 |       |
 |       +---- NoteForm.jsx
 |       +---- NoteList.jsx
 |       +---- NoteItem.jsx
 |
 +---- App.jsx
 +---- main.jsx

21.3 App.jsx

import { useState } from 'react';
import NoteForm from './components/NoteForm';
import NoteList from './components/NoteList';

function App() {

  const [notes, setNotes] = useState([]);

  function addNote(text) {

    const newNote = {
      id: Date.now(),
      text: text
    };

    setNotes(previous => [...previous, newNote]);
  }

  function deleteNote(id) {

    setNotes(previous =>
      previous.filter(note => note.id !== id)
    );

  }

  return (
    <div>
      <h1>My Note-Taking App</h1>

      <NoteForm onAddNote={addNote} />

      <NoteList
        notes={notes}
        onDeleteNote={deleteNote}
      />

    </div>
  );
}

export default App;

21.4 NoteForm.jsx

import { useState } from 'react';

function NoteForm({ onAddNote }) {

  const [text, setText] = useState("");

  function handleSubmit(event) {

    event.preventDefault();

    if (text.trim() === "") {
      return;
    }

    onAddNote(text.trim());

    setText("");
  }

  return (
    <form onSubmit={handleSubmit}>

      <input
        type="text"
        value={text}
        onChange={event => setText(event.target.value)}
        placeholder="Enter your note"
      />

      <button type="submit">
        Add Note
      </button>

    </form>
  );
}

export default NoteForm;

21.5 NoteList.jsx

import NoteItem from './NoteItem';

function NoteList({ notes, onDeleteNote }) {

  if (notes.length === 0) {
    return <p>No notes available</p>;
  }

  return (
    <div>
      {notes.map(note => (
        <NoteItem
          key={note.id}
          note={note}
          onDelete={onDeleteNote}
        />
      ))}
    </div>
  );
}

export default NoteList;

21.6 NoteItem.jsx

function NoteItem({ note, onDelete }) {

  return (
    <div>
      <span>{note.text}</span>

      <button onClick={() => onDelete(note.id)}>
        Delete
      </button>
    </div>
  );
}

export default NoteItem;

21.7 Application execution flow

User enters note
       |
       v
    NoteForm
       |
       | Calls onAddNote()
       v
      App
       |
       | Updates notes using useState
       v
    NoteList
       |
       | Renders each note
       v
    NoteItem
       |
       | Delete button
       v
    App removes the selected note
       |
       v
    Updated UI

    