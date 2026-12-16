//=============================================================
//Conditions (if / else)
// let age : number = 29

// if(age >= 18){
//     console.log("Adult")
// }else{
//     console.log("Minor")
// }

// const a : number = 5
// const b: number = 5
// if(a===b){
//     console.log("a is equal to b")
// }else if(a > b){
//     console.log("a is greater")
// }else if(b > a){
//     console.log("b is greater")
// }else{
//     console.log("Invalid Numbers")
// }

//=============================================

// ternary operator
let age : number = 29

let result = age >= 18 ? "Adult" : "Minor"
console.log(result)

const a : number = 5
const b : number = 5

// ternary operator multiple conditions
let result2 = 
    a === b ? "a is equal to b":
        a > b ? "a is greater" : 
            b > a ? "b is greater" : "Invalid Numbers"
console.log(result2)