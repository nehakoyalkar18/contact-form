document.getElementById("contactForm").addEventListener("submit", function(event) {
  event.preventDefault();

  // Clear old messages
  document.getElementById("nameError").innerText = "";
  document.getElementById("emailError").innerText = "";
  document.getElementById("messageError").innerText = "";
  document.getElementById("successMessage").innerText = "";

  // Get values
  let name = document.getElementById("name").value.trim();
  let email = document.getElementById("email").value.trim();
  let message = document.getElementById("message").value.trim();

  // Email regex
  let emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  let isValid = true;

  if (name === "") {
    document.getElementById("nameError").innerText = "Name is required";
    isValid = false;
  }

  if (!emailPattern.test(email)) {
    document.getElementById("emailError").innerText = "Enter a valid email";
    isValid = false;
  }

  if (message === "") {
    document.getElementById("messageError").innerText = "Message is required";
    isValid = false;
  }

  if (isValid) {
    document.getElementById("successMessage").innerText = "Form submitted successfully!";
    document.getElementById("contactForm").reset();
  }
});
