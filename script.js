// Sample JavaScript program using if, if...else, and switch

let number = 15;

// Example 1: if statement
if (number > 10) {
    console.log("The number is greater than 10");
}

// Example 2: if...else statement
if (number % 2 === 0) {
    console.log("The number is even");
} else {
    console.log("The number is odd");
}

// Example 3: switch statement
let day = 3;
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
    case 6:
        console.log("Saturday");
        break;
    case 7:
        console.log("Sunday");
        break;
    default:
        console.log("Invalid day");
        break;
}
