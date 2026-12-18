
for (let k: number = 1; k <= 5; k++) {
console.log(k);
}

console.log("For loop completed.");

// break Statement Programs

for (let n: number = 1; n <= 10; n++) {
if (n === 5) {
break; // Exits the loop when n is 5
}
console.log(n);
}

console.log("Loop exited using break statement at 5.");

// continue Statement Programs

for (let m: number = 1; m <= 5; m++) {
if (m === 3) {
continue; // Skips when m is 3
}
console.log(m);
}
console.log("Loop with continue statement completed by skipping 3.");



/////////    Problem Statements   ///////////


// 9. Print Multiples of 5 from 5 to 50
for (let i: number = 5; i <= 50; i += 5) {
    console.log(i);
}

// 10. Print Prime Numbers between 1 and 50
for (let num: number = 2; num <= 50; num++) {
    let isPrime: boolean = true;
    for (let j: number = 2; j < num; j++) {
        if (num % j === 0) {
            isPrime = false;
            break;
        }
    }
    if (isPrime) {
        console.log(num);
    }
}

// 11. Print Sum of Even Numbers between 1 and 20
let sumEven: number = 0;
for (let i: number = 2; i <= 20; i += 2) {
    sumEven += i;
}
console.log(sumEven);

// 12. Print Sum of Odd Numbers between 1 and 20
let sumOdd: number = 0;
for (let i: number = 1; i <= 20; i += 2) {
    sumOdd += i;
}
console.log(sumOdd);

// 13. Print Table of 7
for (let i: number = 1; i <= 10; i++) {
    console.log(`7 x ${i} = ${7 * i}`);
}

// 14. Print Numbers Divisible by 3 and 5 from 1 to 100
for (let i: number = 1; i <= 100; i++) {
    if (i % 3 === 0 && i % 5 === 0) {
        console.log(i);
    }
}

// 15. Count Number of Digits in a Number
let num: number = 12345;
let count: number = 0;
for (let n: number = num; n > 0; n = Math.floor(n / 10)) {
    count++;
}
console.log(count);

// 16. Find Sum of Digits in a Number
let sumDigits: number = 0;
for (let n: number = num; n > 0; n = Math.floor(n / 10)) {
    sumDigits += n % 10;
}
console.log(sumDigits);

// 17. Print Multiples of 7 between 1 and 100
for (let i: number = 7; i <= 100; i += 7) {
    console.log(i);
}

// 18. Calculate the sum of all even numbers from 1 to N
let N: number = 50; // Example value for N
let sumEvenN: number = 0;
for (let i: number = 2; i <= N; i += 2) {
    sumEvenN += i;
}
console.log(sumEvenN);



//////////    Continue  //////////////


// 19: Print odd numbers from 1 to 20 using a for loop
let num1: number;
for (num1 = 1; num1 <= 20; num1++) {
    if (num1 % 2 === 0) {
        continue; // Skip even numbers
    }
    console.log(num1);
}

// 20: Print numbers from 1 to 30, skipping multiples of 5 using a while loop
let num2: number = 1;
while (num2 <= 30) {
    if (num2 % 5 === 0) {
        num2++;
        continue; // Skip multiples of 5
    }
    console.log(num2);
    num2++;
}



//////////  break  //////////////////

// 21: Find and print the first even number between 1 and 10
let firstEven: number;

for (let i: number = 1; i <= 10; i++) {
    if (i % 2 === 0) {
        firstEven = i;
        console.log("First even number:", firstEven);
        break; // Exit loop once the first even number is found
    }
}

// 22: Print numbers from 1 to 30 but stop when a number greater than 15 is found
for (let num: number = 1; num <= 30; num++) {
    if (num > 15) {
        break; // Exit loop when number is greater than 15
    }
    console.log(num);
}