// Standalone Block

{
    let message = "This variable only exists inside this block";
    console.log(message);

}

// Code Block with Object
const person = {
    name : "Rath",
    age : 22
};

console.log(person);

// 
let width = 5;
let height = 3;
let area = width * height;

console.log("Area:", area);// Output: Area: 15

// 
console.log("Hello, I love you");
console.log(2 + 3)
//A small code block:
{
    console.log("This is inside a block");
}


// section 2 : let const var

console.log(name); //undefined
var name = "Rath";

//
let name = "Rath"
let age = 22;
console.log(`Hello my name is ${name} and I am ${age} years old`)

if (true) {
    let greeting = "Hello";
    console.log(greeting);
}

//console.log(greeting);// Eroor: greeting
let color ="blue";

//
if (true) {
    const message = "Hello";
    console.log(message);
}

//console.log(message); // Error: message is undefined
const age = 25;
//age = 30; // Error: Assignment to constant variable
//console.log(name); ReferenceError
const name = "Joey";

//
const name = "Alice";
if(true) {
    const name = "Bob";
    console.log(name);
}
console.log(name);

// data type symbol
let sym = Symbol("unique");
//The 'n' at the end denotes a BigInt
let bigNumber = 12345678901234567890123456789n;
