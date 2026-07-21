console.log("Start");

setTimeout(()=>{
    console.log("Timeout callback");
},0);

console.log("End");

//Callback function
function greet(name, callback){
    console.log(`Hello, ${name}!`);
    callback();
}

function sayGoodbye(){
    console.log("Goodbye!");
}

greet("Alice", sayGoodbye);

//setTimeout

console.log("Start");

setTimeout(()=> {
    console.log("This message runs after 2 seconds");
}, 2000);

console.log("End")

//Cancelling setTimeout
const timeoutId = setTimeout(() => {
    console.log("This won't run")
}, 3000);

clearTimeout.apply(timeoutId);

//setInterval()
let count = 0;
const intervalId = setInterval(()=>{
    count ++;
    console.log(`Interval number: ${count}`);

    if(count == 3){
        clearInterval(intervalId);
        console.log("Interval Stopped");
    }
},1000);