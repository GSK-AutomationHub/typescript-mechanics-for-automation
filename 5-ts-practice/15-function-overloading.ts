/**
Function Overloading in TypeScript
-----------------------------------
Function overloading allows you to define multiple versions of a function
with the same name but different parameters or return types.

Why Use Function Overloading?
-----------------------------
• Helps create functions that work differently based on input types.
• Improves code readability and reusability.

Basic Rules for Function Overloading
-------------------------------------
1. Define Overload Signatures: 
List all possible ways the function can be called.
2. Single Implementation Signature: 
There must be one actual function implementation that handles all cases.
3. Ensure Compatibility: 
The implementation must be compatible with all overload signatures.

 */

// Example 1

// Overload signatures
function display(value: number): string;
function display(value: string): string;
function display(value: boolean): string;

// Implementation function
function display(value: number | string | boolean): string {
return `Value is: ${value}`;
}

console.log(display(100)); // "Value is: 100"
console.log(display("Hello")); // "Value is: Hello"
console.log(display(true)); // "Value is: true"


// Example 2

// Overload signatures
function add(a: number, b: number): number;
function add(a: number, b: number, c: number): number;

// Implementation function
function add(a: number, b: number, c?: number): number {
return c !== undefined ? a + b + c : a + b;
}

console.log(add(2, 3)); // 5
console.log(add(2, 3, 4)); // 9


// Example 3

// Overload signatures
function combine(input1: string, input2: string): string;
function combine(input1: number, input2: number): number;

// Implementation function
function combine(input1: string | number, input2: string | number): string | number {
    if (typeof input1 === "string" && typeof input2 === "string") {
        return input1 + input2;
    } else if (typeof input1 === "number" && typeof input2 === "number") {
        return input1 + input2;
    } else {
        throw new Error("Incompatible types");
    }
}