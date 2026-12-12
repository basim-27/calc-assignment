let num1 = Number(prompt("Enter first number:"));
let num2 = Number(prompt("Enter second number:"));

let operation = prompt("Choose an operation: add, subtract, multiply, divide");

if (operation === "add") {
    console.log("Addition:", num1 + num2);
}
else if (operation === "subtract") {
    console.log("Subtraction:", num1 - num2);
}
else if (operation === "multiply") {
    console.log("Multiplication:", num1 * num2);
}
else if (operation === "divide") {
    console.log("Division:", num1 / num2);
}
else {
    console.log("Invalid operation!");
}
