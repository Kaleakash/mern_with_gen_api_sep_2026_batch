# React.js Props and Context API

## 1. Learning Objectives

After completing this topic, learners should be able to:

-   Explain what props are in React.
-   Pass data from a parent component to a child component.
-   Use props with strings, numbers, booleans, arrays, and objects.
-   Pass functions as props and communicate from child to parent.
-   Build a meaningful product-card example using props.
-   Identify the limitations of props (prop drilling).
-   Explain why React Context API is useful.
-   Create and consume a Context using `createContext` and `useContext`.

------------------------------------------------------------------------

## 2. What are Props in React?

**Props** (short for *properties*) are inputs passed from one React
component to another component.

Props allow a parent component to share data with its child component.
The child receives the values and uses them to display UI or perform a
task.

### Real-world analogy

Think about a college:

-   The college office maintains student information.
-   It passes a student's name, roll number, and course to a student
    ID-card component.
-   The ID-card component displays the information it receives.

The ID-card component does not need to create or own that information.
It receives it through props.

### Key points

1.  Props are used to pass data from parent to child.
2.  Props can contain strings, numbers, booleans, arrays, objects, and
    functions.
3.  Props are read-only. A child component should not modify the props
    it receives.
4.  When a parent passes updated props, React can render the child again
    with the new values.
5.  Props help make components reusable.

### Basic data flow

``` text
Parent Component
      |
      | passes props
      v
Child Component
      |
      v
Displays the received data
```

------------------------------------------------------------------------

## 3. Create a React Project Using Vite

If you already have a React Vite project, continue to the next section.

### Step 1: Create the project

``` bash
npm create vite@latest props-simple-example 

npm create vite@latest props-context-demo
```

Choose:

-   Framework: React
-   Variant: JavaScript

### Step 2: Move into the project folder

``` bash
cd props-context-demo
```

### Step 3: Install dependencies

``` bash
npm install
```

### Step 4: Start the development server

``` bash
npm run dev
```

Open the local URL shown in the terminal, usually
`http://localhost:5173`.

------------------------------------------------------------------------

## 4. Simple Example: Passing a Name Using Props

### Parent component: `App.jsx`

``` jsx
import Welcome from "./Welcome";

function App() {
  return (
    <div>
      <h1>Props Example</h1>
      <Welcome name="Rahul" />
      <Welcome name="Priya" />
      <Welcome name="Amit" />
    </div>
  );
}

export default App;
```

### Child component: `Welcome.jsx`

``` jsx
function Welcome(props) {
  return <h2>Welcome, {props.name}!</h2>;
}

export default Welcome;
```

### Expected output

``` text
Props Example
Welcome, Rahul!
Welcome, Priya!
Welcome, Amit!
```

### Explanation

-   `App` is the parent component.
-   `Welcome` is the child component.
-   `name="Rahul"` passes a string value to the child.
-   React makes that value available through the `props` parameter.
-   `props.name` reads the received value.

**Trainer note:** Render the same `Welcome` component three times with
different names. Ask learners why three separate component
implementations are unnecessary. The answer is component reusability
through props.

------------------------------------------------------------------------

## 5. Destructuring Props

Instead of writing `props.name`, we can use JavaScript object
destructuring.

### `Welcome.jsx`

``` jsx
function Welcome({ name }) {
  return <h2>Welcome, {name}!</h2>;
}

export default Welcome;
```

Both approaches work. Destructuring is commonly used because it makes
the component code shorter and easier to read.

------------------------------------------------------------------------

## 6. Passing Multiple Props

A component can receive multiple values.

### Parent component: `App.jsx`

``` jsx
import Student from "./Student";

function App() {
  return (
    <div>
      <h1>Student Details</h1>

      <Student
        name="Rahul"
        rollNo={101}
        course="React JS"
        isActive={true}
      />

      <Student
        name="Priya"
        rollNo={102}
        course="Python"
        isActive={false}
      />
    </div>
  );
}

export default App;
```

### Child component: `Student.jsx`

``` jsx
function Student({ name, rollNo, course, isActive }) {
  return (
    <div>
      <h2>{name}</h2>
      <p>Roll Number: {rollNo}</p>
      <p>Course: {course}</p>
      <p>Status: {isActive ? "Active" : "Inactive"}</p>
      <hr />
    </div>
  );
}

export default Student;
```

### Explanation

  Prop         Value type   Example
  ------------ ------------ --------------
  `name`       String       `"Rahul"`
  `rollNo`     Number       `{101}`
  `course`     String       `"React JS"`
  `isActive`   Boolean      `{true}`

**Important:** Use curly braces to pass JavaScript expressions such as
numbers, booleans, arrays, objects, and variables. Quoted JSX attributes
such as `name="Rahul"` pass strings.

------------------------------------------------------------------------

## 7. Passing an Array as Props

### Parent component: `App.jsx`

``` jsx
import Skills from "./Skills";

function App() {
  const skills = ["HTML", "CSS", "JavaScript", "React"];

  return (
    <div>
      <h1>Technical Skills</h1>
      <Skills skills={skills} />
    </div>
  );
}

export default App;
```

### Child component: `Skills.jsx`

``` jsx
function Skills({ skills }) {
  return (
    <div>
      <h2>Skills List</h2>

      <ul>
        {skills.map((skill, index) => (
          <li key={index}>{skill}</li>
        ))}
      </ul>
    </div>
  );
}

export default Skills;
```

### Expected output

-   HTML
-   CSS
-   JavaScript
-   React

### Explanation

1.  The parent creates an array called `skills`.
2.  The parent passes it using `skills={skills}`.
3.  The child receives the array through props.
4.  The child uses `map()` to display each skill.

------------------------------------------------------------------------

## 8. Passing an Object as Props

### Parent component: `App.jsx`

``` jsx
import Employee from "./Employee";

function App() {
  const employee = {
    id: 501,
    name: "Ananya",
    department: "Engineering",
    salary: 65000
  };

  return (
    <div>
      <Employee employee={employee} />
    </div>
  );
}

export default App;
```

### Child component: `Employee.jsx`

``` jsx
function Employee({ employee }) {
  return (
    <div>
      <h2>Employee Details</h2>
      <p>ID: {employee.id}</p>
      <p>Name: {employee.name}</p>
      <p>Department: {employee.department}</p>
      <p>Salary: ₹{employee.salary}</p>
    </div>
  );
}

export default Employee;
```

### Explanation

An object is useful when related values belong together. Instead of
passing four independent props, the parent can pass one employee object.

------------------------------------------------------------------------

## 9. Real-Time Example: Product Listing Using Props

### Business requirement

Imagine an e-commerce application. The application needs to display
multiple products. Each product has:

-   Product name
-   Price
-   Category
-   Availability

We should create one reusable `ProductCard` component and pass different
product data to it.

### Suggested project structure

``` text
src/
├── components/
│   └── ProductCard.jsx
├── App.jsx
└── main.jsx
```

### Step 1: Create `ProductCard.jsx`

``` jsx
function ProductCard({ product }) {
  return (
    <div className="product-card">
      <h2>{product.name}</h2>
      <p>Category: {product.category}</p>
      <p>Price: ₹{product.price}</p>

      <p>
        Status: {product.inStock ? "Available" : "Out of Stock"}
      </p>

      <button disabled={!product.inStock}>
        {product.inStock ? "Add to Cart" : "Unavailable"}
      </button>
    </div>
  );
}

export default ProductCard;
```

### Step 2: Update `App.jsx`

``` jsx
import ProductCard from "./components/ProductCard";

function App() {
  const products = [
    {
      id: 1,
      name: "Laptop",
      category: "Electronics",
      price: 55000,
      inStock: true
    },
    {
      id: 2,
      name: "Keyboard",
      category: "Accessories",
      price: 1500,
      inStock: true
    },
    {
      id: 3,
      name: "Monitor",
      category: "Electronics",
      price: 12000,
      inStock: false
    }
  ];

  return (
    <div>
      <h1>Online Product Store</h1>

      <div className="product-list">
        {products.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </div>
  );
}

export default App;
```

### Step 3: Add basic CSS in `App.css`

``` css
.product-list {
  display: flex;
  flex-wrap: wrap;
  gap: 16px;
}

.product-card {
  width: 220px;
  padding: 16px;
  border: 1px solid #cccccc;
  border-radius: 8px;
}

.product-card button {
  padding: 8px 12px;
  cursor: pointer;
}
```

Import the CSS in `App.jsx`:

``` jsx
import "./App.css";
```

### How this example works

1.  The parent component stores the product data in an array.
2.  `map()` loops through the products.
3.  For every product, React creates a `ProductCard`.
4.  The current product object is passed through the `product` prop.
5.  The child displays the received product details.
6.  The same component works for every product.

### Why is this useful?

If the application has 100 products, we do not need to write 100
product-card components. We create one reusable component and pass
different product objects.

**Real-world applications:** Product catalogues, employee directories,
student lists, order summaries, dashboards, and search results.

------------------------------------------------------------------------

## 10. Can a Child Component Send Data to a Parent?

Props normally pass data from parent to child. However, a parent can
pass a function as a prop. The child can call that function to notify
the parent.

### Example: Child sends a selected product to parent

#### `App.jsx`

``` jsx
import ProductSelector from "./ProductSelector";
import { useState } from "react";

function App() {
  const [selectedProduct, setSelectedProduct] = useState("");

  function handleProductSelect(productName) {
    setSelectedProduct(productName);
  }

  return (
    <div>
      <h1>Product Selection</h1>

      <ProductSelector onSelect={handleProductSelect} />

      <h2>Selected Product: {selectedProduct}</h2>
    </div>
  );
}

export default App;
```

#### `ProductSelector.jsx`

``` jsx
function ProductSelector({ onSelect }) {
  return (
    <div>
      <button onClick={() => onSelect("Laptop")}>
        Select Laptop
      </button>

      <button onClick={() => onSelect("Mobile")}>
        Select Mobile
      </button>
    </div>
  );
}

export default ProductSelector;
```

### Explanation

1.  The parent defines `handleProductSelect`.
2.  The parent passes the function to the child using `onSelect`.
3.  The child calls `onSelect("Laptop")` when the button is clicked.
4.  The parent's function receives the selected product name.
5.  The parent updates its state.
6.  React renders the updated selected product.

**Important concept:** The function is defined in the parent, but it is
executed when the child calls it. This is a common pattern for
child-to-parent communication.

------------------------------------------------------------------------

## 11. Limitations of Props

Props are useful, but passing data through many component levels can
become difficult. This problem is commonly called **prop drilling**.

### What is prop drilling?

Prop drilling happens when a value is passed through intermediate
components that do not need the value themselves, only so that a deeply
nested component can receive it.

### Example scenario

Suppose an application has the following component structure:

``` text
App
 |
 v
Dashboard
 |
 v
Layout
 |
 v
Header
 |
 v
UserProfile
```

The `App` component has the logged-in user's name. Only `UserProfile`
needs to display it.

Without Context API, the value may need to pass through every
intermediate component:

``` text
App
 |  passes user
 v
Dashboard
 |  passes user
 v
Layout
 |  passes user
 v
Header
 |  passes user
 v
UserProfile
    displays user
```

### Example code without Context API

#### `App.jsx`

``` jsx
import Dashboard from "./Dashboard";

function App() {
  const user = {
    name: "Rahul",
    role: "Admin"
  };

  return <Dashboard user={user} />;
}

export default App;
```

#### `Dashboard.jsx`

``` jsx
import Layout from "./Layout";

function Dashboard({ user }) {
  return <Layout user={user} />;
}

export default Dashboard;
```

#### `Layout.jsx`

``` jsx
import Header from "./Header";

function Layout({ user }) {
  return <Header user={user} />;
}

export default Layout;
```

#### `Header.jsx`

``` jsx
import UserProfile from "./UserProfile";

function Header({ user }) {
  return <UserProfile user={user} />;
}

export default Header;
```

#### `UserProfile.jsx`

``` jsx
function UserProfile({ user }) {
  return (
    <div>
      <h2>Welcome, {user.name}</h2>
      <p>Role: {user.role}</p>
    </div>
  );
}

export default UserProfile;
```

### What is the problem?

-   `Dashboard`, `Layout`, and `Header` do not use the user data.
-   They only forward the same prop to another component.
-   If the component tree becomes deeper, more components must pass the
    prop.
-   Adding or changing shared data can require changes across several
    components.
-   The component structure becomes harder to maintain.

**Important:** Prop drilling is not a problem with every use of props.
For a parent and a nearby child, props are usually the simplest and best
solution.

------------------------------------------------------------------------

## 12. What is React Context API?

**Context API** is a React feature that allows components to share data
without passing props manually through every intermediate component.

It is useful when multiple components at different levels of the
component tree need access to the same data.

### Real-world analogy

Imagine an office announcement system:

-   The office administrator publishes a common announcement.
-   Employees in different departments can access it.
-   The announcement does not need to be passed manually from one
    manager to another.

Similarly, Context provides shared values to components within its
provider tree.

### Common use cases

-   Logged-in user information
-   Theme selection (light/dark)
-   Language preference
-   Shopping cart state
-   Application-wide settings

### Context API main functions

  Function            Purpose
  ------------------- ---------------------------------------------------
  `createContext()`   Creates a Context object.
  `Provider`          Makes a value available to descendant components.
  `useContext()`      Reads the value from a Context.

------------------------------------------------------------------------

## 13. Context API Example: Share User Information

We will convert the previous prop-drilling example to use Context API.

### Suggested project structure

``` text
src/
├── context/
│   └── UserContext.jsx
├── components/
│   ├── Dashboard.jsx
│   ├── Layout.jsx
│   ├── Header.jsx
│   └── UserProfile.jsx
├── App.jsx
└── main.jsx
```

### Step 1: Create the Context

Create `context/UserContext.jsx`.

``` jsx
import { createContext } from "react";

export const UserContext = createContext(null);
```

**Explanation:**

-   `createContext()` creates a Context object.
-   `UserContext` can be imported by the provider and consuming
    components.
-   `null` is the default value used when no matching provider supplies
    a value.

### Step 2: Provide the user data

Update `App.jsx`.

``` jsx
import { UserContext } from "./context/UserContext";
import Dashboard from "./components/Dashboard";

function App() {
  const user = {
    name: "Rahul",
    role: "Admin"
  };

  return (
    <UserContext.Provider value={user}>
      <Dashboard />
    </UserContext.Provider>
  );
}

export default App;
```

**Explanation:**

-   `UserContext.Provider` makes the user object available to components
    below it.
-   `value={user}` supplies the shared value.
-   `Dashboard` does not need to receive a `user` prop.

### Step 3: Intermediate components do not need to forward the user

`Dashboard.jsx`

``` jsx
import Layout from "./Layout";

function Dashboard() {
  return <Layout />;
}

export default Dashboard;
```

`Layout.jsx`

``` jsx
import Header from "./Header";

function Layout() {
  return <Header />;
}

export default Layout;
```

`Header.jsx`

``` jsx
import UserProfile from "./UserProfile";

function Header() {
  return <UserProfile />;
}

export default Header;
```

Notice that no intermediate component receives or forwards the user
prop.

### Step 4: Read the Context in the component that needs it

`UserProfile.jsx`

``` jsx
import { useContext } from "react";
import { UserContext } from "../context/UserContext";

function UserProfile() {
  const user = useContext(UserContext);

  if (!user) {
    return <p>User information is not available.</p>;
  }

  return (
    <div>
      <h2>Welcome, {user.name}</h2>
      <p>Role: {user.role}</p>
    </div>
  );
}

export default UserProfile;
```

### How Context API works

``` text
             App
              |
      UserContext.Provider
          value = user
              |
          Dashboard
              |
            Layout
              |
            Header
              |
          UserProfile
              |
       useContext(UserContext)
              |
       Reads user information
```

The `UserProfile` component reads the value directly from Context.
Intermediate components do not need to pass it.

------------------------------------------------------------------------

## 14. Props vs Context API

  -----------------------------------------------------------------------
  Feature                 Props                   Context API
  ----------------------- ----------------------- -----------------------
  Main purpose            Pass data between       Share data across a
                          components              component tree

  Data flow               Parent to child         Provider to descendant
                                                  consumers

  Intermediate components May need to forward     Do not need to forward
                          props                   the Context value

  Best suited for         Component-specific      Shared data needed by
                          inputs                  many components

  Setup                   Pass attributes in JSX  Create Context, add
                                                  Provider, use
                                                  `useContext`

  Reusability             Helps create reusable   Helps avoid prop
                          components              drilling for shared
                                                  values
  -----------------------------------------------------------------------

### When should we use Props?

Use props when:

-   A parent passes product details to a product card.
-   A parent passes student details to a student component.
-   A parent passes a title or message to a child.
-   A child needs to notify its parent through a callback prop.

### When should we use Context API?

Use Context when:

-   Many components need the logged-in user's information.
-   Several components need the selected theme.
-   Multiple components need language preferences.
-   Many components need access to shared application settings.

**Best practice:** Do not replace every prop with Context. Props are
simpler for local parent-child communication. Use Context when data is
genuinely shared across multiple levels or branches.

------------------------------------------------------------------------

## 15. Important Points About Context API

1.  A component can consume Context only when it is rendered under the
    corresponding Provider.
2.  `useContext()` reads the closest matching Provider value above the
    component.
3.  When the Provider value changes, components consuming that Context
    may re-render.
4.  Context does not automatically replace state management. State can
    be maintained in a parent or provider component and shared through
    Context.
5.  Avoid putting every piece of application data into one large
    Context. Separate unrelated shared data where appropriate.
6.  Context is not a database. It shares values within a React component
    tree.

------------------------------------------------------------------------

## 16. Practice Exercises for Participants

### Exercise 1: Employee Details Using Props

Create an `Employee` component and pass:

-   Employee ID
-   Employee name
-   Department
-   Designation
-   Salary

Display all details in a card.

### Exercise 2: Product List Using Props

Create a product array containing at least five products. Each product
should have:

-   ID
-   Name
-   Price
-   Category
-   Availability

Use `map()` to display the products through a reusable `ProductCard`
component.

### Exercise 3: Child-to-Parent Communication

Create a `LoginForm` child component with a button. When the user clicks
the button, call a function passed by the parent and display a message
in the parent component.

### Exercise 4: Understand Prop Drilling

Create this component structure:

``` text
App
 |
 v
Home
 |
 v
Main
 |
 v
Sidebar
 |
 v
Profile
```

Pass a `username` from `App` to `Profile` using props. Observe how many
components need to forward the value.

### Exercise 5: Convert Prop Drilling to Context

Take Exercise 4 and implement the same requirement using:

-   `createContext()`
-   Context Provider
-   `useContext()`

Compare both implementations.

------------------------------------------------------------------------

## 17. Common Interview Questions

### Q1. What are props in React?

Props are read-only inputs passed from a parent component to a child
component.

### Q2. Can we modify props inside a child component?

No. Props should be treated as read-only. If data needs to change, use
state in the component that owns the data and pass the required value
and callback.

### Q3. Can we pass a function as a prop?

Yes. A parent can pass a function to a child. The child can call it to
communicate an event or data back to the parent.

### Q4. What is prop drilling?

Prop drilling is the process of passing props through intermediate
components that do not need the data, just to make it available to a
deeply nested component.

### Q5. Why do we need Context API?

Context API helps share common data across multiple descendant
components without manually forwarding props through every intermediate
component.

### Q6. Does Context API replace props?

No. Props remain useful for direct parent-child communication. Context
is useful for shared data needed by multiple components.

### Q7. What is the difference between `createContext()` and `useContext()`?

-   `createContext()` creates a Context object.
-   `useContext()` reads the value of that Context from the nearest
    matching Provider.

### Q8. What happens when a Context value changes?

Components consuming that Context are updated and may re-render with the
new value.

------------------------------------------------------------------------

## 18. Trainer Demonstration Plan

  -----------------------------------------------------------------------
  Sequence                Demonstration           Learning outcome
  ----------------------- ----------------------- -----------------------
  1                       Pass a name to          Understand basic props
                          `Welcome`               

  2                       Pass student details    Understand multiple
                                                  props and data types

  3                       Pass an array and       Understand structured
                          object                  data

  4                       Build product cards     Understand component
                                                  reusability

  5                       Pass a callback         Understand
                          function                child-to-parent
                                                  communication

  6                       Build the prop-drilling Identify the limitation
                          example                 of props

  7                       Convert it to Context   Understand shared data
                          API                     

  8                       Compare both approaches Choose the appropriate
                                                  approach
  -----------------------------------------------------------------------

### Final takeaway

-   **Props:** Pass data from a parent component to a child component.
-   **Callback props:** Allow a child to notify a parent by calling a
    function supplied by the parent.
-   **Prop drilling:** Passing props through components that do not need
    the data.
-   **Context API:** Shares common values with descendant components
    without manually forwarding props at every level.

Start with props because they are a fundamental part of React component
design. Introduce Context API only after learners understand the problem
of prop drilling.
