const display = document.getElementById("display");
const buttons = document.querySelectorAll(".btn");

let firstNumber = "";
let secondNumber = "";
let operator = "";
let result = "";

buttons.forEach(button => {
    button.addEventListener("click", () => {
        const value = button.textContent;

        // CLEAR
        if (button.classList.contains("clear")) {
            firstNumber = "";
            secondNumber = "";
            operator = "";
            display.textContent = "0";
            return;
        }

        // DELETE
        if (button.classList.contains("delete")) {
            if (secondNumber !== "") {
                secondNumber = secondNumber.slice(0, -1);
                display.textContent = firstNumber + " " + operator + " " + secondNumber;
            } else if (operator !== "") {
                operator = "";
                display.textContent = firstNumber;
            } else {
                firstNumber = firstNumber.slice(0, -1);
                display.textContent = firstNumber || "0";
            }
            return;
        }

        // NUMBER or DOT
        if (!isNaN(value) || value === ".") {
            if (operator === "") {
                if (value === "." && firstNumber.includes(".")) return;
                firstNumber += value;
                display.textContent = firstNumber;
            } else {
                if (value === "." && secondNumber.includes(".")) return;
                secondNumber += value;
                display.textContent = firstNumber + " " + operator + " " + secondNumber;
            }
            return;
        }

        // OPERATOR
        if (button.classList.contains("operator")) {
            if (firstNumber === "") return;
            operator = value;
            display.textContent = firstNumber + " " + operator;
            return;
        }

        // EQUAL
        if (value === "=") {
            const a = parseFloat(firstNumber);
            const b = parseFloat(secondNumber);

            if (isNaN(a) || isNaN(b)) return;

            switch (operator) {
                case "+":
                    result = a + b;
                    break;
                case "−":
                    result = a - b;
                    break;
                case "×":
                    result = a * b;
                    break;
                case "÷":
                    result = b === 0 ? "Error" : a / b;
                    break;
                case "%":
                    result = a % b;
                    break;
                default:
                    return;
            }

            display.textContent = result;
            firstNumber = result.toString();
            secondNumber = "";
            operator = "";
        }
    });
});
