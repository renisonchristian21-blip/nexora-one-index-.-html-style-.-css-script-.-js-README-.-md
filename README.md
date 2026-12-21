 
async function send() {
  const input = document.getElementById("input");
  const chat = document.getElementById("chat");
  const status = document.getElementById("status");

  const message = input.value.trim();
  if (!message) return;

  chat.innerHTML += `<p><b>You:</b> ${escapeHTML(message)}</p>`;
  input.value = "";
  status.textContent = "NEXORA is thinking...";

  try {
    const response = await fetch("/api/chat", {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({ message })
    });

    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.error || "AI request failed");
    }

    chat.innerHTML += `<p><b>NEXORA:</b> ${escapeHTML(data.reply)}</p>`;
    chat.scrollTop = chat.scrollHeight;

  } catch (error) {
    chat.innerHTML += `<p><b>NEXORA:</b> Sorry, something went wrong. Please try again.</p>`;
  }

  status.textContent = "NEXORA ONLINE";
}

function escapeHTML(text) {
  return String(text).replace(/[&<>"']/g, char => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#039;"
  })[char]);
}

function listen() {
  const SpeechRecognition =
    window.SpeechRecognition || window.webkitSpeechRecognition;

  if (!SpeechRecognition) {
    alert("Voice recognition is not supported in this browser. Please type your message.");
    return;
  }

  const recognition = new SpeechRecognition();
  recognition.lang = "en-IN";
  recognition.onresult = event => {
    document.getElementById("input").value =
      event.results[0][0].transcript;
    send();
  };

  recognition.start();
}
