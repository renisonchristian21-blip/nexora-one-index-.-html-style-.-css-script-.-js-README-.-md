 

const chat = document.getElementById("chat");
const input = document.getElementById("input");
const statusText = document.getElementById("status");

function addMessage(message, isUser = false) {
  const div = document.createElement("div");
  div.className = "msg" + (isUser ? " user" : "");
  div.textContent = (isUser ? "YOU: " : "NEXORA: ") + message;
  chat.appendChild(div);
  chat.scrollTop = chat.scrollHeight;
}

async function send() {
  const message = input.value.trim();
  if (!message) return;

  addMessage(message, true);
  input.value = "";
  statusText.textContent = "● THINKING...";

  try {
    const response = await fetch("/api/chat", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ message })
    });

    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.error || "AI request failed");
    }

    addMessage(data.reply);
    speak(data.reply);

  } catch (error) {
    addMessage("Connection error. Please try again.");
    console.error(error);
  }

  statusText.textContent = "● SYSTEM ONLINE";
}

function speak(message) {
  if ("speechSynthesis" in window) {
    speechSynthesis.cancel();
    const voice = new SpeechSynthesisUtterance(message);
    voice.rate = 1;
    speechSynthesis.speak(voice);
  }
}

function listen() {
  const Recognition =
    window.SpeechRecognition ||
    window.webkitSpeechRecognition;

  if (!Recognition) {
    statusText.textContent = "Voice input unavailable. Please type.";
    return;
  }

  const recognition = new Recognition();
  recognition.lang = "en-IN";

  recognition.onresult = function(event) {
    input.value = event.results[0][0].transcript;
    send();
  };

  recognition.start();
}
