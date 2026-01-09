const startBtn = document.getElementById('startBtn');
const logDiv = document.getElementById('log');

const recognition = new (window.SpeechRecognition || window.webkitSpeechRecognition)();
recognition.lang = 'en-US';
recognition.interimResults = false;

startBtn.addEventListener("click", () => {
  document.getElementById("wave").classList.remove("hidden");
  recognition.start();
});

recognition.onresult = (event) => {
  const text = event.results[0][0].transcript.toLowerCase();

  // ❌ REMOVE THIS LINE
  // addLog("You: " + text);

  processCommand(text);
};

recognition.onerror = (e) => {
  addLog('Error: ' + e.error);
};

function processCommand(text) {
  let reply = "";

  // Greetings
  if (text.includes("hello") || text.includes("hi")) {
    reply = "Hello! How can I help you?";
    speak(reply);
    addLog("Bot: " + reply);
    return;
  }

  // Open YouTube
  if (text.includes("open youtube")) {
    reply = "Opening YouTube";
    speak(reply);
    window.open("https://www.youtube.com", "_blank");
    addLog("Bot: " + reply);
    return;
  }

  // Open Gmail
  if (text.includes("open gmail")) {
    reply = "Opening Gmail";
    speak(reply);
    window.open("https://mail.google.com", "_blank");
    addLog("Bot: " + reply);
    return;
  }

  // Time
  if (text.includes("time")) {
    reply = "The time is " + new Date().toLocaleTimeString();
    speak(reply);
    addLog("Bot: " + reply);
    return;
  }

  // Date
  if (text.includes("date")) {
    reply = "Today's date is " + new Date().toLocaleDateString();
    speak(reply);
    addLog("Bot: " + reply);
    return;
  }

  // 🔍 DEFAULT: SEARCH EVERYTHING ELSE
  reply = "Searching for " + text;
  speak(reply);
  addLog("Bot: " + reply);

  window.open(
    "https://www.google.com/search?q=" + encodeURIComponent(text),
    "_blank"
  );
}

function speak(message) {
  const utter = new SpeechSynthesisUtterance(message);
  utter.lang = 'en-US';
  window.speechSynthesis.speak(utter);
}

function addLog(msg) {
  const div = document.createElement('div');
  div.innerText = msg;
  logDiv.appendChild(div);
}
