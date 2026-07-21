// Syntax
// let objectName = new Object();

//use object Literal Syntax
let objectName = {};

let student = {
    name: "Sokha",
    age: 20,
    major: "Computer Science"
};

// name -> "Sokha", age ->20, major -> "Computer Science" ==> properties
//Cabinet(object) is student

//objectName.prppertyName
let person = {name: "Rath", age: 22};

console.log(person.name);// "Rath"
console.log(person.age); // 22

objectName.property = newValue;
object["property"] = newValue;

// Update Properties
let car = {
    brand: "Toyota",
    year: 2020
};
// Modify using dot notation
car.year = 2022;
//Modify using bracket notation
car["brand"] = "Honda";

console.log(car);
//{brad: "Honda", year:2022}

// Deleting Properties

let car = {
    brand: "Toyota",
    year: 2022,
    color : "Red"
};
//Delete using dot notation
delete car.color;

// Delete using bracket notation
delete car["year"];

console.log(car);

// Syntax
object.propertyName = value;
object["propertyName"] = value;

// use properties by Bracket Notation

object.propertyName = value;

let car = { brand: "Toyota"};

car.start = function(){
    console.log(`${this.brand} engine started!`)
};

car.start(); //"Toyata engine started!" 
// this 
let car = {
    brand: "Toyata",
    year: 2022,
    getInfo(){
        return `${this.brand} (${this.year})`;
    }
};

console.log(car.getInfo());

// "propertyName" in object

//example spical
let obj = {
    test: undefined
};

console.log(obj.test); // undefined
console.log("test" in obj); // True

let book = {
    title: "JavaScript Basics",
    pages: 120
};
//Dot notation
console.log(book.title);
console.log(book.pages);

// Bracket notation
console.log(book["title"]);
console.log(book["pages"]);

let student = {
    name: "Tom",
    grade: "B",
    subject: "Math",
};
//Modify with dot notation
student.grade = "A";

//Modify with bracket notation
student["name"] = "Thomas";

// Delete property
delete student.student;

// Print the final object
console.log({name: student.name, grade: student.grade});