//your JS code here. If required.
// 1. Load saved credentials on page load
document.addEventListener('DOMContentLoaded', () => {
    const usernameInput = document.getElementById('username');
    const passwordInput = document.getElementById('password');
    const rememberMeCheckbox = document.getElementById('remember-me');

    // Retrieve credentials from localStorage
    const savedUsername = localStorage.getItem('username');
    const savedPassword = localStorage.getItem('password');

    if (savedUsername && savedPassword) {
        // Populate fields and check the "Remember Me" box
        usernameInput.value = savedUsername;
        passwordInput.value = savedPassword;
        rememberMeCheckbox.checked = true;
        // Optionally update the button text to show the user is using saved data
        document.getElementById('login-button').textContent = "Login with saved credentials";
    }
});

// 2. Handle form submission (saving credentials)
document.getElementById('login-form').addEventListener('submit', function(event) {
    event.preventDefault(); // Prevent default form submission (page reload)

    const username = document.getElementById('username').value;
    const password = document.getElementById('password').value;
    const rememberMe = document.getElementById('remember-me').checked;

    if (rememberMe) {
        // Save credentials to localStorage
        localStorage.setItem('username', username);
        localStorage.setItem('password', password);
        console.log('Credentials saved to localStorage.');
    } else {
        // If "Remember Me" is unchecked, ensure any existing credentials are removed
        localStorage.removeItem('username');
        localStorage.removeItem('password');
        console.log('Credentials removed from localStorage.');
    }

    // This is where actual login/authentication logic would go.
    // For this problem, we just log a message to simulate a login.
    alert(`Logging in as: ${username}`);
    console.log(`Simulated Login successful for user: ${username}`);
});