function append(value) {
  document.getElementById("display").value += value;
}

function clearDisplay() {
  document.getElementById("display").value = "";
}

function calculate() {
  const display = document.getElementById("display");
  try {
    display.value = eval(display.value);
  } catch {
    display.value = "Error";
  }
}

function square() {
  const display = document.getElementById("display");
  const num = parseFloat(display.value);
  if (!isNaN(num)) display.value = num ** 2;
}

function cube() {
  const display = document.getElementById("display");
  const num = parseFloat(display.value);
  if (!isNaN(num)) display.value = num ** 3;
}
