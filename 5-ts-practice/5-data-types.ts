
let count:number = 25
console.log(count, typeof count) // 25 number

let name:string = "Alice"
console.log(name, typeof name) // Alice string

let isActive:boolean = true
console.log(isActive, typeof isActive) // true boolean

let height:undefined
console.log(height, typeof height) // 5.8 undefined

let value:null = null
console.log(value, typeof value) // null object

let data:any = 10
console.log(data, typeof data) // 10 number

/*
-----------------------
TypeScript Data Types
-----------------------

Primitive Types (Built-in Types)
--------------------------------

1. Number 
• Represents both integers and decimals (e.g., 42, 3.14).

2. String 
• Represents text data.
• Can be written in: Single quotes ('Hello')
• Double quotes ("Hello")
• Backticks (`Hello ${name}`) for template literals.

3. Boolean
• Represents true or false values.
• Used in conditions (e.g., if (isLoggedIn) {...}).

4. Null
• Represents an intentional empty value (let x = null).

5. Undefined
• Represents a variable declared but not assigned (let y; → y is undefined).

6. Any
• A flexible type that allows any value (disables TypeScript type safety checks).
• Avoid using unless necessary (let z: any = "Hello"; z = 10;).

7. Union Type
• Allows multiple types for a variable (let id: string | number = "123";).

8. Void
• Used for functions that don’t return anything (function log(): void { console.log("Hi"); }).

Non-Primitive Types (Objects & Custom Types)
---------------------------------------------
1. Array
2. Tuple
3. Class
4. Functions
5. Interface

Key Takeaways:
✔ Primitive types (number, string, boolean, etc.) are basic and hold single values. 
✔ Non-primitive types (Array, Class, Interface, etc.) are complex and hold structured data. 
✔ Avoid any when possible—use proper types for better code safety. 
✔ Union types (|) allow flexibility when a variable can be multiple types.

*/