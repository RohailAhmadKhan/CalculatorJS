const display = document.getElementById('display');
const buttons = document.querySelectorAll('button');

let justCalculated = false;
const operators = ['+', '-', '*', '/', '.', '**'];

// 🔹 Handle button clicks
buttons.forEach(button => {
  button.addEventListener('click', () => handleInput(button.textContent));
});

function handleInput(value) {
  // 🧹 Clear
  if (value === 'C') {
    display.textContent = '0';
    justCalculated = false;
    return;
  }

  // 🛑 If currently showing Error
  if (display.textContent === 'Error' && value !== 'C') {
    display.textContent = value;
    justCalculated = false;
    return;
  }

  // ⚙️ Insert functions — display only, don't eval yet
  const mathFunctions = ['sin', 'cos', 'tan', 'log', 'ln', 'exp', '√', '³√'];
  if (mathFunctions.includes(value)) {
    let func = value;
    if (value === '√') func = 'sqrt';
    if (value === '³√') func = 'cbrt';

    // 🧩 Replace leading 0 or Error instead of appending
    if (display.textContent === '0' || display.textContent === 'Error') {
      display.textContent = func + '(';
    } else {
      display.textContent += func + '(';
    }

    justCalculated = false;
    return;
  }

  // π and e constants (display pretty but eval correctly)
  if (value === 'π') {
    if (display.textContent === '0' || display.textContent === 'Error') {
      display.textContent = 'π';
    } else {
      display.textContent += 'π';
    }
    justCalculated = false;
    return;
  }

  if (value === 'e') {
    if (display.textContent === '0' || display.textContent === 'Error') {
      display.textContent = 'e';
    } else {
      display.textContent += 'e';
    }
    justCalculated = false;
    return;
  }

  // Power
  if (value === 'x²') {
    display.textContent += '**2';
    return;
  }

  if (value === 'xʸ') {
    display.textContent += '**';
    return;
  }

  // Evaluate
  if (value === '=') {
    evaluateExpression();
    return;
  }

  // Prevent multiple operators
  const lastChar = display.textContent.slice(-1);
  if (operators.includes(lastChar) && operators.includes(value)) return;

  // Continue after eval
  if (justCalculated) {
    if (operators.includes(value)) {
      display.textContent += value;
    } else {
      display.textContent = value;
    }
    justCalculated = false;
    return;
  }

  // Append normally
  if (display.textContent === '0' || display.textContent === 'Error') {
    display.textContent = value;
  } else {
    display.textContent += value;
  }
}

// 🔹 Evaluate expression safely
function evaluateExpression() {
  try {
    let expression = display.textContent;

    // Replace display symbols with JS equivalents
    expression = expression
      .replace(/π/g, 'Math.PI')
      .replace(/e/g, 'Math.E')
      .replace(/sin\(/g, 'Math.sin(')
      .replace(/cos\(/g, 'Math.cos(')
      .replace(/tan\(/g, 'Math.tan(')
      .replace(/log\(/g, 'Math.log10(')
      .replace(/ln\(/g, 'Math.log(')
      .replace(/exp\(/g, 'Math.exp(')
      .replace(/sqrt\(/g, 'Math.sqrt(')
      .replace(/cbrt\(/g, 'Math.cbrt(');

    const result = eval(expression);

    display.textContent = Number.isFinite(result) ? result : 'Error';
    justCalculated = true;
  } catch (err) {
    display.textContent = 'Error';
    justCalculated = false;
  }
}

// 🔹 Keyboard input
document.addEventListener('keydown', (event) => {
  const key = event.key;
  const button = [...buttons].find(btn => btn.textContent === key);

  if (button) {
    button.click();
    flashButton(button);
  }

  if (key === 'Enter' || key === '=') {
    evaluateExpression();
    event.preventDefault();
  }

  if (key === 'Backspace') {
    display.textContent = display.textContent.slice(0, -1) || '0';
  }

  if (key === 'Escape') {
    display.textContent = '0';
  }

  if (key === 'ArrowRight' || key === 'ArrowLeft') {
    const expandCheckbox = document.getElementById('expand-checkbox');
    if (expandCheckbox) expandCheckbox.checked = !expandCheckbox.checked;
  }
});

// 🔹 Visual button flash
function flashButton(button) {
  button.style.background = '#d0d5dc';
  button.style.color = 'black';
  setTimeout(() => {
    button.style.background = '';
    button.style.color = '';
  }, 150);
}
