const contactForm = document.getElementById("contactForm");
const formMessage = document.getElementById("formMessage");

contactForm.addEventListener("submit", function (e) {
  e.preventDefault();

  const email = document.getElementById("email").value.trim();
  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  if (!emailPattern.test(email)) {
    formMessage.textContent = "Invalid email format.";
    formMessage.className = "error";
    return;
  }
// Contact form validation
  formMessage.textContent = "Your information has been submitted successfully!";
  formMessage.className = "success";
  contactForm.reset();
});