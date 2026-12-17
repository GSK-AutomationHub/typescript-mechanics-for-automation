//===================================

//Classes

// class LoginPage {
//     // a: number = 20
//     nameValue: string
//     company: string
//     constructor(nameValue: string){
//         console.log("Inside LoginPage's constructor")
//         this.nameValue = nameValue
//         this.company = "YouTube"
//     }

//     login(): void{
//         console.log("Login Called")
//     }
// }

// const loginPageObj  = new LoginPage("WishInfinite")
// loginPageObj.login()
// console.log(loginPageObj.nameValue)
// console.log(loginPageObj.company)

///===============================


class Car {

    wheels: number;
    color: string;
    brand: string = "BMW"; // default value

    constructor(wheels: number, color: string, brand: string){
        console.log("Inside Car's constructor")
        this.wheels = wheels;
        this.color = color;
        this.brand = brand;
    }

    startCar(): void{
        console.log(`Car with ${this.wheels} wheels and color ${this.color} and brand ${this.brand} started`);
    }

    stopCar(): void{
        console.log(`Car with ${this.wheels} wheels and color ${this.color} and brand ${this.brand} stopped`);
    }

}

const bmw = new Car(4, "Black", "Audi") // constructor called
bmw.startCar();
bmw.stopCar();
