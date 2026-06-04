import assert from "node:assert/strict";
import {
  calculate,
  chooseOperator,
  createInitialState,
  inputDecimal,
  inputDigit,
  inputPercent,
  performCalculation,
  toggleSign,
} from "../src/calculator.js";

function pressDigits(state, digits) {
  return digits.split("").reduce((nextState, digit) => inputDigit(nextState, digit), state);
}

let state = createInitialState();
state = pressDigits(state, "12");
state = chooseOperator(state, "+");
state = pressDigits(state, "8");
state = performCalculation(state);
assert.equal(state.displayValue, "20");
assert.equal(state.history[0], "12 + 8 = 20");

state = createInitialState();
state = pressDigits(state, "7");
state = chooseOperator(state, "*");
state = pressDigits(state, "6");
state = performCalculation(state);
assert.equal(state.displayValue, "42");

state = createInitialState();
state = pressDigits(state, "8");
state = chooseOperator(state, "/");
state = inputDigit(state, "0");
state = performCalculation(state);
assert.equal(state.error, "不能除以 0");

state = createInitialState();
state = inputDigit(state, "5");
state = inputDecimal(state);
state = inputDigit(state, "5");
state = toggleSign(state);
assert.equal(state.displayValue, "-5.5");

state = createInitialState();
state = pressDigits(state, "25");
state = inputPercent(state);
assert.equal(state.displayValue, "0.25");

assert.deepEqual(calculate(10, 4, "-"), { value: 6 });

console.log("所有计算器测试通过");
