const numbers = [ 1, 2, 3, 4, 5];
const doubled = numbers.map(num => num * 2);

console.log(doubled);

//
(function(...nums){
    const sum = nums.reduce((acc, curr) => acc + curr, 0);
})(1, 2, 3, 4, 5);