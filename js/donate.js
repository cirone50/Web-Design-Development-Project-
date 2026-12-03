// donate.js 

function validateForm() {

const name = document.getElementById("name").value;
const nameErr = document.getElementById("name-error");
nameErr.textContent = "";

const email = document.getElementById("email").value;
const emailErr = document.getElementById("email-error");
emailErr.textContent = "";

const message = document.getElementById("message").value;
const messageErr = document.getElementById("text-error");
messageErr.textContent = "";




let isValid = true;

if (name === "" || name.length < 2 ) {
		nameErr.textContent = "Please enter your name";
		isValid = false;
	}

	if (email === "" || !email.includes("@") || !email.includes(".")) {
		emailErr.textContent = "Invalid email";
		isValid = false;
	}

	if (message === "" || message.length < 20) {
		messageErr.textContent = "Your message must have at least 20 characters.";
		isValid = false;
	}

	if (isValid) {
    const formSuccess = document.getElementById("form-success");
    formSuccess.textContent = `Thank you, ${name}! We'll review your suggestion.`;
    document.getElementById("suggest-form").reset();
    messageCounter.textContent = "0 / 20 characters";
    return false;
} else {
    return false;
}

}

// CHARACTER COUNTER
const messageInput = document.getElementById("message");
const messageCounter = document.getElementById("message-counter");

messageInput.addEventListener("input", function () {
    const length = messageInput.value.trim().length;
    messageCounter.textContent = `${length} / 20 characters`;
});

