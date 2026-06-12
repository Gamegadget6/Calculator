function add(a,b){
    return a+b;
}

function subtract(a,b){
    return a-b;
}

function multiply(a,b){
    return a*b;
}

function divide(a,b){
    return a/b;
}

function operate(a,operator,b){
    switch(operator){
        case "+":
            return add(a,b);
        case "-":
            return subtract(a,b);
        case "*":
            return multiply(a,b);
        case "/":
            if (b == 0){
                return "Nice try!";
            }
            return divide(a,b);            
    }
}

let firstNumber = "";
let secondNumber = "";
let operator = "";

const calculatorContainer = document.querySelector("div.calculator");
calculatorContainer.addEventListener("click",(event) =>{

    if(event.target.classList.contains("num")){
        handleNumbers(event.target.textContent);
    }
    if(event.target.classList.contains("operator")){
        handleOperator(event.target.textContent);
    }
    if(event.target.classList.contains("equal")){
        calculateExpression();
    }
    if(event.target.classList.contains("clear")){
        clearSlate();
    }
})

const displayContainer = document.querySelector("div.display");
function handleNumbers(numStr){
    if(operator === ""){
            firstNumber += numStr;
        }
        else{
            secondNumber += numStr;
        }
    updateDisplay();
}

function handleOperator(oprStr){
    if(firstNumber !== "" && secondNumber !== "" && operator !== ""){
        calculateExpression();
    }
    
    operator = oprStr;
    updateDisplay();
}

function updateDisplay() {
    // Just glue your three variables together and shove them on the screen!
    displayContainer.textContent = firstNumber + operator + secondNumber;
}

function calculateExpression(){
    if (operator == "" || secondNumber == ""){
        return;
    }
    number1 = parseFloat(firstNumber);
    number2 = parseFloat(secondNumber);

    let result = operate(number1,operator,number2);
    // Divide by 0 shenanigans
    if (result == "Nice try!"){
        firstNumber = "";
        secondNumber = "";
        operator = "";
        displayContainer.textContent = "Nice try!";
        return;
    }
    // Round to three decimal places and display
    firstNumber = (Math.round(result * 1000) / 1000).toString();
    secondNumber = "";
    operator = "";
    displayContainer.textContent = firstNumber;
}

function clearSlate(){
    firstNumber = "";
    secondNumber = "";
    operator = "";
    updateDisplay();
}
