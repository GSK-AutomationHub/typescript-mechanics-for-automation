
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