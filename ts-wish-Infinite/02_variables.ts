// Variables
// primitive types - number, string, boolean, null, undefined, any, symbol, bigint
// non-primitive types - class, function, array, tuple, object, enum, union, interface

// const nameValue:string ="WishInfinite"
// nameValue = "Test" // invalid, const variable cannot be reassigned
// console.log(nameValue)

// let url: string = 'www.wishinfinite.com'
// url='https://www.wishinfinite.com'
// console.log(url)

let name: string = "Ganesh";
console.log(name)

name = "Ramesh"; // valid
// name = 100; // invalid, incompatible type error

console.log("my name is " + name)
console.log(`my name is ${name}`) // template literal

const age: number = 30;
// age = 40; // invalid, const variable cannot be reassigned
console.log(`my age is ${age}`)


// var - function scoped, can be redeclared and reassigned
// let - block scoped, can be reassigned but cannot be redeclared
// const - block scoped, cannot be reassigned or redeclared

function variableScope():void{

    if(true){
        var varVariable = "I am a var variable";
        let letVariable = "I am a let variable";
        const constVariable = "I am a const variable";
        console.log(varVariable);
        console.log(letVariable);
        console.log(constVariable);
    }
        console.log(varVariable);
        // console.log(letVariable); // invalid, let variable is block scoped
        // console.log(constVariable); // invalid, const variable is block scoped
}

variableScope();


// hoisting 
// var variables are hoisted to the top of their scope, 
// let and const are not hoisted

//console.log(hoistedVar); // undefined
var hoistedVar = "I am a hoisted var variable";
console.log(hoistedVar); // "I am a hoisted var variable"

//console.log(hoistedLet); // ReferenceError: Cannot access 'hoistedLet' before initialization
let hoistedLet = "I am a hoisted let variable";
console.log(hoistedLet); // "I am a hoisted let variable"

//console.log(hoistedConst); // ReferenceError: Cannot access 'hoistedConst' before initialization
const hoistedConst = "I am a hoisted const variable";
console.log(hoistedConst); // "I am a hoisted const variable"