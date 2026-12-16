
//====================================

//Type
// type User = {
//     username: string;
//     password: string;
//     age: number
// }


// let userDetails: User = {
//     username: "WishInfinite",
//     password: "pass12",
//     age: 35
// }

// console.log(userDetails.password)

// type Status = "Pass" | "Fail" | "Skip"

// let testStatus: Status = "Skip"

//===================================

type Employee = {
    name: string;
    age: number;
    department: string;
    salary?: number; // optional property   
}

let amit: Employee = {
    name: "Amit",
    age: 30,
    department: "IT"
}

console.log(amit.name)
console.log(amit.salary) // undefined since salary is optional and not provided