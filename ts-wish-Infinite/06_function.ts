//========================================
//Functions

// function sayHello(): void{
//     console.log("Hello")
// }

// sayHello()

// const sayHello2 = (): void=>{
//     console.log("Hello 2")
// }

// sayHello2()

// const add = (num1: number, num2: number): void =>{
//     console.log(num1 + num2)
// }

// add(5, 7)

// const add2 = (num1: number, num2: number): number =>{
//     return num1 + num2
// }

// const addition = add2(30, 50)
// console.log(addition)

// function greet(name?: string){
//     console.log(`Hii ${name}`)
// }
// // greet("WishInfinite")
// greet()

//=========================================

// normal function
function greet():void{

    console.log("Hello, There!")
}

greet();

// function expression
let greetings = function():void{

    console.log("Hello, There! greetings")
}

greetings();

// arrow function
const greetArrow = ():void=>{
    console.log("Hello, There! greetArrow")
}

greetArrow();

// function with default parameter
const greetperson = (name: string = "Guest"):void=>{
    console.log(`Hello, ${name}`)
}

greetperson("WishInfinite");

// function with optional parameter
let printEmployeeDetails = (name: string, department: string,age?: number):void=>{
    console.log(`Employee Name: ${name}`)
    console.log(`Employee Department: ${department}`)
    if (age !== undefined) {
        console.log(`Employee Age: ${age}`)
    }
}

printEmployeeDetails("John", "IT")
printEmployeeDetails("Jane", "HR", 25)

// function with parameter 
let addition = (num1: number, num2: number): number => {
    return num1 + num2
}

console.log(addition(10, 20))

//// function with rest parameter
const sum = (...numbers: number[]): number => {
    return numbers.reduce((acc, num) => acc + num, 0)
}
console.log(sum(1, 2, 3, 4, 5))