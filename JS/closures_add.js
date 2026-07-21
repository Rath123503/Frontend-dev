//Class back function
function makeAdder(x){
    return function(y){
        return x + y ;
    }
}

const add5= makeAdder(5);
console.log(add5(3));

function greet(name, callback){
    console.log(`Hello, ${name}!`);
    callback();
}

greet("Alice", ()=> console.log("Callback executed!"));

// Callbacks in Asynchrounous code

console.log("Start");

setTimeout(() =>{
    console.log("Inside callback after 2 seconds");
},2000);

console.log("End");