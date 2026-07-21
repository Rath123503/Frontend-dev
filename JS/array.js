// let arrayName = [value1, value2, value3...];
let colors = ["Red", "Green","Blue"];

let numbes = new Array(1,2,3,4);

let example = new Array(5);
console.log(example); // [empty x 5]

arrayName[index]

let colors = ["Red", "Green", "Blue"];

console.log(colors[0]); // Red
console.log(colors[1]); //Green
console.log(colors[2]); //Blue

//Accessing array
let fruits = ["Apple", "Banana", "Mango"];
console.log(fruits[5]); // undefined

let animals = ["Cat", "Dog", "Rabbit"];
console.log(animals[1]);// Many beginners expect "Cat", but it's actually "Dog"
// All Method in array
let removedValue = arrayName.pop();

let removedValue = arrayName.shift();

//arrayName.unshift(value1, value2,...);

// Syntax filter
let newArray = arrayName.map(function(element){return newValue;});

let newArray = arrayName.filter(function(element){return condition;});

// reduce()
let result = arrayName.reduce(function(accumulator, element){
    updatedAccumulator;
},
initialValue
)

// forEach
arrayName.arrayName.forEach(function(element){
    //do something
});

let fruits = ["Apple", "Banana", "Cherry"];
console.log(fruits[0]);
console.log(fruits[1]);
console.log(fruits[2]);

//for loop
let shoppingList =["Milk", "Bread", "Eggs"];

for (let i = 0; i< shoppingList.length; i++){
    console.log(shoppingList[i]);
}

for (let i= 1; i<= 5; i++){
    console.log(i);
}