//object (name is key,Supper Rath is Value), (age is Key, 22 is Value)
let obj = {
    name: "Supper Rath",
    age:22,
};

//
let colors = ["red", "green", "blue"];

function sum(a, b) {
    console.log(a + b);
}
sum(3, 5);
sum(10, 20);

// Using String() function
console.log(String(false));
console.log(String(null));
console.log(String(undefined));
console.log(String(true));
console.log(String(123));
console.log(String(-45.67));
console.log(String(Symbol("id")));
console.log(String([1,2,3]));
console.log(String({ a: 1}));

// Using parseInt() -parses until a non-digit character
console.log(parseInt("123"));
console.log(parseInt("123px"));
console.log(parseInt(".  456. "));
console.log(parseInt("12.34"));
console.log(parseInt("abc123"));

//Using parseFloat() -parses decinal numbers
console.log(parseFloat("12.34")); //12.34