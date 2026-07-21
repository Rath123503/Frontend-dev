// let globalVar = "I am global!";

// function printGlobal() {
//     console.log(globalVar); // Accessible inside a function
// }

// printGlobal();
// console.log(globalVar); // Accessible outdite

// let globalMessage ="I am global";

// function outer() {
//     let outerMessage = "I am in outer function!";
    
//     function inner(){
//         let innerMessage = "I am in inner function!";
//         console.log(innerMessage);// Found in local (inner)
//         console.log(outerMessage);//Found in outer(scope chain)
//         console.log(globalMessage);//Found in global (scope chain)

//     }
//     inner();
// }
// outer();

// Closurec in JS
function createCounter(){
    let count = 0; // private variable

    return {
        increment: function(){
            count++;
            console.log(count);
        },
        decrement: function(){
            count--;
            console.log(count)
        }
    };
}

const counter = createCounter();
counter.increment(); // 1
counter.increment(); //2
counter.decrement(); //1

//greet
function greet(name) {
    console.log("Hello," + name + "!");
}

greet("Alice");
greet("Bob");
greet("Rath");

// Show Favorite Color
function showFavoriteColor(){
    let color = "Blue";
    console.log("My favorite color is "+ color + ".");
}

showFavoriteColor();
console.log(color); // This will cause an error