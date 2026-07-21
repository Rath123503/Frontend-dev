// Export a constant
export const PI = 3.14159;

// Export a function to calculate pizza area

export function pizzaArea(radius){
    return PI * radius;
}

// Export a function to calculate price
export function pizzPrice(radius, pricePerSquareCm){
    return pizzaArea(radius) * pricePerSquareCm;
}

// index.js 
// Import the constant and function from utils.js
import { PI, pizzArea, pizzaPrice} from './utils.js';

console.log('Value of PI:', PI);
console.log('Area of a pizza with radius 10 cm: ', pizzArea(10), 'cm2');
console.log('Price of that pizza (at $0.05/cm2): $', pizzaPrice(10, 0.05));
