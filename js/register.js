const registerForm = document.querySelector(".reg-form");
const message = document.getElementById("message");

registerForm.addEventListener("submit", function (event) {
    // stop  refreshing when submit form
    event.preventDefault();

    // Input values tika gannawa
    const fullName = document.getElementById("fullName").value.trim();
    const studentNum = document.getElementById("student-num").value.trim().toUpperCase();
    const email = document.getElementById("email").value.trim();
    const password = document.getElementById("password").value;
    const confirmPassword = document.getElementById("confirmPassword").value;

    // check empty fields
    if (fullName === "" || studentNum === "" || email === "" || password === "" || confirmPassword === "") {
        showMessage("Please fill in all fields.", "red");
        return;
    }

    // Check Registration Number(Example: SC/CS/2025/12345)
    const regPattern = /^SC\/[A-Z]{2}\/20\d{2}\/\d{5}$/;
    if (!regPattern.test(studentNum)) {
        showMessage("Invalid Registration Number! Use format: SC/XX/20XX/XXXXX", "red");
        return;
    }

    // check Password
    if (password.length < 6) {
        showMessage("Password must be at least 6 characters long.", "red");
        return;
    }

    // confirming password
    if (password !== confirmPassword) {
        showMessage("Passwords do not match!", "red");
        return;
    }

    //finally login
    showMessage("Registration successful! Redirecting to login...", "green");
    registerForm.reset();

    setTimeout(function () {
        window.location.href = "../pages/login.html";
    }, 1500);
});

// Error / Success message 
function showMessage(text, color) {
    message.textContent = text;
    message.style.color = color;
    message.style.fontWeight = "bold";
    message.style.textAlign = "center";
    message.style.marginTop = "10px";
}