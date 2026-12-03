// Section B — Practical / Code Answers 


// Q1. Create a JSON Object

let student1 = {
    "name": "Arun",
    "age": 25,
    "department": "IT"
};
console.log("Q1 — Student JSON Object:");
console.log(student1);


// Q2. Access JSON Properties 

let student2 = {
    "name": "Priya",
    "age": 22,
    "city": "Bangalore"
};
console.log("\nQ2 — Access JSON Properties:");
console.log("Student Name: " + student2.name);
console.log("Student City: " + student2.city);


// Q3. Convert JSON String into JavaScript Object using JSON.parse() 

let studentStr = '{"name":"Ravi","age":24}';
let studentObj = JSON.parse(studentStr);
console.log("\nQ3 — JSON.parse():");
console.log("Student Name: " + studentObj.name);


// Q4. Convert JavaScript Object into JSON using JSON.stringify() 

let person = {
    name: "Arun",
    age: 25,
    city: "Chennai"
};
let jsonString = JSON.stringify(person);
console.log("\nQ4 — JSON.stringify():");
console.log(jsonString);


// Q5. Create a Simple XML Document 

console.log("\nQ5 — XML Document:");
console.log(`<?xml version="1.0" encoding="UTF-8"?>
<student>
    <name>Kumar</name>
    <age>23</age>
    <department>CSE</department>
</student>`);


// Q6. Write a Simple AJAX Fetch Request

fetch("https://jsonplaceholder.typicode.com/users/1")
    .then(response => response.json())
    .then(data => {
        console.log("\nQ6 — Fetch User Name:");
        console.log("User Name: " + data.name);
    });


// Q7. Fetch and Display a User's Phone Number 

fetch("https://jsonplaceholder.typicode.com/users/3")
    .then(response => response.json())
    .then(data => {
        console.log("\nQ7 — Fetch Phone Number:");
        console.log("User Phone: " + data.phone);
    });


// Q8. Display Multiple Users

fetch("https://jsonplaceholder.typicode.com/users")
    .then(response => response.json())
    .then(users => {
        console.log("\nQ8 — All User Names:");
        users.forEach(user => {
            console.log(user.name);
        });
    });


// Q9. Fetch and Display Company Information

fetch("https://jsonplaceholder.typicode.com/users/4")
    .then(response => response.json())
    .then(data => {
        console.log("\nQ9 — Company Information:");
        console.log("Company Name: " + data.company.name);
        console.log("Website: " + data.website);
    });


// Q10. Handle Errors Using Fetch API 

fetch("https://jsonplaceholder.typicode.com/users/1")
    .then(response => response.json())
    .then(data => {
        console.log("\nQ10 — Fetch with Error Handling:");
        console.log("User Name: " + data.name);
    })
    .catch(error => {
        console.log("Error: " + error.message);
    });
