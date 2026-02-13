// ===============================
// Q1. Divisible by 10
// ===============================
let num = 50;   // change value if needed

if (num % 10 === 0) {
    console.log("Q1: good");
} else {
    console.log("Q1: bad");
}


// ===============================
// Q2. User name & age (Template Literals)
// ===============================
let userName = prompt("Enter your name:");
let age = prompt("Enter your age:");

alert(`${userName} is ${age} years old.`);


// ===============================
// Q3. Switch statement (Quarter Months)
// ===============================
let quarter = 2;   // change from 1 to 4

switch (quarter) {
    case 1:
        console.log("Q3: January, February, March");
        break;
    case 2:
        console.log("Q3: April, May, June");
        break;
    case 3:
        console.log("Q3: July, August, September");
        break;
    case 4:
        console.log("Q3: October, November, December");
        break;
    default:
        console.log("Q3: Invalid Quarter");
}


// ===============================
// Q4. Golden String Check
// ===============================
let str = "Ananyaaa";   // change string if needed

if ((str[0] === 'A' || str[0] === 'a') && str.length > 5) {
    console.log("Q4: Golden String");
} else {
    console.log("Q4: Not a Golden String");
}


// ===============================
// Q5. Largest of 3 Numbers
// ===============================
let a = 10;
let b = 25;
let c = 15;

if (a >= b && a >= c) {
    console.log("Q5: Largest is " + a);
} else if (b >= a && b >= c) {
    console.log("Q5: Largest is " + b);
} else {
    console.log("Q5: Largest is " + c);
}


// ===============================
// Q6. Same Last Digit Check
// ===============================
let num1 = 32;
let num2 = 47852;

if (num1 % 10 === num2 % 10) {
    console.log("Q6: Both numbers have the same last digit");
} else {
    console.log("Q6: Last digits are different");
}
