


/*
const readline = require('readline-sync');

let password;
do {
    password = readline.question("Enter your password: ");

    if (
        password.length < 8 ||
        !/[A-Z]/.test(password)||
        !/[0-9]/.test(password)
    ) {
        console.log("Password must be at least 8 characters long, and include both an uppercase letter and a number.")
    }
} while (
    password.length >= 8 ||
    [A-Z]/.test(password) ||
    [0-9]/.test(password)
);

console.log("Aceess granted! High five!")
*/
const readline = require('readline-sync'); 

let password;
do {
    password = readline.question("Enter your password: ");

    if (
        password.length < 8 ||
        !/[A-Z]/.test(password) ||
        !/[0-9]/.test(password)
    ) {
        console.log("Sorry, password must be at least 8 characters and include an uppercase letter and a number.");
    }

} while (
    password.length < 8 ||
    !/[A-Z]/.test(password) ||
    !/[0-9]/.test(password)
);

console.log("Access granted! High five!");