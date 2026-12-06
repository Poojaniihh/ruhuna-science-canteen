document.addEventListener("DOMContentLoaded", () => {
    const loginForm = document.getElementById("staffLoginForm");
    const staffIdInput = document.getElementById("staffId");
    const passwordInput = document.getElementById("password");
    const errorMsg = document.getElementById("errorMsg");

    loginForm.addEventListener("submit", (event) => {
        event.preventDefault(); // Form eka nikanma reload wena eka nawaththanawa

        const staffId = staffIdInput.value.trim();
        const password = passwordInput.value.trim();

        // Validation check
        if (staffId === "" && password === "") {
            errorMsg.textContent = "Please enter your Staff ID and Password.";
            return;
        }

        if (staffId === "") {
            errorMsg.textContent = "Please enter your Staff ID.";
            staffIdInput.focus();
            return;
        }

        if (password === "") {
            errorMsg.textContent = "Please enter your Password.";
            passwordInput.focus();
            return;
        }

        // Error message 
        errorMsg.textContent = "";
        
        //link LiveKitchen.html 
        window.location.href = "../pages/LiveKitchen.html";
    });
});