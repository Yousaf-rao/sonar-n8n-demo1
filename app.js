// app.js file

// Yeh ek function hai jo ek number ko double karta hai.
// Ismein koi galti nahi hai.
function doubleNumber(number) {
    return number * 2;
}

// Yeh function ek variable 'greeting' ko declare karta hai lekin
// usko kabhi use nahi karta. SonarQube ise "unused variable" ke roop mein pakdega.
function createGreeting(name) {
    let greeting = `Hello, ${name}!`;
    // 'greeting' yahaan use nahi hua.
    return 'Done.';
}

// Yeh function bohot lamba hai aur isme nested if-else statements hain.
// SonarQube isko "Cyclomatic Complexity" ya "Code Smell" ke roop mein highlight karega.
function calculateResult(value1, value2, operator) {
    if (operator === '+') {
        return value1 + value2;
    } else if (operator === '-') {
        return value1 - value2;
    } else if (operator === '*') {
        return value1 * value2;
    } else if (operator === '/') {
        if (value2 !== 0) {
            return value1 / value2;
        } else {
            console.error("Error: Division by zero");
            return null;
        }
    } else {
        console.error("Error: Invalid operator");
        return null;
    }
}

// 'calculateResult' function ko call karne ke liye:
// console.log(calculateResult(10, 5, '+'));
// console.log(calculateResult(10, 0, '/')); // Isse ek error aayega
