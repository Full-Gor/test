class Calculator {
    constructor() {
        this.currentOperand = '0';
        this.previousOperand = '';
        this.operator = null;
        this.shouldResetScreen = false;

        this.currentDisplay = document.querySelector('.current-operand');
        this.previousDisplay = document.querySelector('.previous-operand');

        this.init();
    }

    init() {
        document.querySelectorAll('.btn').forEach(btn => {
            btn.addEventListener('click', () => this.handleButton(btn));
        });

        document.addEventListener('keydown', (e) => this.handleKeyboard(e));
    }

    handleButton(btn) {
        const action = btn.dataset.action;
        const value = btn.dataset.value;

        switch (action) {
            case 'number':
                this.appendNumber(value);
                break;
            case 'operator':
                this.setOperator(value);
                break;
            case 'calculate':
                this.calculate();
                break;
            case 'clear':
                this.clear();
                break;
            case 'delete':
                this.delete();
                break;
            case 'decimal':
                this.appendDecimal();
                break;
            case 'percent':
                this.percent();
                break;
        }

        this.updateDisplay();
    }

    handleKeyboard(e) {
        if (e.key >= '0' && e.key <= '9') {
            this.appendNumber(e.key);
        } else if (e.key === '.') {
            this.appendDecimal();
        } else if (e.key === '+' || e.key === '-' || e.key === '*' || e.key === '/') {
            this.setOperator(e.key);
        } else if (e.key === 'Enter' || e.key === '=') {
            e.preventDefault();
            this.calculate();
        } else if (e.key === 'Escape') {
            this.clear();
        } else if (e.key === 'Backspace') {
            this.delete();
        } else if (e.key === '%') {
            this.percent();
        }

        this.updateDisplay();
    }

    appendNumber(number) {
        if (this.shouldResetScreen) {
            this.currentOperand = '';
            this.shouldResetScreen = false;
        }

        if (this.currentOperand === '0' && number !== '0') {
            this.currentOperand = number;
        } else if (this.currentOperand !== '0') {
            this.currentOperand += number;
        }
    }

    appendDecimal() {
        if (this.shouldResetScreen) {
            this.currentOperand = '0';
            this.shouldResetScreen = false;
        }

        if (!this.currentOperand.includes('.')) {
            this.currentOperand += '.';
        }
    }

    setOperator(op) {
        if (this.operator && !this.shouldResetScreen) {
            this.calculate();
        }

        this.operator = op;
        this.previousOperand = this.currentOperand;
        this.shouldResetScreen = true;
    }

    calculate() {
        if (!this.operator || this.shouldResetScreen) return;

        const prev = parseFloat(this.previousOperand);
        const current = parseFloat(this.currentOperand);
        let result;

        switch (this.operator) {
            case '+':
                result = prev + current;
                break;
            case '-':
                result = prev - current;
                break;
            case '*':
                result = prev * current;
                break;
            case '/':
                if (current === 0) {
                    this.currentOperand = 'Erreur';
                    this.previousOperand = '';
                    this.operator = null;
                    return;
                }
                result = prev / current;
                break;
            default:
                return;
        }

        this.currentOperand = this.formatResult(result);
        this.previousOperand = '';
        this.operator = null;
    }

    formatResult(number) {
        if (Number.isInteger(number)) {
            return number.toString();
        }
        return parseFloat(number.toFixed(10)).toString();
    }

    clear() {
        this.currentOperand = '0';
        this.previousOperand = '';
        this.operator = null;
        this.shouldResetScreen = false;
    }

    delete() {
        if (this.currentOperand === 'Erreur') {
            this.clear();
            return;
        }

        if (this.currentOperand.length === 1) {
            this.currentOperand = '0';
        } else {
            this.currentOperand = this.currentOperand.slice(0, -1);
        }
    }

    percent() {
        const current = parseFloat(this.currentOperand);
        this.currentOperand = this.formatResult(current / 100);
    }

    getOperatorSymbol() {
        const symbols = {
            '+': '+',
            '-': '−',
            '*': '×',
            '/': '÷'
        };
        return symbols[this.operator] || '';
    }

    updateDisplay() {
        this.currentDisplay.textContent = this.currentOperand;

        if (this.operator) {
            this.previousDisplay.textContent = `${this.previousOperand} ${this.getOperatorSymbol()}`;
        } else {
            this.previousDisplay.textContent = '';
        }
    }
}

new Calculator();
