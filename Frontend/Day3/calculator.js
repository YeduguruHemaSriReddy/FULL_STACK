function add(a, b) {
    return a + b;
}

function sub(a, b) {
    return a - b;
}

function mul(a, b) {
    return a * b;
}

function div(a, b) {
    if (b === 0) {
        return 'Error: Division by zero';
    }
    return a / b;
}
console.log(add(5, 3));
console.log(sub(5, 3));
console.log(mul(5, 3));
console.log(div(5, 3));



//Calculator using if conditions
let num1 = 10;
let num2 = 5;
let operator = '+'; // Change this to '-', '*', or '/' for other operations

let result;
if (operator === '+') {
	result = num1 + num2;
} else if (operator === '-') {
	result = num1 - num2;
} else if (operator === '*') {
	result = num1 * num2;
} else if (operator === '/') {
	if (num2 === 0) {
		result = 'Error: Division by zero';
	} else {
		result = num1 / num2;
	}
} else {
	result = 'Invalid operator';
}
console.log('Result:', result);
