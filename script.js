/* ----------------------------- */
/* MOBILE MENU TOGGLE */
/* ----------------------------- */

const menuButton = document.getElementById('menu-button');
const navLinks = document.querySelector('.nav-links');

menuButton.addEventListener('click', () => {
    // Toggle the nav menu
    if(navLinks.style.display!="flex"){
		navLinks.style.display="flex";
		
		setTimeout(function(){
			navLinks.style.display="none";
		},5000);
	}
	else{
		navLinks.style.display="none";
	}

    // Update icon
    if (navLinks.classList.contains('open')) {
        menuButton.textContent = "✕";
    } else {
        menuButton.textContent = "☰";
    }
});


/* ----------------------------- */
/* CONTACT FORM VALIDATION */
/* ----------------------------- */

const form = document.getElementById('contact-form');
const formMessage = document.getElementById('form-message');

form.addEventListener('submit', function (event) {
    event.preventDefault(); // Stop page refresh

    let name = document.getElementById('name').value.trim();
    let email = document.getElementById('email').value.trim();
    let message = document.getElementById('message').value.trim();

    // Validate empty fields
    if (name === "" || email === "" || message === "") {
        formMessage.style.color = "red";
        formMessage.textContent = "Please fill in all fields.";
        return;
    }

    // Validate email format
    if (!email.includes("@") || !email.includes(".")) {
        formMessage.style.color = "red";
        formMessage.textContent = "Please enter a valid email address.";
        return;
    }

    // SUCCESS
    formMessage.style.color = "lime";
    formMessage.textContent = "Thank you! Your message has been sent successfully.";

    // Reset form
    form.reset();
});
