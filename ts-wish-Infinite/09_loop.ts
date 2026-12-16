//=============================================
//Loops

// for(let i = 0; i <=10; i++){
//     console.log(i)
// }

// for(let i=1; i<=10; i++){
//     console.log("WishInfinite")
// }

// let users: string[] = ["Ram", "WishInfinite", "Tom", "Trump"]

// for(const user of users){
//     console.log(user)
// }

//==================================

let users: string[] = ["Ram", "WishInfinite", "Tom", "Trump"]

for(let user of users){
    console.log(user)
}

for(let i in users){
    console.log(users[i])
}

users.forEach((user, index) => {
    console.log(`User at index ${index} is ${user}`)
})

users.map((user, index) => {
    console.log(`User at index ${index} is ${user}`)
})