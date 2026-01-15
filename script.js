 const form = document.getElementById("surveyForm");
const result = document.getElementById("result");

form.addEventListener("submit", function (e) {
  e.preventDefault();

  const name = document.getElementById("name").value;
  const age = document.getElementById("age").value;
  const color = document.getElementById("color").value;
  const food = document.getElementById("food").value;
  const job = document.getElementById("job").value;
  const hobbies = document.getElementById("hobbies").value;

  result.innerHTML = `
    <strong>Thank you for participating! 🎉</strong><br><br>
    <b>Name:</b> ${name}<br>
    <b>Age:</b> ${age}<br>
    <b>Favorite Color:</b> ${color || "Not specified"}<br>
    <b>Favorite Food:</b> ${food || "Not specified"}<br>
    <b>Dream Job:</b> ${job || "Not specified"}<br>
    <b>Hobbies:</b> ${hobbies || "Not specified"}
  `;

  result.classList.remove("hidden");
  form.reset();
});

