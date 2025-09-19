// Sample JavaScript program using Array operations

// Create an array (like a list)
let fruits = ["Apple", "Banana", "Mango"];
console.log("Initial array:", fruits);

// push → add element at the end
fruits.push("Orange");
console.log("After push:", fruits);

// pop → remove element from the end
let lastFruit = fruits.pop();
console.log("After pop:", fruits, "| Removed:", lastFruit);

// unshift → add element at the beginning
fruits.unshift("Grapes");
console.log("After unshift:", fruits);

// shift → remove element from the beginning
let firstFruit = fruits.shift();
console.log("After shift:", fruits, "| Removed:", firstFruit);

// Access elements by index
console.log("First element:", fruits[0]);
console.log("Second element:", fruits[1]);

// Length of array
console.log("Array length:", fruits.length);
