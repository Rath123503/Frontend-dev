const result = (function (x, y) {
    return x + y;
})(5, 10);

console.log(result);

// IIFE
(function (){
    const secret = 'I am private';
    console.log(secret);
})();

console.log(secret); // ReferenceError: secret is not defined


// arguments object
function multiply() {
    let product = 1;
    for(let i = 0; i < arguments.length; i++){
        product *= arguments[i];
    }
    return product;
}

console.log(multiply(2, 3, 4));