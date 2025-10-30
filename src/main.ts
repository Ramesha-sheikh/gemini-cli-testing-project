const calculator = document.querySelector('.calculator') as HTMLDivElement;
const display = calculator.querySelector('.calculator-display') as HTMLInputElement;
const keys = calculator.querySelector('.calculator-keys') as HTMLDivElement;

let firstValue: string | null = null;
let operator: string | null = null;
let waitingForSecondValue = false;

keys.addEventListener('click', (e) => {
    const target = e.target as HTMLButtonElement;
    if (!target.matches('button')) return;

    const key = target.textContent;
    const action = target.dataset.action;

    if (!action) {
        if (waitingForSecondValue === true) {
            display.value = key as string;
            waitingForSecondValue = false;
        } else {
            display.value = display.value === '0' ? (key as string) : display.value + (key as string);
        }
    }

    if (action === 'add' || action === 'subtract' || action === 'multiply' || action === 'divide') {
        firstValue = display.value;
        operator = action;
        waitingForSecondValue = true;
    }

    if (action === 'decimal') {
        if (!display.value.includes('.')) {
            display.value += '.';
        }
    }

    if (action === 'clear') {
        display.value = '0';
        firstValue = null;
        operator = null;
        waitingForSecondValue = false;
    }

    if (action === 'calculate') {
        let result = '';
        if (firstValue && operator && display.value) {
            const secondValue = display.value;
            if (operator === 'add') {
                result = (parseFloat(firstValue) + parseFloat(secondValue)).toString();
            } else if (operator === 'subtract') {
                result = (parseFloat(firstValue) - parseFloat(secondValue)).toString();
            } else if (operator === 'multiply') {
                result = (parseFloat(firstValue) * parseFloat(secondValue)).toString();
            } else if (operator === 'divide') {
                result = (parseFloat(firstValue) / parseFloat(secondValue)).toString();
            }
        }
        display.value = result;
        firstValue = null;
        operator = null;
        waitingForSecondValue = false;
    }
});
