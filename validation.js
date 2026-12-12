// validation.js: REGISTER PAGE. Checks the form and shows a success message.

const form = document.getElementById("registerForm");
const successMessage = document.getElementById("successMessage");

// If we came from an event card or the finder, choose that event automatically
const eventFromLink = new URLSearchParams(window.location.search).get("event");
if (eventFromLink) { document.getElementById("event").value = eventFromLink; }

// Show or clear an error under one field
function setError(fieldId, message) {
  document.getElementById(fieldId + "Error").textContent = message;
  document.getElementById(fieldId).classList.toggle("invalid", message !== "");
}

form.addEventListener("submit", function (e) {
  e.preventDefault();                                // stop the page from reloading
  successMessage.hidden = true;

  const name = document.getElementById("name").value.trim();
  const email = document.getElementById("email").value.trim();
  const phone = document.getElementById("phone").value.trim();
  const college = document.getElementById("college").value.trim();
  const eventSelect = document.getElementById("event");

  let allGood = true;

  if (name === "") { setError("name", "Please enter your name."); allGood = false; }
  else { setError("name", ""); }

  if (email === "") { setError("email", "Please enter your email."); allGood = false; }
  else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) { setError("email", "Enter a valid email like name@example.com."); allGood = false; }
  else { setError("email", ""); }

  if (phone === "") { setError("phone", "Please enter your phone number."); allGood = false; }
  else if (!/^[0-9]{10}$/.test(phone)) { setError("phone", "Enter a 10-digit phone number (numbers only)."); allGood = false; }
  else { setError("phone", ""); }

  if (college === "") { setError("college", "Please enter your college."); allGood = false; }
  else { setError("college", ""); }

  if (eventSelect.value === "") { setError("event", "Please choose an event."); allGood = false; }
  else { setError("event", ""); }

  if (allGood) {
    const eventName = eventSelect.options[eventSelect.selectedIndex].text;
    successMessage.textContent = "Thank you, " + name + "! You are registered for " + eventName + ".";
    successMessage.hidden = false;
    form.reset();                                    // clear the form
  }
});
