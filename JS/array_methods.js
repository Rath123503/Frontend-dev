//push() Add new elements to the end of an array, return the new length.
let arr = [1,2,3];
arr.push(5);

console.log(arr);

// indexOf() Search the array for an element and returns its position

let arr = ["A","B","C"];
console.log(arr.lastIndexOf("B"));

//concat() Joins two or more array, & returns a copy of the joined arrays
let a = [1, 2];
let b = [3, 4];

let c = a.concat(b);
console.log(c);

//join() Joins all elements of an array into a string.
let arr = ["A", "B", "C"];
console.log(arr.join("-"));
//lastIndexOf() Search the array for an element, starting at the end, and retrun it's position

let arr = [1,2,1,3];
console.log((arr.lastIndexOf(1)));
//reverse() Reverses the order of the elements in an array
let arr = [1, 2, 3];

arr.reverse();
console.log(arr);
//shift() Removes the first element if an array, and returns that element.

let arr = [1,2,3];
arr.shift();
console.log(arr);

//unshift() Adds new elements to the beginning of an array, and returns the new length

let arr = [2,3];
arr.unshift(1);
console.log(arr);

//slice() Selects a part of an array , and returns the new array

let arr = [1,2,3,4];
arr.splice(1,2);
console.log(arr);
//sort() Sorts the elements of an array
let arr = [30, 10, 5, 20];

arr.sort((a, b) => a - b);
console.log(arr);
//splice() Adds/ Removes elements from an array.
let arr = [10, 20, 30, 40];

let result = arr.slice(1, 3);
console.log(result);
//sort() Sorts the elements of an array
let arr = [30, 10, 5, 20];

arr.sort((a, b) => a - b);
console.log(arr);

//toString() Convert an array to a string, and returns the result.
let arr = [1, 2, 3];

console.log(arr.toString());
//valueOf() Returns the primitive value of an array

//forEach() It is provided a function once for each element of the array
let arr = ["A", "B", "C"];

arr.forEach(item => {
    console.log(item);
});

//map()
let arr = [1,2,3];
let result = arr.map(x => x * 2);
console.log(result);

//filter
let arr = [1,2,3,4,5];
let result = arr.filter(x => x >3);
console.log(result);

//find()
let arr = [10, 20, 30];

console.log(arr.find(x => x > 15));

//length()
let arr = [10, 20, 30];

console.log(arr.length);