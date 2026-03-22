function factorial() {
    let num = Number(document.getElementById("num").value);
    let resultText = document.getElementById("result");

    if (num === "" || isNaN(num)) {
        resultText.innerHTML = "⚠️ Please enter a valid number";
        return;
    }

    if (num < 0) {
        resultText.innerHTML = "❌ Negative numbers not allowed";
        return;
    }

    let fact = 1;

    for (let i = 1; i <= num; i++) {
        fact *= i;
    }

    resultText.innerHTML = `✅ Factorial of ${num} is ${fact}`;
}