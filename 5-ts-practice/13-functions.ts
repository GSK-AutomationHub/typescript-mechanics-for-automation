

// named function - narmal function
function addNumbers(num1:number, num2:number):number{
    return num1 + num2;
}

let addition:number = addNumbers(5, 7)
console.log(addition)

// anonymous function - function expression
let multiplyNumbers = function(num1:number, num2:number):number{
    return num1 * num2;
}

console.log(multiplyNumbers(5, 7));

// lambda function - arrow function
let divideNumbers = (num1:number, num2:number):number => {
    return num1 / num2;
}

console.log(divideNumbers(10, 2));


// function with optional parameter
function greetUser(name:string, greeting?:string):string{
    if(greeting){
        return `${greeting}, ${name}!`;
    }
    return `Hello, ${name}!`;
}

console.log(greetUser("Alice"));
console.log(greetUser("Bob", "Good morning"));  

// function with default parameter
function calculateArea(length:number, width:number = 10):number{
    return length * width;
}   

console.log(calculateArea(5)); // Uses default width of 10
console.log(calculateArea(5, 20)); // Uses provided width of 20

// function with rest parameters
function sumAll(...numbers:number[]):number{
    return numbers.reduce((acc, curr) => acc + curr, 0);
}

console.log(sumAll(1, 2, 3, 4, 5)); // Output: 15

// callback function example
function performOperation(num1:number, num2:number, operation:(a:number, b:number) => number):number{
    return operation(num1, num2);
}

console.log(performOperation(10, 5, (a, b) => a + b)); // Output: 15    

function greet(name: string, callback: (message: string) => void): void {
    const message = `Hello, ${name}!`;
    callback(message);
}
// callback: (message: string) => void)
function showMessage(message: string): void {
    console.log(message);
}

greet("Alice", showMessage); // Output: Hello, Alice!


