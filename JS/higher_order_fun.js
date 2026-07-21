
function repeat(n, action){
    for(let i = 0; i< n; i++){
        action(i);
    }
}

repeat(3, (i) => console.log(`Action ${i}`));

// Closures & callbacks
function createCounter(){
    let count = 0;
    return {
        increment:() => ++count,
        decrement:() => --count,
        getCount: () => count,
    };
}

const counter = createCounter();
console.log(counter.increment());
console.log(counter.getCount());

