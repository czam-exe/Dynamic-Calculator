// Get DOM elements
let justCalculated = false;
let display = document.getElementById("display");
let historyList = document.getElementById("historyList");
let angleMode = "DEG";
let memory = 0;
const clickSound = document.getElementById("clickSound");

// Sound effect
function playSound() {
  clickSound.currentTime = 0;
  clickSound.play();
}

// Append value to display
function appendValue(value) {
  playSound();
  if (value === 'PI') value = Math.PI;
  if (value === 'E') value = Math.E;
  display.value += value;
}

// Clear display
function clearDisplay() {
  playSound();
  display.value = "";
}

// Delete last character
function deleteLast() {
  playSound();
  display.value = display.value.slice(0, -1);
}

// Clear history
function clearHistory() {
  playSound();
  historyList.innerHTML = "";
}

// Clear all
function clearAll() {
  playSound();
  display.value = "";
  historyList.innerHTML = "";
  memory = 0;
}

// Toggle angle mode
function toggleAngleMode() {
  playSound();
  angleMode = angleMode === "DEG" ? "RAD" : "DEG";
  document.getElementById("angleMode").textContent = angleMode;
}

// Convert degrees to radians
function toRad(deg) {
  return deg * (Math.PI / 180);
}

function calculate() {
  playSound();
  try {
    let expr = display.value
      .replace(/sin\(/g, angleMode === "DEG" ? "Math.sin(toRad(" : "Math.sin(")
      .replace(/cos\(/g, angleMode === "DEG" ? "Math.cos(toRad(" : "Math.cos(")
      .replace(/tan\(/g, angleMode === "DEG" ? "Math.tan(toRad(" : "Math.tan(")
      .replace(/sqrt\(/g, "Math.sqrt(")
      .replace(/log10\(/g, "Math.log10(")
      .replace(/log\(/g, "Math.log(");

    let result = eval(expr);
    historyList.innerHTML += `<li>${display.value} = ${result}</li>`;
    display.value = result;

    // Clear display after 2 seconds
    setTimeout(() => {
      display.value = "";
    }, 1000);
  } catch {
    display.value = "Error";
    setTimeout(() => {
      display.value = "";
    }, 1200);
  }
}


// Memory functions
function memoryAdd() {
  playSound();
  memory += parseFloat(display.value || 0);
}

function memorySubtract() {
  playSound();
  memory -= parseFloat(display.value || 0);
}

function memoryRecall() {
  playSound();
  display.value += memory;
}

function memoryClear() {
  playSound();
  memory = 0;
}

// Keyboard support
document.addEventListener("keydown", function (e) {
  const key = e.key;

  if (!isNaN(key) || "+-*/().".includes(key)) {
    appendValue(key);
  } else if (key === "Enter") {
    calculate();
  } else if (key === "Backspace") {
    deleteLast();
  } else if (key === "Escape") {
    clearDisplay();
  }
});
