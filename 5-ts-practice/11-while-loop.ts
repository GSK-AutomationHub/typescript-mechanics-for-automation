
let i: number = 1;

while (i <= 5) {
console.log(i);
i++;
}

console.log("While loop completed.");

let j: number = 1;

do {
    console.log(j);
    j++;
} while (j <= 3);

console.log("Do-while loop completed.");

let x: number = 5;
while (x < 5) {
console.log("Inside while loop"); // Won't run because x is not < 5
}

do {
console.log("Inside do-while loop"); // Runs once before checking condition
} while (x < 5);