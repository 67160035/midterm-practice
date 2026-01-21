// Global Variables
let display = "0";
let operand1 = null;
let operand2 = null;
let operator = null;
let history = [];

// Helpers
function updateDisplay() {
  document.getElementById("display").textContent = display || "0";
}

// 1️⃣ Append Digit
function appendDigit(digit) {
  if (display === "0" && digit === 0) return;

  if (display === "0") {
    display = String(digit);
  } else {
    display += digit;
  }
  updateDisplay();
}

// 2️⃣ Select Operator
function selectOperator(op) {
  if (operator !== null && display !== "") {
    calculate();
  }
  operand1 = Number(display);
  operator = op;
  display = "";
  updateDisplay();
}

// 3️⃣ Append Decimal
function appendDecimal() {
  if (display === "") {
    display = "0.";
  } else if (!display.includes(".")) {
    display += ".";
  }
  updateDisplay();
}

// 4️⃣ Calculate
function calculate() {
  if (operator === null || display === "") return;

  operand2 = Number(display);

  if (operator === "÷" && operand2 === 0) {
    alert("Cannot divide by zero");
    display = "0";
    updateDisplay();
    return;
  }

  let result;
  switch (operator) {
    case "+":
      result = operand1 + operand2;
      break;
    case "-":
      result = operand1 - operand2;
      break;
    case "×":
      result = operand1 * operand2;
      break;
    case "÷":
      result = operand1 / operand2;
      break;
  }

  const entry = `${operand1} ${operator} ${operand2} = ${result}`;
  history.push(entry);

  display = String(result);
  operator = null;
  operand1 = null;
  operand2 = null;

  updateDisplay();
  updateHistoryDisplay();
}

// 5️⃣ Clear All
function clearAll() {
  display = "0";
  operand1 = null;
  operand2 = null;
  operator = null;
  updateDisplay();
}

// 6️⃣ Update History
function updateHistoryDisplay() {
  const historyDiv = document.getElementById("history-list");
  historyDiv.innerHTML = "";

  history
    .slice(-10)
    .reverse()
    .forEach((item) => {
      const p = document.createElement("p");
      p.textContent = "• " + item;
      historyDiv.appendChild(p);
    });
}

// Event Listeners
for (let i = 0; i <= 9; i++) {
  document
    .getElementById(`btn-${i}`)
    .addEventListener("click", () => appendDigit(i));
}

document
  .getElementById("btn-add")
  .addEventListener("click", () => selectOperator("+"));
document
  .getElementById("btn-subtract")
  .addEventListener("click", () => selectOperator("-"));
document
  .getElementById("btn-multiply")
  .addEventListener("click", () => selectOperator("×"));
document
  .getElementById("btn-divide")
  .addEventListener("click", () => selectOperator("÷"));

document.getElementById("btn-decimal").addEventListener("click", appendDecimal);
document.getElementById("btn-equals").addEventListener("click", calculate);
document.getElementById("btn-clear").addEventListener("click", clearAll);
