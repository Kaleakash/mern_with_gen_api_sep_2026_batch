
npm create vite@latest react-use-state-example 
 

1. Introduction to React Components
1.1 What is a Component?
A component is a small, independent and reusable piece of a user interface (UI).

In React, we divide a large application into multiple small components 
instead of writing the entire application in one place.

Real-time example: Employee Management Application

Consider an Employee Management System.

It may contain:
- Header – Displays application name.
- Navigation – Displays menu options.
- EmployeeList – Displays all employees.
- Employee – Displays individual employee details.
- Footer – Displays copyright information.








dev.to


1.2 Why do we need components?

Imagine developing an employee management application with 50 different screens.

If we write all the HTML and JavaScript in a single file, 
the application becomes difficult to maintain.

React solves this problem through components.

Benefits:
1. Reusability – Write once and reuse multiple times.
2. Maintainability – Easy to update individual components.
3. Separation of responsibilities – Each component has a specific responsibility.
4. Readability – Application code becomes easier to understand.
5. Testing – Individual components can be tested independently.
6. Collaboration – Multiple developers can work on different components.

1.3 Component Architecture
Example:
              App
               |
      +--------+--------+
      |        |        |
    Header  EmployeeList Footer
               |
          +----+----+
          |         |
      Employee   Employee
          |         |
       Details   Details



2. Types of React Components
React supports two commonly discussed component styles:
1. Functional Components
2. Class Components




2.1 Functional Components
What is a Functional Component?
A functional component is a normal JavaScript function that returns React elements, generally written using JSX.

It is the preferred approach for developing modern React applications.
Example 1: Simple Functional Component
Create a file named Welcome.jsx.
function Welcome() {

    return (
        <div>
            <h1>Welcome to React Training</h1>
            <p>Learning React Components</p>
        </div>
    );

}

export default Welcome;


Explanation
Code	Explanation
function Welcome()	Defines a JavaScript function
return	Returns UI elements
JSX	Describes the UI
export default	Makes the component available to other files

How to use the component?
App.jsx
import Welcome from './Welcome';

function App() {

    return (
        <div>
            <Welcome />
        </div>
    );

}

export default App;


Output:
Welcome to React Training

Learning React Components


Important points
- Component names should start with an uppercase letter.
- A functional component returns JSX.
- We can reuse the same component multiple times.
- Functional components support React Hooks.

2.2 Example 2: Functional Component with JavaScript Variables

Employee.jsx
function Employee() {

    const name = "Tom";
    const department = "IT";
    const salary = 50000;

    return (
        <div>
            <h2>Employee Details</h2>

            <p>Name: {name}</p>
            <p>Department: {department}</p>
            <p>Salary: {salary}</p>
        </div>
    );

}

export default Employee;


Output:
Employee Details

Name: Tom
Department: IT
Salary: 50000


Trainer explanation:

The curly braces {} allow us to use JavaScript expressions inside JSX.
2.3 Class Components
What is a Class Component?
A class component is a React component created using an ES6 JavaScript class that extends React.Component.

Class components use a render() method to return JSX.

Class components were widely used in older React applications.
Example: Class Component
Welcome.jsx
import React from 'react';

class Welcome extends React.Component {

    render() {

        return (
            <div>
                <h1>Welcome to React</h1>
                <p>Learning Class Components</p>
            </div>
        );

    }

}

export default Welcome;


Explanation
Code	Explanation
class Welcome	Defines a JavaScript class
extends React.Component	Inherits React component functionality
render()	Returns the UI
return	Returns JSX
export default	Exports the component

How to use it?
App.jsx
import Welcome from './Welcome';

function App() {

    return (
        <div>
            <Welcome />
        </div>
    );

}

export default App;


2.4 Functional Component vs Class Component
Functional Component	Class Component
JavaScript function	ES6 JavaScript class
Returns JSX	Uses render()
Uses Hooks	Uses state and lifecycle methods
Does not use this for component state	Uses this
Less boilerplate code	More boilerplate code
Preferred in modern React	Common in older applications

Important: For new React development, prefer functional components and Hooks. However, understanding class components is useful when maintaining older React applications.
2.5 Class Component with State
Before learning Hooks, let's understand how state was managed in class components.

Counter.jsx
import React from 'react';

class Counter extends React.Component {

    constructor(props) {

        super(props);

        this.state = {
            count: 0
        };

    }

    increment = () => {

        this.setState({
            count: this.state.count + 1
        });

    };

    render() {

        return (
            <div>

                <h2>Counter: {this.state.count}</h2>

                <button onClick={this.increment}>
                    Increment
                </button>

            </div>
        );

    }

}

export default Counter;


Explanation
1. constructor() initializes the component state.
2. super(props) calls the parent class constructor.
3. this.state stores component data.
4. this.setState() updates the state.
5. render() displays the updated UI.
Trainer explanation:

Ask participants to compare how we manage state in a class component and how we manage state using useState in a functional component.

React JS provided two types of variables inside a component 
1. state : state is use to describe the component behaviour. 
           state variable is local to that component. 
           state variable value can be change. 
           (it is also known as mutable variable)
2. props : props is use to share the data between one component to another component. 
            props can't be change(props is known as immutable property).


in React JS component mainly divided into 2 types. 
1. state less component 
2. state full component. 

Old version(before react 16.x) function style component is known as state less. 
From react 16.x onward with help of rect hook we can create state variable. 

3. React Hooks
3.1 What are Hooks?
Hooks are special functions provided by React that allow functional 
components to use React features such as state, context, references and effects.

Before Hooks were introduced, state and lifecycle functionality 
were primarily handled using class components.

Hooks allow us to use these features inside functional components.
Why do we need Hooks?
Consider a counter application.

We want to:
1. Display the counter value.
2. Increment the counter.
3. Decrement the counter.
4. Automatically update the UI.
Hooks help us implement this functionality in functional components.

in React JS all hooks start with pre-fix use followed by hook name. 

3.2 Commonly Used React Hooks
Hook	    Purpose	Example

useState	Manages component state	Counter
useEffect	Synchronizes with external systems	REST API calls
useRef	    Stores references and accesses DOM elements	Input focus
useContext	Shares data between components	Login user details






3.3 Rules of Hooks
1. Hooks must be called inside functional components or custom Hooks.
2. Hooks must be called at the top level.
3. Do not call Hooks inside loops.
4. Do not call Hooks inside conditional statements.
5. Use the use prefix for React Hooks and custom Hooks.
Example of incorrect usage:
function App() {

    if (true) {

        const [count, setCount] = useState(0);

    }

    return <h1>Hello</h1>;

}


The Hook should not be placed inside the condition.

Correct approach:
function App() {

    const [count, setCount] = useState(0);

    return <h1>{count}</h1>;

}



4. useState Hook

4.1 What is State?
State is data maintained by a React component that can change over time.

When the state changes, React schedules a re-render to update the UI.

Real-time examples:
- Counter value.
- Login status.
- Employee information.
- Shopping cart items.
- Form input values.
- Product quantity.

4.2 useState Syntax

syntax 
let/const [variableName,setFunctionName]=useState(initialValue)

const [state, setState] = useState(initialValue);


Explanation
Term	Meaning
state	Current value
setState	Function used to update state
initialValue	Initial state value
useState	React Hook

We need to import useState from React.
import { useState } from 'react';


4.3 Example 1: Counter Application
Requirement: Create an application that increments and decrements a counter.

Counter.jsx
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

            <h2>Counter: {count}</h2>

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


Execution flow
       Component Loads
              |
              v
      count = 0
              |
              v
       Display Counter
              |
              v
      User Clicks Button
              |
              v
      setCount(count + 1)
              |
              v
       React Re-renders
              |
              v
       Updated Counter


Output:
Counter: 0

[Increment] [Decrement]


After clicking Increment:
Counter: 1


4.4 Example 2: useState with String
Requirement: Change a welcome message when the user clicks a button.

Message.jsx
import { useState } from 'react';

function Message() {

    const [message, setMessage] = useState("Hello");

    function changeMessage() {

        setMessage("Welcome to React Training");

    }

    return (
        <div>

            <h2>{message}</h2>

            <button onClick={changeMessage}>
                Change Message
            </button>

        </div>
    );

}

export default Message;


Output:

Initially:
Hello


After clicking:
Welcome to React Training


4.5 Example 3: useState with Boolean
Requirement: Display login status.

LoginStatus.jsx
import { useState } from 'react';

function LoginStatus() {

    const [isLoggedIn, setIsLoggedIn] = useState(false);

    function toggleLogin() {

        setIsLoggedIn(!isLoggedIn);

    }

    return (
        <div>

            <h2>
                {isLoggedIn ? "Welcome User" : "Please Login"}
            </h2>

            <button onClick={toggleLogin}>
                Toggle Login
            </button>

        </div>
    );

}

export default LoginStatus;


Output:

Initially:
Please Login


After clicking:
Welcome User


Here we use the ternary operator to display different content.
4.6 Example 4: useState with Object
Requirement: Maintain employee details and update the employee salary.

Employee.jsx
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

            <h2>Employee Details</h2>

            <p>Name: {employee.name}</p>

            <p>Department: {employee.department}</p>

            <p>Salary: {employee.salary}</p>

            <button onClick={updateSalary}>
                Update Salary
            </button>

        </div>
    );

}

export default Employee;


Important concept: Spread Operator
setEmployee({
    ...employee,
    salary: 60000
});


