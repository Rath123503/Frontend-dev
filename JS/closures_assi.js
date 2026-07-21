function createCounter(){
    let count = 0;
    return function(){
        count++;
        console.log(count);
    };
}

const counter = createCounter();
counter();
counter();
counter();

// 
function greet() {
    console.log("Hello, learner!");
}

function executeCallback(callback){
    callback();
}

executeCallback(greet);