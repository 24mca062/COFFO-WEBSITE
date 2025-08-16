function showPopup() {
    document.getElementById("popup").style.display = "flex";
}

function closePopup() {
    document.getElementById("popup").style.display = "none";
}

document.querySelectorAll('#read-more').forEach(btn => {
    btn.addEventListener('click', showPopup);
});

function validateForm() {
    let isValid = true;

    let name = document.getElementById("name").value.trim();
    if (name === "") {
      alert("Please enter your full name.");
      return false;
    }

    let email = document.getElementById("email").value.trim();
    let emailError = document.getElementById("email-error");
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailRegex.test(email)) {
      emailError.innerText = "Please enter a valid email address.";
      isValid = false;
    } else {
      emailError.innerText = "";
    }

    let phone = document.getElementById("phone").value.trim();
    let phoneError = document.getElementById("phone-error");
    const phoneRegex = /^\d{10}$/;

    if (!phoneRegex.test(phone)) {
      phoneError.innerText = "Phone number must be 10 digits.";
      isValid = false;
    } else {
      phoneError.innerText = "";
    }

    if (isValid) {
      alert("Your form is submitted successfully!");
      return false;
    }

    return isValid;
  }