const wrapper = document.querySelector('.wrapper');
const loginLink = document.querySelector('.login-link');
const registerLink = document.querySelector('.register-link');
const btnPopup = document.querySelector('.btnLogin-popup');
const iconClose = document.querySelector('.icon-close');

registerLink.addEventListener('click', ()=> {
	wrapper.classList.add('active');
});

loginLink.addEventListener('click', ()=> {
	wrapper.classList.remove('active');
});

btnPopup.addEventListener('click', ()=> {
	wrapper.classList.add('active-popup');
});

btnPopup.addEventListener('click', ()=> {
	wrapper.classList.add('active-popup');
});

iconClose.addEventListener('click', ()=> {
	wrapper.classList.remove('active-popup');
});


// Get both forms
const loginForm = document.getElementById("loginForm");
const registerForm = document.getElementById("registerForm");

// Email validation pattern
function validEmail(email) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}


// -------------------------------------
// LOGIN VALIDATION
// -------------------------------------
loginForm.addEventListener("submit", function(e) {
    e.preventDefault();

    const email = loginForm.querySelector("input[type='email']");
    const password = loginForm.querySelector("input[type='password']");

    if (!email.value.trim() || !password.value.trim()) {
        alert("Please fill in all login fields.");
        return;
    }

    if (!validEmail(email.value)) {
        alert("Please enter a valid email address.");
        return;
    }

    if (password.value.length < 6) {
        alert("Password must be at least 6 characters.");
        return;
    }

    // SUCCESS
    alert("Login successful!");
    window.location.href = "Cart.html";
});


// -------------------------------------
// REGISTRATION VALIDATION
// -------------------------------------
registerForm.addEventListener("submit", function(e) {
    e.preventDefault();

    const inputs = registerForm.querySelectorAll("input[type='text'], input[type='email'], input[type='password']");
    const email = registerForm.querySelector("input[type='email']");
    const password = registerForm.querySelector("input[type='password']");
    const terms = registerForm.querySelector("input[type='checkbox']");

    // Check required fields
    for (let input of inputs) {
        if (!input.value.trim()) {
            alert("Please complete all registration fields.");
            return;
        }
    }

    // Validate email
    if (!validEmail(email.value)) {
        alert("Please enter a valid email address.");
        return;
    }

    // Validate password
    if (password.value.length < 6) {
        alert("Password must be at least 6 characters.");
        return;
    }

    // Validate Terms & Conditions
    if (!terms.checked) {
        alert("You must agree to the Terms & Conditions.");
        return;
    }

    alert("Registration successful! You can now log in.");
    wrapper.classList.remove("active"); // switch back to login form
});
