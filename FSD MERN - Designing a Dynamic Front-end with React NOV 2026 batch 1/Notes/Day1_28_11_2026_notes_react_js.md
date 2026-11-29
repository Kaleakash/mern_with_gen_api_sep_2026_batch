What is JSON?

JSON stands for JavaScript Object Notation.

JSON is a lightweight, text-based data-interchange 
format used to store and exchange structured 
information between different applications.
Like Java, Python, Node js, React JS or PHP etc. 

In simple words:

JSON provides a common format through 
which two different applications can exchange data.

Real-world example

Consider an online banking application.

The frontend needs to display customer information. 
The backend retrieves customer details and sends them to the frontend.

The backend can send the following JSON response:

{
  "customerId": 101,
  "customerName": "Rahul",
  "accountType": "Savings",
  "balance": 25000
}

The frontend receives this information and displays it on the screen.

Why do we need JSON?

Before JSON became popular, 
XML was commonly used for exchanging information.

HTML Vs XML 
Example XML:
                  SOAP web service 
<employee>
    <id>101</id>
    <name>Rahul</name>
    <salary>50000</salary>
</employee>

Equivalent JSON:    Rest Full Web Service 

{
  "id": 101,
  "name": "Rahul",
  "salary": 50000
}

JSON is generally more compact and easier to work 
with in modern web applications.

1.2 Features of JSON

Lightweight data format.
Human-readable and easy to understand.
Language-independent.
Supports objects and arrays.
Easy to parse and generate.

Commonly used in REST APIs.

Supports nested data structures.

1.3 Where is JSON used?

REST API request and response.
Configuration files.  DevOps : Docker, Kuberneties or many more tool. 
Frontend and backend communication.
Microservices communication.
NoSQL databases (mongo db use json format data)
Application settings.

Data exchange between different programming languages.

1.4 JSON architecture

        FRONTEND APPLICATION
                |
                |
          HTTP Request
                |
                v
        BACKEND APPLICATION : java with spring boot, php, node js , python 
                |
                v
            DATABASE  or file system mysql or oracle, mongo db 
                |
                v
        Retrieve Information
                |
                v
         Convert into JSON
                |
                v
          HTTP Response
                |
                v
        FRONTEND APPLICATION
                |
                v
          Display Data  table format or list format or any other format. 

MODULE 2: JSON Syntax and Data Types

2.1 JSON syntax

JSON uses key-value pairs.


object literal in JS but not JSON. 

let emp = {id:100,name:"Raj",age:21,isActive:true}

General structure:

{
  "key": "value"
}

Example:

{
  "id": 101,
  "name": "Rahul",
  "salary": 50000
}

Rules:

JSON objects use curly braces {}.
Property names must use double quotes.
A colon separates the key and value.
Commas separate multiple properties.
Strings must use double quotes.

JSON does not support comments.

Trailing commas are not allowed.

2.2 JSON data types

JSON supports six data types.

1. String

Used to store text.

{
  "name": "Rahul"
}

2. Number

Used to store integer or decimal values.

{
  "age": 25,
  "salary": 45000.50
}

3. Boolean

Used to represent true or false.

{
  "isActive": true,
  "isMarried": false
}

4. Null

Represents the intentional absence of a value.

{
  "middleName": null
}

5. Object

Stores multiple key-value pairs.

{
  "employee": {
    "id": 101,
    "name": "Rahul",
    "department": "IT"
  }
}

employee.name, employee.id 

6. Array

Stores an ordered collection of values.

{
  "skills": [
    "Java",
    "Python",
    "JavaScript"
  ]
}


skills[0]
skills[1]
skills[2]

Example:

{
  "employee": {
    "id": 101,
    "name": "Rahul"
  },
  "skills": [
    "Java",
    "Python",
    "React"
  ]
}

Nested JSON

Real-world applications frequently use nested JSON structures.

Example:

{
  "employeeId": 101,
  "employeeName": "Rahul",
  "address": {
    "city": "Bangalore",
    "state": "Karnataka"
  },
  "skills": [
    "Java",
    "Spring Boot",
    "React"
  ]
}

In JavaScript using fetch function we call rest api (public or fake rest api)
those rest api provide allow us to consume they not allow us to create, 
delete or update 


MODULE 3: Introduction to JSON Server

3.1 What is JSON Server?

JSON Server is a Node.js-based tool used to create a 
mock or fake or dummy REST API using a JSON file.
these api we use training purpose, testing purpose before developing actual api. 
those api we can all in JavaScript or React JS or Angular Framework. 

we can test api using 
1. CURL (unix command base tool)
2. Post man client (GUI base tool)


It allows frontend developers to simulate backend 
functionality without developing a complete backend application.

Why do we need JSON Server?

Consider a React developer developing an employee management application.

The frontend needs APIs such as:

GET    /employees
GET    /employees/101
POST   /employees
PUT    /employees/101
DELETE /employees/101

However, the backend development team has not completed these APIs.

Instead of waiting for the backend team, 
the frontend developer can create a mock backend using JSON Server.

3.2 Benefits

Easy installation.
Minimal configuration.
Supports CRUD operations.(Create Read Update and Delete)

Uses a JSON file as data storage.

Helps frontend developers work independently.

Useful for prototyping and testing.

3.3 JSON Server architecture

        React / Angular / HTML with JavaScript 
                  |
                  |
             HTTP Request
                  |
                  v
              JSON Server
                  |
                  v
                db.json
                  |
                  v
             JSON Response
                  |
                  v
             Frontend UI

Important: JSON Server is primarily intended for mock APIs and prototyping, not as a production banking backend.

MODULE 4: Installing and Configuring JSON Server

4.1 Prerequisites

Install:

Node.js

npm (node package manager) : this tool help us to download any external node js module 
like json server etc.   1.x
npx (node package execute) : which help to run the latest node js module without installing 
VS Code

Browser

Postman or curl

Verify installation:

node -v
npm -v

4.2 Create a project

mkdir json-server-demo

cd json-server-demo

npm init -y

4.3 Install JSON Server

For the current JSON Server release:

npm install json-server

4.4 Create db.json

{
  "employees": [
    {
      "id": "101",
      "name": "Rahul",
      "department": "IT",
      "salary": 50000
    },
    {
      "id": "102",
      "name": "Priya",
      "department": "HR",
      "salary": 45000
    }
  ]
}

4.5 Start JSON Server

For the current v1-style package:

npx json-server db.json

The default development URL is generally:

http://localhost:3000

Note: The reference presentation uses older commands such as json-server --watch db.json. Command syntax differs between JSON Server versions. Follow the installed version's documentation.

4.6 Test the application

Open:

http://localhost:3000/employees

Expected response:

[
  {
    "id": "101",
    "name": "Rahul",
    "department": "IT",
    "salary": 50000
  },
  {
    "id": "102",
    "name": "Priya",
    "department": "HR",
    "salary": 45000
  }
]

MODULE 8: REST API and HTTP Methods

8.1 What is REST API?

REST stands for Representational State Transfer.

REST is an architectural style used for designing web APIs.

An API allows two applications to communicate.

Example:

A frontend application wants to retrieve employee information from a backend.

It sends an HTTP request to an API endpoint.

8.2 What is CRUD?

CRUD represents four fundamental data operations.

Operation

Meaning

HTTP method

Create

Add a record    or store the data 

POST

Read

Retrieve a record 

GET

Update

Modify a record

PUT / PATCH 

Delete

Remove a record

DELETE


Through browser we can call only get method. 
we can't call post, put, patch and delete or any others. 


To call all rest api methods 
we need to use 
1st option 
CURL (Client URL). unix base command help to call rest api. 


8.3 GET operation

Retrieve all employees:

curl http://localhost:3000/employees

curl -X GET http://localhost:3000/employees


Retrieve employee by ID:

curl http://localhost:3000/employees/101

8.4 POST operation

Create a new employee:

curl -X POST http://localhost:3000/employees -H "Content-Type: application/json" -d '{"name":"Amit","department":"Finance","salary":60000}'

curl -X POST http://localhost:3000/employees -H "Content-Type: application/json" -d '{"name":"John","department":"Marketing","salary":35000}'


8.5 PUT operation

Replace an existing employee record:

curl -X PUT http://localhost:3000/employees/101 -H "Content-Type: application/json"  -d '{"name":"Rahul Sharma","department":"IT","salary":65000}'

curl -X PUT http://localhost:3000/employees/1001 -H "Content-Type: application/json"  -d '{"name":"Rahul Sharma","department":"IT","salary":65000}'

PUT generally replaces the complete resource representation.

8.6 PATCH operation

Update only selected fields:

curl -X PATCH http://localhost:3000/employees/101 -H "Content-Type: application/json" -d '{"salary":70000}'


8.7 DELETE operation

Delete an employee:

curl -X DELETE http://localhost:3000/employees/101

8.8 Important HTTP concepts

GET: Retrieves information.

POST: Creates a new resource.

PUT: Replaces an existing resource.

PATCH: Partially modifies a resource.

DELETE: Removes a resource.

Explain idempotency:

An operation is idempotent when repeating the same request produces the same intended final state.

GET, PUT and DELETE are defined as idempotent HTTP methods. POST is generally not idempotent.

Post Man tool : 

In Postman:
1. Open Postman.
2. Click New HTTP Request.
3. Select the HTTP method (GET, POST, PUT, PATCH, DELETE).
4. Enter the API URL.
5. Configure the request body or headers if required.
6. Click Send.
7. Observe the response.

3. Perform CRUD operations using Postman
Operation 1: GET – Retrieve all employees
READ
Request configuration
Field	Value
Method	GET
URL	http://localhost:3000/employees
Body	None

Click Send.

Expected response:
[
  {
    "id": 1,
    "name": "Tom",
    "department": "IT",
    "salary": 50000
  },
  {
    "id": 2,
    "name": "John",
    "department": "HR",
    "salary": 45000
  },
  {
    "id": 3,
    "name": "David",
    "department": "Finance",
    "salary": 60000
  }
]


Trainer explanation: GET retrieves existing data from the JSON Server. It does not modify the database.
Operation 2: GET – Retrieve employee by ID
READ
Field	Value
Method	GET
URL	http://localhost:3000/employees/1

Expected response:
{
  "id": 1,
  "name": "Tom",
  "department": "IT",
  "salary": 50000
}


Explain that /employees/1 retrieves the employee whose ID is 1.
Operation 3: POST – Insert a new employee
CREATE
Request configuration
Field	Value
Method	POST
URL	http://localhost:3000/employees
Body	raw → JSON

In Postman, select:

Body → raw → JSON

Enter the following request:
{
  "name": "Peter",
  "department": "Development",
  "salary": 55000
}


Click Send.

Expected response (the server assigns an ID if one is not provided):
{
  "id": 4,
  "name": "Peter",
  "department": "Development",
  "salary": 55000
}


Trainer explanation:
- POST is used to create a new employee.
- The request data is sent in the body.
- JSON Server stores the new employee in db.json.
- Verify the inserted record by executing GET again.
Operation 4: PUT – Update an existing employee
UPDATE
Suppose we want to update employee ID 1.

Request configuration
Field	Value
Method	PUT
URL	http://localhost:3000/employees/1
Body	raw → JSON

Request body:
{
  "name": "Tom Wilson",
  "department": "IT",
  "salary": 70000
}


Click Send.

Expected response:
{
  "id": 1,
  "name": "Tom Wilson",
  "department": "IT",
  "salary": 70000
}


Trainer explanation:

PUT updates the resource. It generally replaces the complete resource representation, so provide all the fields you want to retain.
Operation 5: PATCH – Update selected fields
Suppose we only want to change the salary of employee ID 2.

Request configuration
Field	Value
Method	PATCH
URL	http://localhost:3000/employees/2
Body	raw → JSON

Request body:
{
  "salary": 65000
}


Click Send.

Expected response:
{
  "id": 2,
  "name": "John",
  "department": "HR",
  "salary": 65000
}


Trainer explanation: PATCH updates only the specified fields. Other fields remain unchanged.
Operation 6: DELETE – Delete an employee
DELETE
Suppose we want to delete employee ID 3.
Field	Value
Method	DELETE
URL	http://localhost:3000/employees/3
Body	None

Click Send.

Verify by executing:
GET http://localhost:3000/employees


Employee ID 3 should no longer appear.
4. Complete CRUD API summary
Operation	HTTP method	Endpoint
Retrieve all	GET	/employees
Retrieve by ID	GET	/employees/1
Insert	POST	/employees
Update complete record	PUT	/employees/1
Update selected fields	PATCH	/employees/1
Delete	DELETE	/employees/1

5. How Postman communicates with JSON Server
Postman Client

Sends HTTP requests

HTTP: GET / POST / PUT / PATCH / DELETE

JSON Server

http://localhost:3000


db.json

Stores employee records


The flow is:
1. Postman sends an HTTP request.
2. JSON Server receives the request.
3. JSON Server performs the requested operation.
4. JSON Server sends an HTTP response.
5. Postman displays the response.

