
const loginForm = document.getElementById("login-form");
const studentIdInput = document.getElementById("student-id");
const passwordInput = document.getElementById("student-password");
const rememberCheckbox = document.querySelector(".remember-me");

// Form submit
loginForm.addEventListener("submit", function (event) {
  event.preventDefault(); // Page eka reload wena eka nawaththanawa

  const studentId = studentIdInput.value.trim().toUpperCase();
  const password = passwordInput.value.trim();
  const keepSignedIn = rememberCheckbox.checked;

  //  Student ID
  if (!studentId.startsWith("SC/")) {
    alert("Please enter a valid Student Registration Number (e.g. SC/2023/13482)");
    studentIdInput.focus();
    return;
  }

  //  Password 
  if (password.length < 6) {
    alert("Password must be at least 6 characters long.");
    passwordInput.focus();
    return;
  }

  // 3. Register wela inna user kenek nam e password eka check karanawa (Optional check)
  const savedUser = JSON.parse(localStorage.getItem("rsc_user_" + studentId));
  if (savedUser && savedUser.password !== password) {
    alert("Incorrect password! Please try again.");
    return;
  }

  // 4. Login una user ge details localStorage eke save karanawa (anith pages walata ganna)
  const currentUser = {
    id: studentId,
    role: "student",
    remember: keepSignedIn
  };
  localStorage.setItem("rsc_currentUser", JSON.stringify(currentUser));

  // sign in button
  window.location.href = "menu.html";
});

// "Reset Password" 
function openResetModal(event) {
  event.preventDefault();
  window.location.href = "password-reset.html";
}