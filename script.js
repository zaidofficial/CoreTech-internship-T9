const form = document.getElementById("feedbackForm");
const responseMsg = document.getElementById("responseMsg");

form.addEventListener("submit", async (e) => {
  e.preventDefault();

  const name = document.getElementById("name").value.trim();
  const email = document.getElementById("email").value.trim();
  const message = document.getElementById("message").value.trim();

  // Frontend Validation
  if (!name) return showMessage("Name cannot be empty", "red");
  if (!/\S+@\S+\.\S+/.test(email)) return showMessage("Invalid email format", "red");
  if (message.length < 10) return showMessage("Message must be at least 10 characters", "red");

  try {
    const res = await fetch("http://localhost:5000/api/feedback", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ name, email, message }),
    });

    const data = await res.json();

    if (res.ok) {
      showMessage("Feedback submitted successfully!", "green");
      form.reset();
    } else {
      showMessage(data.error || "Something went wrong", "red");
    }
  } catch (err) {
    showMessage("Server error. Try again later.", "red");
  }
});

function showMessage(msg, color) {
  responseMsg.style.color = color;
  responseMsg.textContent = msg;
}
