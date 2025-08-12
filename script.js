function add() {
    const firstNumber = parseFloat(prompt("Enter the first number:"));
    const secondNumber = parseFloat(prompt("Enter the second number:"));
    const result = firstNumber + secondNumber;
    alert("The result is: " + result);
}

function subtract() {
  const firstNumber = parseFloat(prompt("Enter the first number:"));
  const secondNumber = parseFloat(prompt("Enter the second number:"));
  const result = firstNumber - secondNumber;
  alert("The result is: " + result);
}

function multiply() {
  const firstNumber = parseFloat(prompt("Enter the first number:"));
  const secondNumber = parseFloat(prompt("Enter the second number:"));
  const result = firstNumber * secondNumber;
  alert("The result is: " + result);
}

function divide() {
  const firstNumber = parseFloat(prompt("Enter the first number:"));
  const secondNumber = parseFloat(prompt("Enter the second number:"));
  const result = firstNumber / secondNumber;
  alert("The result is: " + result);
}

function simpleInterest() {
  const P = parseFloat(prompt('Enter the principle amount in $:'));
  const r = parseFloat(prompt('Enter the rate of interest in %:') / 100);
  const t = parseFloat(prompt('Enter the number of years:'));
  const totalAccruedAmount = P * (1 + r * t);
  const result = totalAccruedAmount - P;
  alert('The result is: ' + result);
}

function compoundInterest() {
  const P = parseFloat(prompt('Enter the principle amount in $:'));
  const R = parseFloat(prompt('Enter the rate of interest in %:') / 100);
  const N = parseFloat(
    prompt('Enter the number of times interest compound in a year:')
  );
  const nt = parseFloat(prompt('Enter the number of years:'));
  const result = P * Math.pow(1 + R / N, N * nt);
  alert('The result is: ' + result);
}