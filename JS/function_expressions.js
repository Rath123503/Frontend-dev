const sayGodbye = function (){
    console.log("Goodbye from expression!");
};

sayGodbye();


// Higher-Order function
function filter(arr, predicate){
    const result = [];
    for(const element of arr){
        if(predicate(element)){
            result.push(element);
        }
    }
    return result
}

const numbers = [1, 2, 3, 4, 5];

const numbers = [1, 2, 3, 4, 5];
const evenNumbers = filter(numbers, function(n) {
    return n % 2 ==0;
});

console.log(evenNumbers);

// Arrow functions and this binding
const obj = {
    value: 42,
    regularFunction: function () {
        console.log("regularFunction this.value:", this?.value);

    },
    arrowFunction: () => {
        console.log("arrowFunction this.value:", this?.value);
    },
};

obj.regularFunction();
obj.arrowFunction();  // undefined or global value

const obj2 = {
    value: 100,
    method() {
        const innerArrow = () => {
            console.log("innerArrow this.value:", this.value);
        };
        innerArrow();
    },
};


//IIFE
(function (a, b){
    console.log(a + b);
})(5, 10);