
// var, let, const declaration, reassignment, redeclaration

var a = 10;
console.log(a); // 10

var a = 20; // redeclaring variable a
console.log(a); // 20 

a = 30; // reassigning variable a
console.log(a); // 30

let b = 30;
console.log(b); // 30
// let b = 40; // error: Identifier 'b' has already been declared
b = 40; // reassigning variable b
console.log(b); // 40

const c = 50;
console.log(c); // 50
// const c = 60; // error: Identifier 'c' has already been declared
// c = 60; // error: Cannot assign to 'c' because it is a constant



// var, let, const scope

function varExample(){

    if(true){
        var x = 10;
        let y = 20;
        const z = 30;
        console.log(x); // 10
        console.log(y); // 20
        console.log(z); // 30
    }

    console.log(x); // 10
    //console.log(y); // 20
    //console.log(z); // 30
}

varExample();

// hoisting

//console.log(d); 
// var d is hoisted to the top of its scope and initialized with undefined
var d = 100; // undefined
console.log(d); // 100

//console.log(e); // error: Cannot access 'e' before initialization
let e = 200;
console.log(e); // 200

//console.log(f); // error: Cannot access 'f' before initialization
const f = 300;
console.log(f); // 300
