const chatBox = document.getElementById("chatBox");
const userInput = document.getElementById("userInput");

function sendMessage() {
  const text = userInput.value.trim();
  if (!text) return;

  // show user message
  addMessage(text, "user");
  userInput.value = "";

  // thinking indicator
  const thinking = addMessage("...", "bot");

  fetch("http://127.0.0.1:8000/ask", {
    method: "POST",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify({ question: text })
  })
    .then(response => response.json())
    .then(data => {
      thinking.remove();
      addMessage(data.answer || "Something went wrong.", "bot");
    })
    .catch(error => {
      thinking.remove();
      addMessage("Unable to connect to backend.", "bot");
      console.error(error);
    });
}

function addMessage(text, type) {
  const msg = document.createElement("div");
  msg.className = `message ${type}`;
  msg.innerText = text;
  chatBox.appendChild(msg);
  chatBox.scrollTop = chatBox.scrollHeight;
  return msg;
}

// Enter key support
userInput.addEventListener("keydown", (e) => {
  if (e.key === "Enter") {
    sendMessage();
  }
});
