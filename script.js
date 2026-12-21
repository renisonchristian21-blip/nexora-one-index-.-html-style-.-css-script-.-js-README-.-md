 
const chat = document.getElementById("chat");
const input = document.getElementById("input");
const statusText = document.getElementById("status");

function addMessage(message, isUser) {
  const div = document.createElement("div");

  div.className = "msg" + (isUser ? " user" : "");

  div.textContent =
    (isUser ? "YOU: " : "NEXORA: ") + message;

  chat.appendChild(div);
  chat.scrollTop = chat.scrollHeight;
}

function getAnswer(question) {
  const q = question.toLowerCase();

  if (q.includes("hello") || q.includes("hi")) {
    return "Hello! Welcome to NEXORA ONE.";
  }

  if (q.includes("your name")) {
    return "I am NEXORA ONE, your personal assistant.";
  }

  if (q.includes("time")) {
    return "The current time is " +
      new Date().toLocaleTimeString();
  }

  if (q.includes("date")) {
    return "Today's date is " +
      new Date().toLocaleDateString();
  }

  if (q.includes("who created")) {
    return "I am developed under NEXORA Technologies.";
  }

  if (q.includes("help")) {
    return "You can ask me about the time, date, or my name.";
  }

  return "I am your NEXORA ONE demo assistant. More features are coming soon!";
}

function speak(message) {
  if ("speechSynthesis" in window) {
    speechSynthesis.cancel();

    const voice = new SpeechSynthesisUtterance(message);
    voice.rate = 1;
    speechSynthesis.speak(voice);
  }
}

function send() {
  const message = input.value.trim();

  if (!message) return;

  addMessage(message, true);
  input.value = "";

  const response = getAnswer(message);

  addMessage(response, false);
  speak(response);
}

function listen() {
  const Recognition =
    window.SpeechRecognition ||
    window.webkitSpeechRecognition;

  if (!Recognition) {
    statusText.textContent =
      "Voice input unavailable. Please type.";
    return;
  }

  const recognition = new Recognition();

  recognition.lang = "en-IN";

  recognition.onstart = function () {
    statusText.textContent = "● LISTENING...";
  };

  recognition.onresult = function (event) {
    input.value =
      event.results[0][0].transcript;
    send();
  };

  recognition.onend = function () {
    statusText.textContent = "● SYSTEM ONLINE";
  };

  recognition.start();
}
