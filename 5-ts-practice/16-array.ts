/*
TypeScript Arrays
-----------------
An array in TypeScript is a special type of variable that can store multiple values. 
These values can be of the same type or a combination of different types.

Declaring an Array
------------------
Arrays in TypeScript can be declared in two main ways:
• Using square brackets ([]) (array literal syntax).
• Using Array<Type> (generic array syntax).

*/

let names: string[] = []; // Declaration of an empty string array

// Initializing values into the array
names[0] = "john";
names[1] = "smith";
names[2] = "peter";

// Alternative way to initialize an array
let names2: string[] = ["john", "smith", "peter", "scott"];

// Approach 2: Generic Array Syntax
let empNames: Array<string> = ["john", "smith", "peter", "scott"]; // Array of strings
let empIds: Array<number> = [101, 102, 103, 104]; // Array of numbers
let data: Array<string | number> = ["john", "smith", 101, 102]; // Union type (string or number)
let data2: Array<any> = [1, "john", true, null]; // Array allowing multiple data types

// Accessing Array Elements
console.log(names); // Output: ['john', 'smith', 'peter', 'scott']
console.log(names[1]); // Output: smith
console.log(names[4]); // Output: undefined (index out of bounds)

// Iterating Over an Array
//There are multiple ways to loop through an array:

//Using a for loop
for (let i = 0; i < empNames.length; i++) {
console.log(empNames[i]);
}

//Using for...in loop (indexes)
for (let i in empIds) {
console.log(empIds[i]); // 'i' represents index
}

//Using for...of loop (values)
for (let element of data) {
console.log(element); // 'element' represents actual array values
}

// Passing an Array to a Function

// Example: Searching for an Element in an Array

function searchElement(ele: number, arr: number[]): boolean {
    for (let i = 0; i < arr.length; i++) {
        if (arr[i] === ele) {
            return true; // Element found
        }
    }
    return false; // Element not found
}

let arr: number[] = [10, 20, 30, 40, 50];
console.log(searchElement(20, arr)); // Output: true
console.log(searchElement(100, arr)); // Output: false

// Function Returning an Array

// Example: Capitalizing Words in an Array

function capitalizeWords(arr: string[]): string[] {
    let result: string[] = [];
    for (let i = 0; i < arr.length; i++) {
        result[i] = arr[i].toUpperCase();
    }
    return result;
}
let words: string[] = ["hello", "world", "typescript"];
console.log(capitalizeWords(words)); // Output: ["HELLO", "WORLD", "TYPESCRIPT"]