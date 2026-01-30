console.log("STEP 2: IF-ELSE CONDITION");

let number = -10;

if (number > 0) {
    console.log("The number is positive.");
} else if (number < 0) {
    console.log("The number is negative.");
} else {
    console.log("The number is zero.");
}

console.log("\nSTEP 3: SWITCH STATEMENT");

let day = 5;

switch (day) {
    case 1: console.log("Sunday"); break;
    case 2: console.log("Monday"); break;
    case 3: console.log("Tuesday"); break;
    case 4: console.log("Wednesday"); break;
    case 5: console.log("Thursday"); break;
    case 6: console.log("Friday"); break;
    case 7: console.log("Saturday"); break;
    default: console.log("Invalid day number");
}

console.log("\nSTEP 4: LOOPS");

console.log("For Loop:");
for (let i = 1; i <= 5; i++) {
    console.log(i);
}

console.log("While Loop:");
let i = 1;
while (i <= 5) {
    console.log(i);
    i++;
}

console.log("Do...While Loop:");
let j = 1;
do {
    console.log(j);
    j++;
} while (j <= 5);

console.log("\nSTEP 5: BREAK AND CONTINUE");

console.log("Break at 3:");
for (let i = 1; i <= 5; i++) {
    if (i === 3) break;
    console.log(i);
}

console.log("Skip 3 using continue:");
for (let i = 1; i <= 5; i++) {
    if (i === 3) continue;
    console.log(i);
}

console.log("\nSTEP 6: SCOPE");

let globalVar = "I'm global!";

function scopeExample() {
    let localVar = "I'm local!";
    console.log(globalVar);
    console.log(localVar);
}

scopeExample();
