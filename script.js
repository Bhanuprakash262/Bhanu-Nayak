// Login
document.getElementById("loginForm").addEventListener("submit", function (e) {
    e.preventDefault();

    const username = document.getElementById("username").value;
    const btn = document.querySelector(".btn");

    btn.innerText = "VERIFYING...";

    setTimeout(() => {
     
        document.getElementById("login-section").style.display = "none";
        document.getElementById("dashboard").style.display = "block";
        document.getElementById("userDisplay").innerText = username;
    
     
    }, 800);
});

// BMI Calculation
function calculateHealth() {
    const age = document.getElementById("age").value;
    const height = document.getElementById("height").value / 100;
    const weight = document.getElementById("weight").value;

    if (!age || !height || !weight) {
        alert("Please fill all fields");
        return;
    }

    const bmi = (weight / (height * height)).toFixed(1);

    document.getElementById("emptyState").style.display = "none";
    document.getElementById("resultArea").style.display = "block";
    document.getElementById("bmiOutput").innerText = bmi;

    const badge = document.getElementById("statusBadge");
    const text = document.getElementById("suggestionText");

    if (bmi < 18.5) {
        badge.innerText = "UNDERWEIGHT";
        badge.style.background = "yellow";
        text.innerText = "Increase calorie intake and strength training.";
    } 
    else if (bmi <= 24.9) {
        badge.innerText = "NORMAL";
        badge.style.background = "lightgreen";
        text.innerText = "Maintain your healthy lifestyle.";
    } 
    else if (bmi <= 29.9) {
        badge.innerText = "OVERWEIGHT";
        badge.style.background = "orange";
        text.innerText = "Add cardio and monitor diet.";
    } 
    else {
        badge.innerText = "OBESE";
        badge.style.background = "red";
        text.innerText = "Consult a health professional.";
    }
}