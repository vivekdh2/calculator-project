// --- Global variables ---
let firstOperand = '';
let secondOperand = '';
let currentOperation = null;
let shouldResetDisplay = false;
const display = document.getElementById('display-text');

// --- Event Listeners ---
document.addEventListener('DOMContentLoaded', () => {
    // Attach listeners to all buttons
    const numbers = document.querySelectorAll('.number');
    const operators = document.querySelectorAll('.operator');
    const equalsBtn = document.getElementById('equals');
    const clearBtn = document.getElementById('clear');
    const deleteBtn = document.getElementById('delete');

    numbers.forEach(button => button.addEventListener('click', () => appendNumber(button.textContent)));
    operators.forEach(button => button.addEventListener('click', () => setOperation(button.dataset.op)));
    equalsBtn.addEventListener('click', evaluate);
    clearBtn.addEventListener('click', clear);
    deleteBtn.addEventListener('click', deleteNumber);
});

// --- Core Functions ---
function appendNumber(number) {
    if (shouldResetDisplay) {
        display.textContent = '';
        shouldResetDisplay = false;
    }
    if (display.textContent === '0' && number !== '.') display.textContent = '';
    display.textContent += number;
}

function setOperation(op) {
    if (currentOperation !== null) evaluate(); // Chain operations
    firstOperand = display.textContent;
    currentOperation = op;
    shouldResetDisplay = true; // Ready for the next number
}

function clear() {
    display.textContent = '0';
    firstOperand = '';
    secondOperand = '';
    currentOperation = null;
}

function deleteNumber() {
    display.textContent = display.textContent.slice(0, -1);
    if (display.textContent === '') display.textContent = '0';
}

// --- The "Backend" Communication ---
async function evaluate() {
    if (currentOperation === null || shouldResetDisplay) return;
    
    secondOperand = display.textContent;

    // 1. Prepare data to send to the backend
    const calculationData = {
        num1: parseFloat(firstOperand),
        num2: parseFloat(secondOperand),
        operation: currentOperation
    };

    console.log("Sending to backend:", calculationData);

    try {
        // 2. "fetch" is how frontend JS talks to a backend
        const response = await fetch('http://localhost:3000/calculate', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(calculationData)
        });

        if (!response.ok) {
            throw new Error('Calculation failed');
        }

        const data = await response.json();

        // 3. Update the display with the backend's answer
        display.textContent = data.result;
        firstOperand = data.result.toString();
        currentOperation = null;
        shouldResetDisplay = true;

    } catch (error) {
        console.error("Error:", error);
        display.textContent = "Error";
    }
}