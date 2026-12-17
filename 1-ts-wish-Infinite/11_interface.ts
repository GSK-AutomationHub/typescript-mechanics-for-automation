
//Interface

// interface User {
//     username: string;
//     password: string;
//     age: number
// }

// let userDetail: User = {
//     username: "WishInfinite",
//     password: "pass123",
//     age: 25
// }

// console.log(userDetail.username)

interface Employee {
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