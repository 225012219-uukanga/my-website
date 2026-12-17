const button = document.getElementById("myButton");
const contact = document.getElementById("contact");

button.addEventListener("click", function () {
  contact.hidden = !contact.hidden;
  button.textContent = contact.hidden ? "Show contact" : "Hide contact";
});