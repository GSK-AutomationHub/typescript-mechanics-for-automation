
let io: number = 1;

while (io <= 5) {
console.log(io);
io++;
}

console.log("While loop completed.");

let jo: number = 1;

do {
    console.log(jo);
    jo++;
} while (jo <= 3);

console.log("Do-while loop completed.");

let x: number = 5;
while (x < 5) {
console.log("Inside while loop"); // Won't run because x is not < 5
}

do {
console.log("Inside do-while loop"); // Runs once before checking condition
} while (x < 5);


/////////    Problem Statements   ///////////

// Write a program to calculate the sum of the first 10 natural numbers using a while loop.

let sum:number = 0;
let i:number = 1;

while(i<=10){
    sum += i;
    i += 1;
}

console.log(`sum of first 10 natural numbers is ${sum}`)

// Write a program to calculate the factorial of a given number using a while loop.

let num:number = 10;

let fact:number = 1;
let j:number = num;

while(j > 1){
    fact = fact * j;
    j -= 1;

}

console.log(`factorial of ${num} is ${fact}`)

// Write a program to reverse a given number using a while loop.

let numberToReverse:number = 12345;
let reversedNumber:number = 0;

while(numberToReverse > 0){
    let digit:number = numberToReverse % 10 // Get last digit
    reversedNumber = reversedNumber * 10 + digit
    numberToReverse = Math.floor(numberToReverse / 10) // Removes last digit
}

console.log(`the reversed number is ${reversedNumber}`)

// Write a program to check if a given number is a prime number using a while loop.

let primeNumber:number = 29;
let isPrime:boolean = true;
let k:number = 2;

while(k * k <= primeNumber){
    if(primeNumber % k === 0){
        isPrime = false;
        break;
    }
    k += 1;
}

console.log(primeNumber, "is", isPrime ? 'prime number' : 'not prime number')

// Write a program to find the largest digit in a given number using a while loop.

let originalNumber:number = 532140;
let largestDigit = 0;

while(originalNumber > 0){
    let digit:number = originalNumber % 10 // Get last digit
    if(digit > largestDigit){
        largestDigit = digit;
    }
    originalNumber = Math.floor(originalNumber / 10) // Remove last digit
}

console.log(`the largest digit in given number is ${largestDigit}`)

// Write a program to check if a given number is a palindrome using a while loop.

let givenNumber:number = 12345;
let numberToCheck:number = givenNumber;
let reversedPalindrome:number = 0;

while(numberToCheck > 0){
    let digit:number = numberToCheck % 10 // Get last digit
    reversedPalindrome = reversedPalindrome * 10 + digit
    numberToCheck = Math.floor(numberToCheck / 10) // Remove last digit
}
if ( reversedPalindrome === givenNumber){
    console.log(`The given number ${givenNumber} is palindrome number`)
} else {
     console.log(`The given number ${givenNumber} is not palindrome number`)
}

// Write a program to print numbers from 1 to 10 using a do-while loop.

let count:number = 1
do{
    console.log(count);
    count++
} while(count<=10);

// Perform basic arithmetic operations until the user chooses to exit

let userChoice: string;
let num1: number;
let num2: number;
let result: number;
let operation: string;

do {
    // Taking user input (mocked here since TypeScript doesn't support prompt directly)
    num1 = 10; // Example value
    num2 = 5;  // Example value
    operation = "+"; // Example operation (can be "+", "-", "*", "/")

    switch (operation) {
        case "+":
            result = num1 + num2;
            console.log(`${num1} + ${num2} = ${result}`);
            break;
        case "-":
            result = num1 - num2;
            console.log(`${num1} - ${num2} = ${result}`);
            break;
        case "*":
            result = num1 * num2;
            console.log(`${num1} * ${num2} = ${result}`);
            break;
        case "/":
            if (num2 !== 0) {
                result = num1 / num2;
                console.log(`${num1} / ${num2} = ${result}`);
            } else {
                console.log("Division by zero is not allowed.");
            }
            break;
        default:
            console.log("Invalid operation.");
    }

    // Mock user choice (replace with actual input handling in a real app)
    userChoice = "n"; // "y" to continue, "n" to exit

} while (userChoice === "y");