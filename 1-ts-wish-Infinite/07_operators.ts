
//=========================================
// Arithmetic Operators

// console.log(5 + 8)
// console.log(100 - 70)
// console.log(5 * 4)
console.log(10/3) // quotient
console.log(10%3) // remainder
console.log(10**3) // exponentiation
console.log( Math.floor(10/3)) //floor value
console.log( Math.ceil(10/3)) //ceil value

//=========================================
// Assignment Operators
let x: number = 5
x += 4 // equivalent to x = x + 4
x -= 2 // equivalent to x = x - 2
x *= 4 // equivalent to x = x * 4
x /= 2 // equivalent to x = x / 2
x %= 3 // equivalent to x = x % 3
x **= 2 // equivalent to x = x ** 2

//=========================================
// Increment/Decrement Operators

// post increment/ decrement operators (x++ / x--) 
let y: number = 5
let postIncrement = y++ 
console.log(postIncrement) // 5 first assign then increment
let postDecrement = y-- 
console.log(postDecrement) // 6 first assign then decrement

// pre increment/ decrement operators (++x/--x)
let z: number = 5
let preIncrement = ++z // first increment then assign
console.log(preIncrement) // 6
let preDecrement = --z // first decrement then assign
console.log(preDecrement) // 5

//==========================================
//Comparison Operators

// let a: number = 3
// let b: number = 9
// let val1: string = "WishInfinite"
// let val2: string = "WishInfinite"
// console.log( val1 === val2)
// console.log(val1 !== val2)
// console.log(a > b)
// console.log(a < b)
// console.log(a >= b)
// console.log(a <= b)

// == (Equality check, only compares value) → 10 == "10" → true
// != (Inequality check, only compares value) → 10 != "10" → false
// === (Identity check, compares value and type) → 10 === "10" → false
// !== (Non-identity check, compares value and type) → 10 !== "10" → true

//========================================
//Logical Operators

// let age: number = 15
// let isLoggedIn: boolean = false

// console.log(age>=18 && isLoggedIn)
// console.log(age>=18 || isLoggedIn)
// console.log(! (age>=18) )

//=============================================================