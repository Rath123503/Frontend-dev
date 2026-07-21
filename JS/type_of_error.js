// Runtime Errors
let number = 5;
number(); // Error: number is not a function

//logical Errors
// Wrong formula for area of rectangke
function area(width, height){
    return width + height; // should be width * height
}

console.log(area(5,10));

// Try catch
try {
    console.log("Hello");
} catch(error){
    console.log("This will NOT be caught.")// Syntax error stops code before running
}

// Throwing Custom Errors
// Syntax throw new Error("Your error message here");
function divide(a,b){
    if(a==0){
        throw new Error("Cannot divide by zero!");
    }return a / b;

}try {
    console.log(divide(10,0));
}catch (error){
    console.log("Error caugth: ", error.message);
}

//Debugging 
console.warn("This is just a warning, not an error!");

// Practice 1

function doubleNumber(input){
    const n = Number(input);
    if (number.isNaN(n)){
        throw new Error("Invalid number: " + input);
    }
    return n * 2;
}
try {
    console.log("Result:", doubleNumber("42"));
    console.log("Result:", doubleNumber("four"));
}catch(error){
    console.log("Eror:", error.message);
}

//Practice 2
let sum = 0;
for(let i = 1; i<=3; i++){
    console.log("i:",i);
    sum += i;
}
console.log("Sum: ",sum);
