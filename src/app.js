import {
  chooseOperator,
  clearCalculator,
  createInitialState,
  deleteLast,
  inputDecimal,
  inputDigit,
  inputPercent,
  performCalculation,
  toggleSign,
} from "./calculator.js";

const display = document.querySelector("[data-display]");
const expression = document.querySelector("[data-expression]");
const historyList = document.querySelector("[data-history]");
const keypad = document.querySelector(".keypad");
const operatorButtons = document.querySelectorAll("[data-operator]");

let state = createInitialState();

function render() {
  display.value = state.error || state.displayValue;
  display.classList.toggle("is-error", Boolean(state.error));
  expression.textContent = state.expression || "\u00a0";

  operatorButtons.forEach((button) => {
    button.classList.toggle(
      "is-active",
      state.waitingForSecondOperand && button.dataset.operator === state.operator,
    );
  });

  historyList.innerHTML =
    state.history.length === 0
      ? '<li class="empty-history">暂无记录</li>'
      : state.history.map((item) => `<li>${item}</li>`).join("");
}

function handleAction(action, value) {
  switch (action) {
    case "digit":
      state = inputDigit(state, value);
      break;
    case "decimal":
      state = inputDecimal(state);
      break;
    case "operator":
      state = chooseOperator(state, value);
      break;
    case "equals":
      state = performCalculation(state);
      break;
    case "clear":
      state = clearCalculator(state);
      break;
    case "delete":
      state = deleteLast(state);
      break;
    case "toggle-sign":
      state = toggleSign(state);
      break;
    case "percent":
      state = inputPercent(state);
      break;
    default:
      return;
  }

  render();
}

keypad.addEventListener("click", (event) => {
  const button = event.target.closest("button");

  if (!button) {
    return;
  }

  if (button.dataset.digit) {
    handleAction("digit", button.dataset.digit);
    return;
  }

  if (button.dataset.operator) {
    handleAction("operator", button.dataset.operator);
    return;
  }

  handleAction(button.dataset.action);
});

window.addEventListener("keydown", (event) => {
  const key = event.key;

  if (/^[0-9]$/.test(key)) {
    handleAction("digit", key);
  } else if (key === ".") {
    handleAction("decimal");
  } else if (["+", "-", "*", "/"].includes(key)) {
    handleAction("operator", key);
  } else if (key === "Enter" || key === "=") {
    event.preventDefault();
    handleAction("equals");
  } else if (key === "Escape") {
    handleAction("clear");
  } else if (key === "Backspace") {
    handleAction("delete");
  } else if (key === "%") {
    handleAction("percent");
  }
});

render();
