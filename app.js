let maximum = parseInt(prompt("Enter the maximum number!"));
while (!maximum) {
    maximum = parseInt(prompt("Enter a valid number!"));
}

const targetNumber = Math.floor(Math.random() * maximum) + 1;

let guess = prompt("Enter your first guess! (type 'q' to quit)");
let attempts = 1;
while (parseInt(guess) !== targetNumber) {
    if (guess === "q") break;
    guess = parseInt(guess);
    if(guess>targetNumber){
        guess = prompt("too high! enter a new guess!");
        attempts++;
    } else if (guess < targetNumber){
        guess = prompt("too low ! enter a new guess!");
        attempts++;
    } else {
        guess = prompt ("invalid guess. Please enter a number or q to quit.");
    }
}
if (guess=== "q") {
    console.log("ok,you quit!");
} else {
    console.log(`you got it! it took you ${attempts} guesses`)
}
