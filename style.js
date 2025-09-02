  
    function add(a, b) {
      return a + b;
    }
    function subtract(a, b) {
      return a - b;
    }
    function multiply(a, b) {
      return a * b;
    }
    function divide(a, b) {
      if (b === 0) {
        return "Error (Divide by 0)";
      }
      return a / b;
    }

    // Main function
    function calculate(operator) {
      let num1 = parseFloat(document.getElementById("num1").value);
      let num2 = parseFloat(document.getElementById("num2").value);
      let result;

      if (isNaN(num1) || isNaN(num2)) {
        result = "Please enter valid numbers";
      } else {
        if (operator === "+") {
          result = add(num1, num2);
        } else if (operator === "-") {
          result = subtract(num1, num2);
        } else if (operator === "*") {
          result = multiply(num1, num2);
        } else if (operator === "/") {
          result = divide(num1, num2);
        }
      }

      document.getElementById("result").innerHTML = "Result: " + result;
    }
  