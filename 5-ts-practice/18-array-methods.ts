
// push()
let fruits:string[] = ["Apple", "Banana", "Cherry"];
fruits.push("Date", "Blueberry");
console.log(fruits); // ["Apple", "Banana", "Cherry", "Date", "Blueberry"] 

// pop()
let vegetables:string[] = ["Carrot", "Broccoli", "Spinach"];
let removedVegetable:string | undefined = vegetables.pop();
console.log(removedVegetable); // Output: Spinach
console.log(vegetables); // Output: ["Carrot", "Broccoli"]

// shift()  
let colors:string[] = ["Red", "Green", "Blue"];
let removedColor:string | undefined = colors.shift();
console.log(removedColor); // Output: Red
console.log(colors); // Output: ["Green", "Blue"]

// unshift()
let animals:string[] = ["Dog", "Cat"];
animals.unshift("Elephant");
console.log(animals); // Output: ["Elephant", "Dog", "Cat"]
console.log(animals.length); // Output: 3

//concat()
let array1:number[] = [1, 2, 3];
let array2:number[] = [4, 5, 6];
let combinedArray:number[] = array1.concat(array2);
console.log(combinedArray); // Output: [1, 2, 3, 4, 5, 6]

//slice()
let numbers:number[] = [10, 20, 30, 40, 50, 60, 70, 80, 90];
let slicedNumbers:number[] = numbers.slice(1, 4);
console.log(slicedNumbers); // Output: [20, 30, 40]

//splice()
let fruits2:string[] = ["Apple", "Banana", "Cherry", "Date"];

// add elements without removal
fruits2.splice(1, 0, "Elderberry", "Fig");
console.log(fruits2); // Output: ["Apple", "Elderberry", "Fig", "Blueberry", "Date"]

// remove elements without replacement
fruits2.splice(2, 1); // Remove "Cantaloupe"
console.log(fruits2); // Output: ["Apple", "Blueberry", "Date"]

// remove & replace elements
fruits2.splice(1, 2, "Blueberry", "Cantaloupe");
console.log(fruits2); // Output: ["Apple", "Blueberry", "Cantaloupe", "Date"]

// In TypeScript/JavaScript, Array.prototype.splice() always returns an array 
// containing the deleted elements, not the modified array.

let x = ["a", "b", "c"]

let result1:string[] = x.splice(1, 0, "P", "Q")
console.log(result1, x)

result1 = x.splice(1, 2)
console.log(result1, x)


// indexOf()
let animals2:string[] = ["Dog", "Cat", "Elephant", "Cat"];
let index:number = animals2.indexOf("Cat");
console.log(index); // Output: 1
animals2.indexOf("Lion") === -1 ? console.log("Not found") : console.log("Found"); // Output: Not found

// lastIndexOf()
let animals3:string[] = ["Dog", "Cat", "Elephant", "Cat"];
let lastIndex:number = animals3.lastIndexOf("Cat");
console.log(lastIndex); // Output: 3

// includes()
let fruits3:string[] = ["Apple", "Banana", "Cherry"];
let hasBanana:boolean = fruits3.includes("Banana");
console.log(hasBanana); // Output: true
console.log(fruits3.includes("Date")); // Output: false

// toString()
let score:number[] = [10, 20, 30];
console.log(score.toString()); // Output: '10,20,30'


// forEach()
fruits2.forEach((fruit, index)=>{
    console.log(`fruit at index ${index} is ${fruit}`)
})

// map()
let dubleScore:number[] = score.map(item => item * 2)
console.log(dubleScore)

// reduce()
let totalScore:number = score.reduce((sum, score) => sum + score, 0)
console.log(totalScore)

// filter()
let multipleOfThree:number[] = numbers.filter(item => item % 3 === 0)
console.log(multipleOfThree)

// some()
console.log(numbers.some(item => item % 3 === 0)) // true

// every()
console.log(numbers.every(item => item % 3 === 0)) // true