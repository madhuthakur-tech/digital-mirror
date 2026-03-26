
// ============================
// 🔐 LOGIN FUNCTION
// ============================

function login() {
    let email = document.getElementById("loginEmail")?.value;
    let pass = document.getElementById("loginPass")?.value;

    if (!email || !pass) {
        alert("Enter all details");
    } else {
        window.location.href = "dashboard.html";
    }
}

// ============================
// 📝 SIGNUP FUNCTION
// ============================

function signup() {
    let name = document.getElementById("name")?.value;
    let email = document.getElementById("email")?.value;
    let pass = document.getElementById("password")?.value;

    if (!name || !email || !pass) {
        alert("Fill all details");
    } else {
        alert("Signup successful!");
        window.location.href = "login.html";
    }
}

// ============================
// 🚀 NAVIGATION FUNCTIONS
// ============================

function goToScreenTime() {
    window.location.href = "screen-time.html";
}

function goToLifeLost() {
    window.location.href = "life-lost.html";
}

function goToFuture() {
    window.location.href = "future.html";
}

function goToMoney() {
    window.location.href = "money.html";
}

function comingSoon() {
    alert("Feature coming soon!");
}

// ============================
// 📊 SCREEN TIME CALCULATION
// ============================

function calculateScreenTime() {
    let i = parseFloat(document.getElementById("insta")?.value) || 0;
    let y = parseFloat(document.getElementById("youtube")?.value) || 0;
    let o = parseFloat(document.getElementById("other")?.value) || 0;

    let total = i + y + o;

    let message = "";

    if (total > 8) {
        message = "⚠️ Too much screen time!";
    } else if (total > 4) {
        message = "😐 Moderate usage";
    } else {
        message = "✅ Good control!";
    }

    let resultEl = document.getElementById("result");
    if (resultEl) {
        resultEl.innerText = "Total: " + total + " hrs\n" + message;
    }
}

// ============================
// ⏳ LIFE LOST CALCULATION
// ============================

function calculateLife() {
    let h = parseFloat(document.getElementById("hours")?.value) || 0;

    let monthly = h * 30;
    let yearly = h * 365;

    let resultText =
        "Daily Lost: " + h + " hrs\n" +
        "Monthly Lost: " + monthly + " hrs\n" +
        "Yearly Lost: " + yearly + " hrs";

    if (yearly > 2000) {
        resultText += "\n⚠️ You are wasting a huge part of your life!";
    }

    let resultEl = document.getElementById("result");
    if (resultEl) {
        resultEl.innerText = resultText;
    }
}

// ============================
// 💰 MONEY EQUIVALENT (PRO)
// ============================

function calculateMoney() {
    let h = parseFloat(document.getElementById("hours")?.value) || 0;
    let rate = parseFloat(document.getElementById("rate")?.value) || 100;
    let interest = parseFloat(document.getElementById("interest")?.value) || 10;

    let daily = h * rate;
    let monthly = daily * 30;
    let yearly = daily * 365;
    let tenYear = yearly * 10;

    let futureValue = tenYear * Math.pow(1 + interest/100, 10);

    let resultText =
        "💸 Daily Loss: ₹" + daily.toLocaleString() + "\n\n" +
        "📆 Monthly Loss: ₹" + monthly.toLocaleString() + "\n\n" +
        "📅 Yearly Loss: ₹" + yearly.toLocaleString() + "\n\n" +
        "📊 10 Year Loss: ₹" + tenYear.toLocaleString() + "\n\n" +
        "📈 If Invested (" + interest + "%): ₹" + Math.round(futureValue).toLocaleString();

    if (yearly > 100000) {
        resultText += "\n\n⚠️ Huge financial loss!";
    }

    resultText += "\n\n💡 Reduce 1 hr/day → Save ₹" + (365 * rate).toLocaleString() + "/year 🚀";

    let resultEl = document.getElementById("result");
    if (resultEl) {
        resultEl.innerText = resultText;
    }
}

// ============================
// 🔙 BACK BUTTON
// ============================

function goBack() {
    window.location.href = "dashboard.html";
}