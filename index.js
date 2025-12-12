document.addEventListener("DOMContentLoaded", () => {
  document.querySelector("#calcBtn").addEventListener("click", () => {
    const n1 = parseInt(document.querySelector("#num1").value);
    const n2 = parseInt(document.querySelector("#num2").value);
    const operator = document.querySelector("#operator").value;
    const resultDiv = document.querySelector("#result");

    let result;
    switch (operator) {
      case "+":
        result = n1 + n2;
        break;
      case "-":
        result = n1 - n2;
        break;
      case "*":
        result = n1 * n2;
        break;
      case "/":
        result = n2 === 0 ? "error" : n1 / n2;
        break;
    }

    resultDiv.textContent = result;
  });
});
