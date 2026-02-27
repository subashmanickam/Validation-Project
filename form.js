document.getElementById("contactForm").addEventListener("submit", function (e) {
  e.preventDefault();

  let name = document.getElementById("name").value.trim();
  let phone = document.getElementById("phone").value.trim();
  let email = document.getElementById("email").value.trim();
  let message = document.getElementById("message").value.trim();

  let isValid = true;

  // Name validation
  if (name === "") {
    document.getElementById("nameError").innerText = "Full name is required";
    isValid = false;
  } else {
    document.getElementById("nameError").innerText = "";
  }

  // Phone validation (10 digits)
  let phonePattern = /^[0-9]{10}$/;
  if (!phonePattern.test(phone)) {
    document.getElementById("phoneError").innerText =
      "Enter valid 10 digit phone number";
    isValid = false;
  } else {
    document.getElementById("phoneError").innerText = "";
  }

  // Email validation
  let emailPattern = /^[^ ]+@[^ ]+\.[a-z]{2,3}$/;
  if (!emailPattern.test(email)) {
    document.getElementById("emailError").innerText = "Enter valid email";
    isValid = false;
  } else {
    document.getElementById("emailError").innerText = "";
  }

  // Message validation
  if (message.length < 5) {
    document.getElementById("messageError").innerText =
      "Message must be at least 5 characters";
    isValid = false;
  } else {
    document.getElementById("messageError").innerText = "";
  }

  if (isValid) {
    alert("Form submitted successfully!");
    document.getElementById("contactForm").reset();
  }
});
