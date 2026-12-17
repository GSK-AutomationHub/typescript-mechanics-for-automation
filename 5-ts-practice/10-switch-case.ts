
// switch statement
let day: number = 3;
switch (day) {
    case 1:
        console.log("Monday");
        break;
    case 2:
        console.log("Tuesday");
        break;
    case 3:
        console.log("Wednesday");
        break;
    case 4:
        console.log("Thursday");
        break;
    case 5:
        console.log("Friday");
        break;
    default:
        console.log("Invalid day");
}

let percentage: number = 85;

switch (true) {
    case percentage >= 90:
        console.log("Grade: A");
        break;
    case percentage >= 75:
        console.log("Grade: B");
        break;
    case percentage >= 50:
        console.log("Grade: C");
        break;
    default:
        console.log("Fail");
}
