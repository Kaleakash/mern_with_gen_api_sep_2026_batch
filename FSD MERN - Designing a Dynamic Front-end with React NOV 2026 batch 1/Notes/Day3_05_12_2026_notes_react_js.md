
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


The spread operator copies the existing employee properties and updates only the salary.
4.7 Example 5: useState with Array
Requirement: Add new employees dynamically.

EmployeeList.jsx
import { useState } from 'react';

function EmployeeList() {

    const [employees, setEmployees] = useState([
        "Tom",
        "John"
    ]);

    function addEmployee() {

        setEmployees([
            ...employees,
            "David"
        ]);

    }

    return (
        <div>

            <h2>Employee List</h2>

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


Output initially:
Employee List

Tom
John

[Add Employee]


After clicking:
Employee List

Tom
John
David


Trainer note: In production applications, use stable unique employee IDs as React keys instead of array indexes.
4.8 Important: Direct Assignment vs State Update
Normal JavaScript variable:
let count = 0;

count = count + 1;


React state:
const [count, setCount] = useState(0);

setCount(count + 1);


Why use setCount()?

Because React needs to know that state has changed so it can update the UI.

For state updates that depend on the previous value, prefer the functional updater:
setCount(previousCount => previousCount + 1);



5. Event Handling in React
5.1 What is Event Handling?
Event handling means responding to user actions in an application.

In React, we attach event handlers to JSX elements to execute JavaScript functions when users interact with the application.

Real-time examples:
- Clicking a Login button.
- Clicking a Submit button.
- Entering text in an input field.
- Selecting a dropdown value.
- Submitting an employee registration form.
- Moving the mouse over a button.
5.2 Common React Events
Event	Purpose
onClick	Button click
onChange	Input value changes
onSubmit	Form submission
onMouseOver	Mouse moves over an element
onMouseOut	Mouse leaves an element
onKeyDown	Keyboard key pressed
onFocus	Input receives focus
onBlur	Input loses focus

5.3 HTML vs React Event Handling
HTML:
<button onclick="showMessage()">
    Click Me
</button>


React:
<button onClick={showMessage}>
    Click Me
</button>


Differences
HTML	React
onclick	onClick
onsubmit	onSubmit
onchange	onChange
Often uses inline string handlers	Uses JavaScript function references
Uses browser DOM event attributes	Uses React event props

5.4 Example 1: Button Click Event
App.jsx
function App() {

    function showMessage() {

        alert("Welcome to React");

    }

    return (
        <div>

            <button onClick={showMessage}>
                Click Me
            </button>

        </div>
    );

}

export default App;


Output:

When the user clicks the button, an alert displays:
Welcome to React


Important:

Correct:
<button onClick={showMessage}>


Incorrect:
<button onClick={showMessage()}>


The first passes a function reference. The second executes the function while rendering.
5.5 Example 2: Event Handler with Parameters
Requirement: Display a welcome message for different employees.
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


When the user clicks Tom:
Welcome Tom


When the user clicks John:
Welcome John


5.6 Example 3: Input Change Event
Requirement: Display the entered employee name dynamically.
import { useState } from 'react';

function App() {

    const [name, setName] = useState("");

    function handleChange(event) {

        setName(event.target.value);

    }

    return (
        <div>

            <h2>Employee Registration</h2>

            <input
                type="text"
                value={name}
                onChange={handleChange}
                placeholder="Enter Employee Name"
            />

            <h3>Employee Name: {name}</h3>

        </div>
    );

}

export default App;


Explanation
- onChange executes whenever the input value changes.
- event contains information about the event.
- event.target refers to the input element.
- event.target.value retrieves the entered value.
- setName() updates React state.
Output:

When the user enters Tom:
Employee Registration

Employee Name: Tom


5.7 Example 4: Event Object
React provides an event object containing information about the event.
function App() {

    function handleClick(event) {

        console.log(event.type);

        console.log(event.target);

    }

    return (
        <button onClick={handleClick}>
            Click Me
        </button>
    );

}

export default App;


Possible console output:
click

<button>Click Me</button>


Trainer explanation: The event object helps us identify what happened and which element generated the event.

6. Forms in React
6.1 What is a Form?
A form is a user interface element used to collect information from users.

In real-world applications, forms are used for:
- Login.
- Employee registration.
- Customer registration.
- Product creation.
- Feedback submission.
- Online shopping checkout.
Example: Employee Registration Form








fillout.com


Typical fields:
- Employee Name
- Email
- Department
- Salary
- Submit Button
6.2 How do Forms Work in React?
In React, form input values are commonly maintained using state.

The typical execution flow is:
       User Opens Form
              |
              v
       Enters Information
              |
              v
       onChange Event
              |
              v
       Update useState
              |
              v
       User Clicks Submit
              |
              v
       onSubmit Event
              |
              v
       Validate Input
              |
              v
       Process Form Data


6.3 Controlled Components
What is a Controlled Component?
A controlled component is an input element whose value is controlled by React state.

Example:
const [name, setName] = useState("");

<input
    value={name}
    onChange={(event) => setName(event.target.value)}
/>


Here:
- React state maintains the input value.
- value displays the current state.
- onChange updates the state.
This is the commonly recommended approach for React forms.
6.4 Example 1: Simple Login Form
Requirement:

Create a login form with username and password.

Login.jsx
import { useState } from 'react';

function Login() {

    const [username, setUsername] = useState("");

    const [password, setPassword] = useState("");

    function handleSubmit(event) {

        event.preventDefault();

        alert("Welcome " + username);

    }

    return (
        <div>

            <h2>Login Form</h2>

            <form onSubmit={handleSubmit}>

                <input
                    type="text"
                    placeholder="Enter Username"
                    value={username}
                    onChange={(event) =>
                        setUsername(event.target.value)
                    }
                />

                <br /><br />

                <input
                    type="password"
                    placeholder="Enter Password"
                    value={password}
                    onChange={(event) =>
                        setPassword(event.target.value)
                    }
                />

                <br /><br />

                <button type="submit">
                    Login
                </button>

            </form>

        </div>
    );

}

export default Login;


Explanation
Code	Explanation
useState	Maintains input values
value	Connects input with state
onChange	Updates state
form	Defines the form
onSubmit	Handles form submission
preventDefault()	Prevents normal browser form submission
type="submit"	Submits the form

Important: event.preventDefault() prevents the browser from performing its default form submission and page reload.
6.5 Example 2: Employee Registration Form
This is a practical example combining:
- Components.
- useState.
- Event handling.
- Controlled inputs.
- Form submission.
- Conditional rendering.
Requirement: Create an Employee Registration Form and display the submitted employee information.

EmployeeForm.jsx
import { useState } from 'react';

function EmployeeForm() {

    const [employee, setEmployee] = useState({

        name: "",
        email: "",
        department: "",
        salary: ""

    });

    const [submittedEmployee, setSubmittedEmployee] = useState(null);

    function handleChange(event) {

        const { name, value } = event.target;

        setEmployee({

            ...employee,
            [name]: value

        });

    }

    function handleSubmit(event) {

        event.preventDefault();

        if (
            !employee.name.trim() ||
            !employee.email.trim() ||
            !employee.department ||
            !employee.salary
        ) {

            alert("Please enter all employee details");

            return;

        }

        setSubmittedEmployee(employee);

        alert("Employee Registered Successfully");

    }

    return (
        <div>

            <h2>Employee Registration</h2>

            <form onSubmit={handleSubmit}>

                <input
                    type="text"
                    name="name"
                    placeholder="Employee Name"
                    value={employee.name}
                    onChange={handleChange}
                />

                <br /><br />

                <input
                    type="email"
                    name="email"
                    placeholder="Email"
                    value={employee.email}
                    onChange={handleChange}
                />

                <br /><br />

                <select
                    name="department"
                    value={employee.department}
                    onChange={handleChange}
                >

                    <option value="">Select Department</option>

                    <option value="IT">IT</option>

                    <option value="HR">HR</option>

                    <option value="Finance">Finance</option>

                </select>

                <br /><br />

                <input
                    type="number"
                    name="salary"
                    placeholder="Salary"
                    value={employee.salary}
                    onChange={handleChange}
                />

                <br /><br />

                <button type="submit">
                    Register Employee
                </button>

            </form>

            {submittedEmployee && (

                <div>

                    <h3>Employee Details</h3>

                    <p>Name: {submittedEmployee.name}</p>

                    <p>Email: {submittedEmployee.email}</p>

                    <p>Department: {submittedEmployee.department}</p>

                    <p>Salary: {submittedEmployee.salary}</p>

                </div>

            )}

        </div>
    );

}

export default EmployeeForm;


Important code explanation
1. Managing multiple input values
const [employee, setEmployee] = useState({

    name: "",
    email: "",
    department: "",
    salary: ""

});


An object stores all employee information.

2. Handling input changes
function handleChange(event) {

    const { name, value } = event.target;

    setEmployee({

        ...employee,
        [name]: value

    });

}


Here:
- name identifies which field changed.
- value contains the new input.
- Spread operator preserves the remaining fields.
- [name] dynamically updates the appropriate property.
For example:
name = "name"
value = "Tom"


The employee object gets updated:
{
    name: "Tom",
    email: "",
    department: "",
    salary: ""
}


3. Handling form submission
function handleSubmit(event) {

    event.preventDefault();

    setSubmittedEmployee(employee);

}


The submitted employee information is stored in another state variable and displayed on the screen.

Expected Output:
Employee Registration

Employee Name: Tom
Email: tom@gmail.com
Department: IT
Salary: 50000

[Register Employee]


Employee Details

Name: Tom
Email: tom@gmail.com
Department: IT
Salary: 50000



7. Types of Forms in React
For fresher-level understanding, introduce these two approaches.
Controlled Forms	Uncontrolled Forms
Values maintained using React state	Values maintained by DOM
Uses useState	Commonly uses useRef
Uses value and onChange	Uses defaultValue and refs
Easy to validate dynamically	Useful for simple form interactions

Controlled Form Example
const [name, setName] = useState("");

<input
    value={name}
    onChange={(e) => setName(e.target.value)}
/>


Uncontrolled Form Example
import { useRef } from 'react';

function App() {

    const nameRef = useRef(null);

    function handleSubmit(event) {

        event.preventDefault();

        alert(nameRef.current.value);

    }

    return (
        <form onSubmit={handleSubmit}>

            <input
                ref={nameRef}
                defaultValue="Tom"
            />

            <button type="submit">
                Submit
            </button>

        </form>
    );

}

export default App;


Trainer explanation: In modern React applications, controlled components are commonly used when we need validation, dynamic updates and complete control over form values.

8. Complete React Application – Employee Registration
Now combine all the concepts into one small application.
8.1 Project Structure
employee-management/
    |
    +--- src/
          |
          +--- components/
          |      |
          |      +--- Header.jsx
          |      +--- EmployeeForm.jsx
          |      +--- Footer.jsx
          |
          +--- App.jsx
          +--- main.jsx


8.2 Header.jsx
function Header() {

    return (
        <h1>Employee Management System</h1>
    );

}

export default Header;


8.3 Footer.jsx
function Footer() {

    return (
        <p>Copyright 2026 - React Training</p>
    );

}

export default Footer;


8.4 App.jsx
import Header from './components/Header';
import EmployeeForm from './components/EmployeeForm';
import Footer from './components/Footer';

function App() {

    return (
        <div>

            <Header />

            <EmployeeForm />

            <Footer />

        </div>
    );

}

export default App;


8.5 main.jsx
import React from 'react';

import ReactDOM from 'react-dom/client';

import App from './App';

ReactDOM.createRoot(
    document.getElementById('root')
).render(

    <React.StrictMode>
        <App />
    </React.StrictMode>

);


Application execution flow:
             main.jsx
                |
                v
              App
                |
        +-------+-------+
        |       |       |
      Header EmployeeForm Footer
                |
                v
             useState
                |
                v
            onChange
                |
                v
           Form Submit
                |
                v
          Display Employee