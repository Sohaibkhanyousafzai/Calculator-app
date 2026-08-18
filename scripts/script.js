const historyEl = document.getElementById("history");
const resultEl = document.getElementById("result");

let currentValue = "0";
let firstOperand = null;
let operator = null;
let waitingForSecondOperand = false;

function updateScreen() {
  resultEl.textContent = currentValue;
  historyEl.textContent = operator
    ? `${formatNumber(firstOperand)} ${operator}`
    : "";
}

function formatNumber(value) {
  if (value === null) {
    return "";
  }
  return String(value);
}

function inputDigit(digit) {
  if (waitingForSecondOperand) {
    currentValue = digit;
    waitingForSecondOperand = false;
  } else {
    currentValue = currentValue === "0" ? digit : currentValue + digit;
  }
}

function inputDecimal() {
  if (waitingForSecondOperand) {
    currentValue = "0.";
    waitingForSecondOperand = false;
    return;
  }

  if (!currentValue.includes(".")) {
    currentValue += ".";
  }
}

function calculate(first, second, op) {
  switch (op) {
    case "+":
      return first + second;
    case "−":
      return first - second;
    case "×":
      return first * second;
    case "÷":
      return second === 0 ? 0 : first / second;
    default:
      return second;
  }
}

function handleOperator(nextOperator) {
  const inputValue = parseFloat(currentValue);

  if (operator && waitingForSecondOperand) {
    operator = nextOperator;
    return;
  }

  if (firstOperand === null) {
    firstOperand = inputValue;
  } else if (operator) {
    const result = calculate(firstOperand, inputValue, operator);
    firstOperand = result;
    currentValue = String(result);
  }

  operator = nextOperator;
  waitingForSecondOperand = true;
}

function handleEquals() {
  const inputValue = parseFloat(currentValue);

  if (operator === null || waitingForSecondOperand) {
    return;
  }

  const result = calculate(firstOperand, inputValue, operator);

  historyEl.textContent = `${formatNumber(firstOperand)} ${operator} ${formatNumber(inputValue)}`;
  currentValue = String(result);
  firstOperand = result;
  operator = null;
  waitingForSecondOperand = false;

  resultEl.textContent = currentValue;
  return;
}

function handleClear() {
  currentValue = "0";
  firstOperand = null;
  operator = null;
  waitingForSecondOperand = false;
}

function handleSign() {
  currentValue = String(parseFloat(currentValue) * -1);
}

function handlePercent() {
  currentValue = String(parseFloat(currentValue) / 100);
}

function handleDelete() {
  if (currentValue.length === 1) {
    currentValue = "0";
    return;
  }
  currentValue = currentValue.slice(0, -1);
}

document.querySelectorAll(".key").forEach(function (button) {
  button.addEventListener("click", function () {
    const digit = button.dataset.num;
    const action = button.dataset.action;

    if (digit !== undefined) {
      if (digit === ".") {
        inputDecimal();
      } else {
        inputDigit(digit);
      }
      updateScreen();
      return;
    }

    if (action === "operator") {
      handleOperator(button.dataset.operator);
      updateScreen();
      return;
    }

    if (action === "equals") {
      handleEquals();
      return;
    }

    if (action === "clear") {
      handleClear();
      updateScreen();
      return;
    }

    if (action === "sign") {
      handleSign();
      updateScreen();
      return;
    }

    if (action === "percent") {
      handlePercent();
      updateScreen();
      return;
    }

    if (action === "delete") {
      handleDelete();
      updateScreen();
      return;
    }
  });
});

updateScreen();