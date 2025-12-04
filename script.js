const form = document.getElementById("contactForm");
const successMsg = document.getElementById("successMsg");

const nameInput = document.getElementById("name");
const emailInput = document.getElementById("email");
const messageInput = document.getElementById("message");

const nameError = document.getElementById("nameError");
const emailError = document.getElementById("emailError");
const messageError = document.getElementById("messageError");

function validateEmail(email) {
  const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return re.test(String(email).toLowerCase());
}


form.addEventListener("submit", function (e) {
  e.preventDefault(); 
  let valid = true;

  successMsg.style.display = "none";
  nameError.style.display = "none";
  emailError.style.display = "none";
  messageError.style.display = "none";

  nameInput.classList.remove("input-error");
  emailInput.classList.remove("input-error");
  messageInput.classList.remove("input-error");

  if (nameInput.value.trim() === "") {
    nameError.style.display = "block";
    nameInput.classList.add("input-error");
    valid = false;
  }

  if (!validateEmail(emailInput.value)) {
    emailError.style.display = "block";
    emailInput.classList.add("input-error");
    valid = false;
  }

  if (messageInput.value.trim() === "") {
    messageError.style.display = "block";
    messageInput.classList.add("input-error");
    valid = false;
  }

  if (valid) {
    successMsg.style.display = "block";
    form.reset();
  }
});
