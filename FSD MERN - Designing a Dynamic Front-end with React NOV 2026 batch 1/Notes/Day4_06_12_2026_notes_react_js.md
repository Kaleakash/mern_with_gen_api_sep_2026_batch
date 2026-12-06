The spread operator copies the existing employee properties and updates only the salary.



useState with Array variables (type of primitive array)

npm create vite@latest react-use-state-with-array-values 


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