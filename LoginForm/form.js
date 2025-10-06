const loginForm = document.getElementById("loginForm");
const nameInput = document.getElementById("name");
const nameIcon = document.getElementById("nameIcon");
const nameCheck = document.getElementById("nameCheck");

const pattern = /^[A-Za-z\s]+$/;

nameInput.addEventListener("input", function () {
  const value = nameInput.value.trim();
  if (!pattern.test(value)) {
    nameIcon.style.display = "incline";
    nameCheck.style.display = "none";
  } else {
    nameIcon.style.display = "none";
    nameCheck.style.display = "incline"; 
  }
});

loginForm.addEventListener("submit", function (e) {
  const value = nameInput.value.trim();
  if (!pattern.test(value)) {
    e.preventDefault();
    nameIcon.style.display = "inline";
    nameCheck.style.display = "none";
  } else {
    nameIcon.style.display = "none";
    nameCheck.style.display = "inline";
    alert("Form submitted successfully!");
    loginForm.reset();
  }
});

