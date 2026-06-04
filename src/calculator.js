const MAX_INPUT_DIGITS = 14;
const MAX_HISTORY_ITEMS = 5;

const OPERATOR_LABELS = {
  "+": "+",
  "-": "-",
  "*": "×",
  "/": "÷",
};

export function createInitialState() {
  return {
    displayValue: "0",
    firstOperand: null,
    operator: null,
    waitingForSecondOperand: false,
    expression: "",
    history: [],
    error: "",
  };
}

export function inputDigit(state, digit) {
  const current = recoverFromError(state);

  if (current.waitingForSecondOperand) {
    return {
      ...current,
      displayValue: digit,
      waitingForSecondOperand: false,
    };
  }

  if (countInputDigits(current.displayValue) >= MAX_INPUT_DIGITS) {
    return current;
  }

  return {
    ...current,
    displayValue:
      current.displayValue === "0" ? digit : `${current.displayValue}${digit}`,
  };
}

export function inputDecimal(state) {
  const current = recoverFromError(state);

  if (current.waitingForSecondOperand) {
    return {
      ...current,
      displayValue: "0.",
      waitingForSecondOperand: false,
    };
  }

  if (current.displayValue.includes(".")) {
    return current;
  }

  return {
    ...current,
    displayValue: `${current.displayValue}.`,
  };
}

export function clearCalculator(state = createInitialState()) {
  return {
    ...createInitialState(),
    history: state.history ?? [],
  };
}

export function deleteLast(state) {
  const current = recoverFromError(state);

  if (current.waitingForSecondOperand) {
    return current;
  }

  const value = current.displayValue;
  const nextDisplay =
    value.length <= 1 || (value.startsWith("-") && value.length === 2)
      ? "0"
      : value.slice(0, -1);

  return {
    ...current,
    displayValue: nextDisplay,
  };
}

export function toggleSign(state) {
  const current = recoverFromError(state);

  if (current.displayValue === "0") {
    return current;
  }

  return {
    ...current,
    displayValue: current.displayValue.startsWith("-")
      ? current.displayValue.slice(1)
      : `-${current.displayValue}`,
  };
}

export function inputPercent(state) {
  const current = recoverFromError(state);
  const value = Number(current.displayValue);

  return {
    ...current,
    displayValue: formatNumber(value / 100),
  };
}

export function chooseOperator(state, nextOperator) {
  const current = recoverFromError(state);
  const inputValue = Number(current.displayValue);

  if (!OPERATOR_LABELS[nextOperator]) {
    return current;
  }

  if (current.operator && current.waitingForSecondOperand) {
    return {
      ...current,
      operator: nextOperator,
      expression: `${formatOperand(current.firstOperand)} ${operatorLabel(nextOperator)}`,
    };
  }

  if (current.firstOperand === null) {
    return {
      ...current,
      firstOperand: inputValue,
      operator: nextOperator,
      waitingForSecondOperand: true,
      expression: `${formatOperand(inputValue)} ${operatorLabel(nextOperator)}`,
    };
  }

  const calculation = calculate(current.firstOperand, inputValue, current.operator);

  if (calculation.error) {
    return buildErrorState(current, calculation.error);
  }

  const result = formatNumber(calculation.value);
  const historyLine = buildHistoryLine(
    current.firstOperand,
    inputValue,
    current.operator,
    result,
  );

  return {
    ...current,
    displayValue: result,
    firstOperand: calculation.value,
    operator: nextOperator,
    waitingForSecondOperand: true,
    expression: `${result} ${operatorLabel(nextOperator)}`,
    history: prependHistory(current.history, historyLine),
  };
}

export function performCalculation(state) {
  const current = recoverFromError(state);

  if (!current.operator || current.firstOperand === null) {
    return current;
  }

  const secondOperand = Number(current.displayValue);
  const calculation = calculate(current.firstOperand, secondOperand, current.operator);

  if (calculation.error) {
    return buildErrorState(current, calculation.error);
  }

  const result = formatNumber(calculation.value);
  const historyLine = buildHistoryLine(
    current.firstOperand,
    secondOperand,
    current.operator,
    result,
  );

  return {
    ...current,
    displayValue: result,
    firstOperand: null,
    operator: null,
    waitingForSecondOperand: true,
    expression: "",
    history: prependHistory(current.history, historyLine),
  };
}

export function calculate(firstOperand, secondOperand, operator) {
  switch (operator) {
    case "+":
      return { value: firstOperand + secondOperand };
    case "-":
      return { value: firstOperand - secondOperand };
    case "*":
      return { value: firstOperand * secondOperand };
    case "/":
      if (secondOperand === 0) {
        return { error: "不能除以 0" };
      }
      return { value: firstOperand / secondOperand };
    default:
      return { error: "未知运算符" };
  }
}

export function formatNumber(value) {
  if (!Number.isFinite(value)) {
    return "Error";
  }

  if (Object.is(value, -0)) {
    return "0";
  }

  const rounded = Number.parseFloat(Number(value).toPrecision(12));
  const absolute = Math.abs(rounded);
  const needsScientific =
    absolute !== 0 && (absolute >= 1_000_000_000_000 || absolute < 0.000000001);

  const formatted = needsScientific
    ? rounded.toExponential(6)
    : Number.parseFloat(rounded.toFixed(10)).toString();

  return formatted.length > 15 ? rounded.toExponential(6) : formatted;
}

export function operatorLabel(operator) {
  return OPERATOR_LABELS[operator] ?? operator;
}

function buildErrorState(state, message) {
  return {
    ...state,
    displayValue: "Error",
    firstOperand: null,
    operator: null,
    waitingForSecondOperand: true,
    expression: "",
    error: message,
  };
}

function buildHistoryLine(firstOperand, secondOperand, operator, result) {
  return `${formatOperand(firstOperand)} ${operatorLabel(operator)} ${formatOperand(
    secondOperand,
  )} = ${result}`;
}

function countInputDigits(value) {
  return value.replace(/[^0-9]/g, "").length;
}

function formatOperand(value) {
  return formatNumber(Number(value));
}

function prependHistory(history, item) {
  return [item, ...(history ?? [])].slice(0, MAX_HISTORY_ITEMS);
}

function recoverFromError(state) {
  if (!state.error) {
    return state;
  }

  return {
    ...createInitialState(),
    history: state.history,
  };
}
