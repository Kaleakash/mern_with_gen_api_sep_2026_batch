# React JS -- useEffect Hook, Fetch API, Axios and JSON Server



------------------------------------------------------------------------

## 1. Learning objectives

By the end of this lesson, students should be able to:

1.  Explain React's `useEffect` Hook and its common use cases.
2.  Understand dependency arrays and cleanup functions.
3.  Call a REST API using the browser's Fetch API.
4.  Explain HTTP methods: GET, POST, PUT, PATCH and DELETE.
5.  Install and use Axios.
6.  Create a fake REST API using JSON Server.
7.  Build a small React Product Management application that performs
    CRUD operations.

## 2. What is useEffect?

`useEffect` is a React Hook used to perform side effects in a function
component. A side effect is work that interacts with something outside
the component's normal rendering process.

Common use cases include:

-   Calling a REST API to retrieve data(get methods)
-   Starting or stopping a timer.
-   Subscribing to an event or external service.
-   Updating the browser document title.
-   Synchronizing a component with an external system.

**Simple definition:** `useEffect` lets a function component run
side-effect logic after React has committed a render.

### 2.1 Syntax

useEffect(callback,[dependencies])

``` jsx
import { useEffect } from "react";

useEffect(() => {
    // Side-effect logic

    return () => {
        // Optional cleanup logic
    };
}, [dependencies]);
```

The first argument is the effect callback. The second argument is an
optional dependency array.

### 2.2 Three dependency-array patterns

**A. No dependency array**

``` jsx
useEffect(() => {
    console.log("Effect ran after a render");
});
```

Runs after every committed render. Be careful: updating state inside
this effect can cause repeated renders.

**B. Empty dependency array**

``` jsx
useEffect(() => {
    console.log("Effect setup after mount");
}, []);
```

Runs its setup after the initial mount. In React Strict Mode,
development builds may perform an extra setup-and-cleanup cycle to help
identify unsafe effects.

**C. Dependencies provided**

``` jsx
useEffect(() => {
    console.log("Count changed:", count);
}, [count]);
```

Runs after the initial mount and again when `count` changes.

  -----------------------------------------------------------------------
  Pattern                             When the effect runs
  ----------------------------------- -----------------------------------
  `useEffect(callback)`               After every committed render

  `useEffect(callback, [])`           After mount; development Strict
                                      Mode may repeat setup/cleanup

  `useEffect(callback, [count])`      After mount and when `count`
                                      changes
  -----------------------------------------------------------------------

## 3. Practical example: Counter with useEffect

### Step 1: Create a Vite React project

``` bash
npm create vite@latest useeffect-demo
```

Choose **React** and **JavaScript** when prompted.

``` bash
cd useeffect-demo
npm install
npm run dev
```

### Step 2: Create `src/Counter.jsx`

``` jsx
import { useState, useEffect } from "react";

function Counter() {
    const [count, setCount] = useState(0);

    useEffect(() => {
        console.log("Count value changed:", count);
    }, [count]);

    return (
        <div>
            <h2>Counter Application</h2>
            <h3>Count: {count}</h3>

            <button onClick={() => setCount(count + 1)}>
                Increment
            </button>

            <button onClick={() => setCount(count - 1)}>
                Decrement
            </button>
        </div>
    );
}

export default Counter;
```

### Step 3: Update `src/App.jsx`

``` jsx
import Counter from "./Counter";

function App() {
    return (
        <div>
            <Counter />
        </div>
    );
}

export default App;
```

### 3.1 Execution flow

1.  The component initially renders with `count = 0`.
2.  React commits the rendered UI.
3.  The effect runs and logs the count.
4.  The user clicks Increment.
5.  `setCount` schedules a state update.
6.  React renders the component with the new count.
7.  The effect runs again because `count` changed.

## 4. Cleanup function: Timer example

A cleanup function stops or reverses work started by an effect. It is
important for timers, subscriptions and event listeners.

Create `src/Timer.jsx`:

``` jsx
import { useState, useEffect } from "react";

function Timer() {
    const [seconds, setSeconds] = useState(0);

    useEffect(() => {
        const timerId = setInterval(() => {
            setSeconds(previousSeconds => previousSeconds + 1);
        }, 1000);

        return () => {
            clearInterval(timerId);
        };
    }, []);

    return (
        <div>
            <h2>Timer Application</h2>
            <h3>Seconds: {seconds}</h3>
        </div>
    );
}

export default Timer;
```

**Explanation:**

-   `setInterval()` schedules a callback every second.
-   The callback uses the functional state update form to work with the
    latest state.
-   `clearInterval()` stops the timer when the component is removed.
-   React also runs cleanup before re-running an effect whose
    dependencies changed.

## 5. Understanding REST APIs

A REST API allows applications to communicate over HTTP. In this lesson:

-   React is the frontend.
-   The REST API provides product data.
-   React sends HTTP requests.
-   The API returns JSON data.
-   React displays the returned data.

### 5.1 HTTP methods

  Method   Purpose              Product example
  -------- -------------------- ----------------------------
  GET      Read data            Retrieve all products
  POST     Create data          Add a product
  PUT      Replace a resource   Replace all product fields
  PATCH    Partially update     Change only the price
  DELETE   Delete data          Remove a product

### 5.2 What is JSON?

JSON stands for JavaScript Object Notation. It is a common text format
for exchanging data.

``` json
{
    "id": 101,
    "name": "Laptop",
    "price": 55000,
    "category": "Electronics"
}
```

## 6. Calling a REST API using Fetch

Fetch is built into modern browsers, so no package installation is
required.

### 6.1 Basic syntax

``` javascript
fetch("API_URL")
    .then(response => {
        if (!response.ok) {
            throw new Error("Request failed");
        }
        return response.json();
    })
    .then(data => {
       // console.log(data);
       // we need to write logic to store data in state variable. 
    })
    .catch(error => {
        console.error(error);
    });
```


npm create vite@latest react-with-rest-api


Important points:

-   `fetch()` sends the HTTP request.
-   `response.ok` indicates whether the HTTP status is in the successful
    range.
-   `response.json()` reads and parses the JSON response body.
-   `then()` handles a fulfilled Promise.
-   `catch()` handles a rejected Promise, including network errors and
    errors thrown in the chain.

**Important:** Fetch does not reject a Promise just because the server
responds with an HTTP error such as 404 or 500. Check `response.ok`
yourself.

### 6.2 Example: Get products from Fake Store API

The Fake Store API is a public demonstration API. It is useful for
practicing GET requests without creating a backend.

Endpoint: `https://fakestoreapi.com/products`

Create `src/ProductList.jsx`:

``` jsx
import { useEffect, useState } from "react";

function ProductList() {
    const [products, setProducts] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    useEffect(() => {
        async function loadProducts() {
            try {
                const response = await fetch(
                    "https://fakestoreapi.com/products"
                );

                if (!response.ok) {
                    throw new Error("Failed to fetch products");
                }

                const data = await response.json();
                setProducts(data);
            } catch (err) {
                setError(err.message);
            } finally {
                setLoading(false);
            }
        }

        loadProducts();
    }, []);

    if (loading) {
        return <h3>Loading products...</h3>;
    }

    if (error) {
        return <p>{error}</p>;
    }

    return (
        <div>
            <h2>Product List</h2>

            {products.map(product => (
                <div key={product.id}>
                    <h3>{product.title}</h3>
                    <p>Price: ${product.price}</p>
                    <p>Category: {product.category}</p>
                </div>
            ))}
        </div>
    );
}

export default ProductList;
```

Update `src/App.jsx`:

``` jsx
import ProductList from "./ProductList";

function App() {
    return <ProductList />;
}

export default App;
```

Run the project:

``` bash
npm run dev
```

### 6.3 Fetch POST example

``` jsx
async function addProduct() {
    try {
        const response = await fetch(
            "https://fakestoreapi.com/products",
            {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify({
                    title: "Dell Laptop",
                    price: 55000,
                    description: "Business laptop",
                    category: "electronics",
                    image: "https://i.pravatar.cc"
                })
            }
        );

        if (!response.ok) {
            throw new Error("Unable to add product");
        }

        const data = await response.json();
        console.log("Created product:", data);
    } catch (error) {
        console.error(error);
    }
}
```

Fake Store API is a demo service. Its write operations are simulated; do
not expect a created product to be permanently stored.

## 7. Understanding Axios

Axios is an external JavaScript HTTP client library used to send HTTP
requests.

It supports GET, POST, PUT, PATCH and DELETE.

### 7.1 Fetch versus Axios

  -----------------------------------------------------------------------
  Fetch API                           Axios
  ----------------------------------- -----------------------------------
  Built into modern browsers          External package

  No installation needed              Install with npm

  Use `response.json()` to parse JSON Response body is available in
                                      `response.data`

  Check `response.ok` for HTTP errors Rejects the Promise for non-2xx
                                      responses by default

  Supports request cancellation with  Supports request cancellation with
  AbortController                     AbortController

  No built-in interceptor API         Provides request and response
                                      interceptors
  -----------------------------------------------------------------------

Both are valid choices for calling REST APIs.

### 7.2 Install Axios

Inside the React project:

``` bash
npm install axios
```

Import it into a component or service:

``` javascript
import axios from "axios";
```

### 7.3 Axios GET example

``` jsx
import { useEffect, useState } from "react";
import axios from "axios";

function ProductList() {
    const [products, setProducts] = useState([]);

    useEffect(() => {
        async function loadProducts() {
            try {
                const response = await axios.get(
                    "https://fakestoreapi.com/products"
                );

                setProducts(response.data);
            } catch (error) {
                console.error("Unable to load products:", error);
            }
        }

        loadProducts();
    }, []);

    return (
        <div>
            <h2>Products</h2>

            {products.map(product => (
                <div key={product.id}>
                    <h3>{product.title}</h3>
                    <p>${product.price}</p>
                </div>
            ))}
        </div>
    );
}

export default ProductList;
```

**Remember:** Axios provides the response body in `response.data`. Fetch
requires `response.json()`.

------------------------------------------------------------------------

## 8. What is JSON Server?

JSON Server creates a fake REST API from a JSON file. It is useful for
frontend training when a real backend is not yet available.

For this exercise, use JSON Server version `0.17.4` so the commands and
examples below follow the traditional `--watch` setup.

We will create two separate projects:

``` text
Training/
│
├── product-backend/
│   ├── package.json
│   └── db.json
│
└── product-frontend/
    ├── package.json
    └── src/
```

The frontend sends HTTP requests to JSON Server. JSON Server reads and
updates the `db.json` file.

## 9. Step-by-step: Create JSON Server backend

### Step 1: Create a backend folder

``` bash
mkdir product-backend
cd product-backend
```

### Step 2: Initialize a Node project

``` bash
npm init -y
```

This creates `package.json`.

### Step 3: Install JSON Server

``` bash
npm install json-server@0.17.4
```

### Step 4: Create `db.json`

Create a file named `db.json` in the `product-backend` folder:

``` json
{
    "products": [
        {
            "id": 1,
            "name": "Laptop",
            "price": 55000,
            "category": "Electronics"
        },
        {
            "id": 2,
            "name": "Mobile",
            "price": 25000,
            "category": "Electronics"
        },
        {
            "id": 3,
            "name": "Keyboard",
            "price": 1500,
            "category": "Accessories"
        },
        {
            "id": 4,
            "name": "Mouse",
            "price": 800,
            "category": "Accessories"
        }
    ]
}
```

### Step 5: Start JSON Server

``` bash
npx json-server --watch db.json --port 3000
```

The API base address is:

``` text
http://localhost:3000
```

Open this endpoint in a browser:

``` text
http://localhost:3000/products
```

You should see the products as JSON.

Keep this terminal running while using the React application.

### Step 6: Understand generated endpoints

  HTTP method   Endpoint        Purpose
  ------------- --------------- ----------------------------
  GET           `/products`     Retrieve all products
  GET           `/products/1`   Retrieve product with ID 1
  POST          `/products`     Add a product
  PUT           `/products/1`   Replace product 1
  PATCH         `/products/1`   Partially update product 1
  DELETE        `/products/1`   Delete product 1

JSON Server generates these routes from the `products` collection. No
controller or route file is required.

------------------------------------------------------------------------

## 10. Step-by-step: Create React frontend

Open a **second terminal**. Do not stop JSON Server.

### Step 1: Create the Vite project

``` bash
npm create vite@latest product-frontend
```

Choose:

-   Framework: React
-   Variant: JavaScript

### Step 2: Install dependencies

``` bash
cd product-frontend
npm install
```

### Step 3: Install Axios

``` bash
npm install axios
```

### Step 4: Start React

``` bash
npm run dev
```

Vite usually displays the frontend at:

``` text
http://localhost:5173
```

### Step 5: Create the following folder structure

``` text
src/
│
├── components/
│   ├── ProductList.jsx
│   ├── AddProduct.jsx
│   └── EditProduct.jsx
│
├── services/
│   └── productService.js
│
├── App.jsx
└── main.jsx
```

## 11. Create the Axios service layer

Create `src/services/productService.js`.

This file keeps API communication separate from the UI components.

``` javascript
import axios from "axios";

const API_URL = "http://localhost:3000/products";

// GET - Retrieve all products
export const getProducts = () => {
    return axios.get(API_URL);
};

// GET - Retrieve one product by ID
export const getProductById = (id) => {
    return axios.get(`${API_URL}/${id}`);
};

// POST - Add a product
export const addProduct = (product) => {
    return axios.post(API_URL, product);
};

// PUT - Replace a complete product
export const updateProduct = (id, product) => {
    return axios.put(`${API_URL}/${id}`, product);
};

// PATCH - Update only the price
export const updateProductPrice = (id, price) => {
    return axios.patch(`${API_URL}/${id}`, {
        price: price
    });
};

// DELETE - Remove a product
export const deleteProduct = (id) => {
    return axios.delete(`${API_URL}/${id}`);
};
```

**Why create a service file?**

1.  API URLs and request logic stay in one place.
2.  UI components do not need to repeat Axios configuration.
3.  Functions can be reused by multiple components.
4.  The code is easier to maintain.
5.  Backend URL changes can be handled centrally.

## 12. GET: Display all products

Create `src/components/ProductList.jsx`:

``` jsx
import { useEffect, useState } from "react";
import { getProducts } from "../services/productService";

function ProductList() {
    const [products, setProducts] = useState([]);
    const [error, setError] = useState("");

    async function loadProducts() {
        try {
            const response = await getProducts();
            setProducts(response.data);
            setError("");
        } catch (error) {
            setError("Unable to load products");
            console.error(error);
        }
    }

    useEffect(() => {
        loadProducts();
    }, []);

    return (
        <div>
            <h2>Product List</h2>

            {error && <p>{error}</p>}

            <table border="1" cellPadding="10">
                <thead>
                    <tr>
                        <th>ID</th>
                        <th>Name</th>
                        <th>Price</th>
                        <th>Category</th>
                    </tr>
                </thead>

                <tbody>
                    {products.map(product => (
                        <tr key={product.id}>
                            <td>{product.id}</td>
                            <td>{product.name}</td>
                            <td>{product.price}</td>
                            <td>{product.category}</td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
}

export default ProductList;
```

**Explanation:**

-   `useState([])` initializes an empty product list.
-   `useEffect()` loads products after the component mounts.
-   `loadProducts()` calls the service function.
-   `await` waits for the API response.
-   `response.data` contains the product records.
-   `setProducts()` updates component state.
-   `map()` displays the products in a table.
-   `key={product.id}` gives each rendered row a stable key.

## 13. POST: Add a new product

Create `src/components/AddProduct.jsx`:

``` jsx
import { useState } from "react";
import { addProduct } from "../services/productService";

function AddProduct({ onProductAdded }) {
    const [name, setName] = useState("");
    const [price, setPrice] = useState("");
    const [category, setCategory] = useState("");

    async function handleSubmit(event) {
        event.preventDefault();

        const product = {
            name: name,
            price: Number(price),
            category: category
        };

        try {
            const response = await addProduct(product);

            alert("Product added successfully!");
            console.log("Created product:", response.data);

            setName("");
            setPrice("");
            setCategory("");

            onProductAdded();
        } catch (error) {
            alert("Unable to add product");
            console.error(error);
        }
    }

    return (
        <div>
            <h2>Add New Product</h2>

            <form onSubmit={handleSubmit}>
                <input
                    type="text"
                    placeholder="Product Name"
                    value={name}
                    onChange={event => setName(event.target.value)}
                    required
                />

                <br /><br />

                <input
                    type="number"
                    placeholder="Product Price"
                    value={price}
                    onChange={event => setPrice(event.target.value)}
                    min="0"
                    required
                />

                <br /><br />

                <input
                    type="text"
                    placeholder="Category"
                    value={category}
                    onChange={event => setCategory(event.target.value)}
                    required
                />

                <br /><br />

                <button type="submit">Add Product</button>
            </form>
        </div>
    );
}

export default AddProduct;
```

**Explanation:**

-   `useState()` stores the form values.
-   `onChange` captures user input.
-   `onSubmit` handles form submission.
-   `event.preventDefault()` prevents the browser's default page reload.
-   `Number(price)` converts the input value from a string to a number.
-   `addProduct(product)` sends a POST request.
-   `onProductAdded()` asks the parent component to reload the product
    list.

## 14. PUT: Update an existing product

Create `src/components/EditProduct.jsx`:

``` jsx
import { useState } from "react";
import { updateProduct } from "../services/productService";

function EditProduct({ onProductUpdated }) {
    const [id, setId] = useState("");
    const [name, setName] = useState("");
    const [price, setPrice] = useState("");
    const [category, setCategory] = useState("");

    async function handleUpdate(event) {
        event.preventDefault();

        const product = {
            name: name,
            price: Number(price),
            category: category
        };

        try {
            const response = await updateProduct(id, product);

            alert("Product updated successfully!");
            console.log(response.data);

            onProductUpdated();
        } catch (error) {
            alert("Unable to update product");
            console.error(error);
        }
    }

    return (
        <div>
            <h2>Update Product</h2>

            <form onSubmit={handleUpdate}>
                <input
                    type="number"
                    placeholder="Product ID"
                    value={id}
                    onChange={event => setId(event.target.value)}
                    required
                />

                <br /><br />

                <input
                    type="text"
                    placeholder="Product Name"
                    value={name}
                    onChange={event => setName(event.target.value)}
                    required
                />

                <br /><br />

                <input
                    type="number"
                    placeholder="Product Price"
                    value={price}
                    onChange={event => setPrice(event.target.value)}
                    min="0"
                    required
                />

                <br /><br />

                <input
                    type="text"
                    placeholder="Category"
                    value={category}
                    onChange={event => setCategory(event.target.value)}
                    required
                />

                <br /><br />

                <button type="submit">Update Product</button>
            </form>
        </div>
    );
}

export default EditProduct;
```

**PUT example:**

Existing product:

``` json
{
    "id": 1,
    "name": "Laptop",
    "price": 55000,
    "category": "Electronics"
}
```

New product data sent:

``` json
{
    "name": "HP Laptop",
    "price": 65000,
    "category": "Computers"
}
```

PUT replaces the resource with the supplied representation. Send all
fields that should remain in the updated product.

## 15. PATCH: Update only the product price

The service function is already available in `productService.js`:

``` javascript
export const updateProductPrice = (id, price) => {
    return axios.patch(`${API_URL}/${id}`, {
        price: price
    });
};
```

Example function inside a component:

``` jsx
import { updateProductPrice } from "../services/productService";

async function changePrice() {
    try {
        const response = await updateProductPrice(1, 60000);

        console.log("Updated product:", response.data);
        alert("Price updated successfully!");
    } catch (error) {
        console.error(error);
    }
}
```

Use it with a button:

``` jsx
<button onClick={changePrice}>
    Change Laptop Price
</button>
```

PATCH sends only the field that needs to change.

  PUT                                PATCH
  ---------------------------------- -------------------------------
  Replaces the complete resource     Updates selected fields
  Send all required product fields   Send only changed fields
  Used for complete replacement      Used for partial modification

## 16. DELETE: Remove a product

Add the following function to a component that displays a product:

``` jsx
import { deleteProduct } from "../services/productService";

async function removeProduct(id) {
    try {
        await deleteProduct(id);

        alert("Product deleted successfully!");
        // Reload the product list here.
    } catch (error) {
        console.error("Unable to delete product:", error);
    }
}
```

Example button inside a product row:

``` jsx
<button onClick={() => removeProduct(product.id)}>
    Delete
</button>
```

This sends:

``` http
DELETE http://localhost:3000/products/1
```

JSON Server removes that product from `db.json`.

## 17. Integrate the components in App.jsx

Update `src/App.jsx`:

``` jsx
import { useState } from "react";

import ProductList from "./components/ProductList";
import AddProduct from "./components/AddProduct";
import EditProduct from "./components/EditProduct";

function App() {
    const [refreshKey, setRefreshKey] = useState(0);

    function refreshProducts() {
        setRefreshKey(previous => previous + 1);
    }

    return (
        <div>
            <h1>Product Management System</h1>

            <hr />

            <AddProduct onProductAdded={refreshProducts} />

            <hr />

            <EditProduct onProductUpdated={refreshProducts} />

            <hr />

            <ProductList key={refreshKey} />
        </div>
    );
}

export default App;
```

The `refreshKey` causes React to recreate the ProductList component
after an add or update operation. Its effect then loads the latest
products.

For a more advanced implementation, keep the product list in the parent
component or use a shared data-fetching approach. Also, connect the
delete function to the product list and call `loadProducts()` after a
successful deletion.

## 18. Complete application execution

Keep two terminals open.

**Terminal 1 -- JSON Server backend**

``` bash
cd product-backend
npx json-server --watch db.json --port 3000
```

Backend endpoint:

``` text
http://localhost:3000/products
```

**Terminal 2 -- React frontend**

``` bash
cd product-frontend
npm run dev
```

Frontend URL:

``` text
http://localhost:5173
```

Test the following operations:

1.  View the existing products.
2.  Add a new product.
3.  Update an existing product.
4.  Change only a product's price using PATCH.
5.  Delete a product.
6.  Open `db.json` and observe the saved changes.

**Note:** This is a local training backend, not a production database.
JSON Server persists its changes to the JSON file, but it does not
provide production-grade authentication, authorization, validation or
concurrency guarantees.

## 19. Complete application flow

``` text
React Product Management UI
          |
          v
     Axios Service
    productService.js
          |
          v
      HTTP Request
 GET / POST / PUT / PATCH / DELETE
          |
          v
       JSON Server
   localhost:3000/products
          |
          v
        db.json
     Product Records
```

React does not directly read or write the JSON file. It sends HTTP
requests to JSON Server, which handles the data operations.

## 20. Fetch versus Axios -- summary

  -----------------------------------------------------------------------
  Feature                 Fetch                   Axios
  ----------------------- ----------------------- -----------------------
  Installation            Not required            `npm install axios`

  GET                     Yes                     Yes

  POST                    Yes                     Yes

  PUT                     Yes                     Yes

  PATCH                   Yes                     Yes

  DELETE                  Yes                     Yes

  JSON response           `response.json()`       `response.data`

  HTTP error handling     Check `response.ok`     Non-2xx responses
                                                  reject by default

  Interceptors            Not built in            Supported
  -----------------------------------------------------------------------

Both Fetch and Axios can communicate with the same REST API. Axios
offers convenient features for larger applications.

## 21. Important concepts covered

  Concept            Purpose
  ------------------ ----------------------------------
  `useState()`       Stores component data
  `useEffect()`      Performs side effects
  `onClick`          Handles button clicks
  `onChange`         Handles input changes
  `onSubmit`         Handles form submission
  `map()`            Iterates over product data
  `async`            Defines an asynchronous function
  `await`            Waits for a Promise to settle
  `try-catch`        Handles errors
  `fetch()`          Calls REST APIs
  `axios.get()`      Retrieves data
  `axios.post()`     Creates data
  `axios.put()`      Replaces data
  `axios.patch()`    Partially updates data
  `axios.delete()`   Deletes data

## 22. Practical assignments for students

1.  **useEffect:** Create a component that displays the current date and
    time. Explain why a timer needs cleanup.
2.  **Fetch API:** Retrieve products from Fake Store API and display the
    product name, price and category.
3.  **Axios GET:** Retrieve all products from JSON Server and display
    them in a table.
4.  **Axios POST:** Create a form with product name, price and category.
5.  **Axios PUT:** Update all details of an existing product using its
    ID.
6.  **Axios PATCH:** Update only the price of a product.
7.  **Axios DELETE:** Delete a product using its ID and refresh the
    displayed list.
8.  **Search products:** Create a search box to filter products by name.

## 23. Interview questions for freshers

1.  What is the useEffect Hook in React?
2.  What is a side effect?
3.  What is the difference between useState and useEffect?
4.  What is a dependency array?
5.  What happens if we do not provide a dependency array?
6.  What is the purpose of the cleanup function?
7.  What is a REST API?
8.  What is the difference between GET and POST?
9.  What is the difference between PUT and PATCH?
10. What is the difference between Fetch and Axios?
11. Why do we use async and await?
12. What is JSON Server?
13. What is the purpose of response.data in Axios?
14. Why do we use event.preventDefault() in React forms?
15. Why do we use map() when displaying API data?

## 24. Recommended teaching sequence

  Sequence   Topic                                  Suggested duration
  ---------- ------------------------------------ --------------------
  1          useEffect definition and use cases                 20 min
  2          useEffect with counter and timer                   20 min
  3          REST API and HTTP methods                          15 min
  4          Fetch API with Fake Store API                      25 min
  5          Axios installation and GET                         15 min
  6          JSON Server installation and setup                 20 min
  7          Axios CRUD operations                              45 min
  8          Student hands-on practice                          30 min
             **Total**                                     **190 min**

## 25. Trainer's final takeaway

Students should understand this complete development flow:

1.  Create a React component.
2.  Manage data using `useState`.
3.  Execute side effects using `useEffect`.
4.  Understand REST APIs and HTTP methods.
5.  Retrieve external data using Fetch.
6.  Configure JSON Server as a fake backend.
7.  Use Axios to perform CRUD operations.
8.  Display backend data dynamically in React.

This practical foundation prepares students to connect React with actual
backend applications built using Python FastAPI or Java Spring Boot.
JSON Server can later be replaced by those backend services while
keeping the same fundamental frontend API communication approach.
