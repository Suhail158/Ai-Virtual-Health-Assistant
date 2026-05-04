const landingScreen = document.getElementById("landingScreen");
const appShell = document.getElementById("appShell");
const loginForm = document.getElementById("loginForm");
const loginStatus = document.getElementById("loginStatus");
const launchHint = document.getElementById("launchHint");
const nameInput = document.getElementById("nameInput");
const emailInput = document.getElementById("emailInput");
const currentUserLabel = document.getElementById("currentUserLabel");
const apiStatus = document.getElementById("apiStatus");
const chatMessages = document.getElementById("chatMessages");
const chatForm = document.getElementById("chatForm");
const userInput = document.getElementById("userInput");
const clearInputButton = document.getElementById("clearInputButton");
const topicButtons = document.querySelectorAll(".topic-btn");
const voiceToggle = document.getElementById("voiceToggle");
const micButton = document.getElementById("micButton");
const navButtons = document.querySelectorAll(".nav-btn");
const dashboardPanels = document.querySelectorAll(".dashboard-panel");

let voiceEnabled = true;
let recognition = null;
let isListening = false;
let sessionId = "";
let currentUser = null;
const apiBase = window.location.protocol === "file:" ? "http://localhost:3000" : window.location.origin;

function setStatusText(element, text, isError = false) {
  element.textContent = text;
  element.style.color = isError ? "#b42318" : "";
}

function switchDashboard(targetId) {
  dashboardPanels.forEach((panel) => {
    panel.classList.toggle("active", panel.id === targetId);
  });

  navButtons.forEach((button) => {
    button.classList.toggle("active", button.dataset.dashboard === targetId);
  });
}

function addMessage(text, sender, links = []) {
  const message = document.createElement("div");
  message.className = `message ${sender}`;
  message.textContent = text;

  if (links.length > 0) {
    const linkList = document.createElement("div");
    linkList.className = "message-link-list";

    links.forEach((link) => {
      const anchor = document.createElement("a");
      anchor.className = "message-link";
      anchor.href = link.url;
      anchor.target = "_blank";
      anchor.rel = "noreferrer";
      anchor.textContent = link.label;
      linkList.appendChild(anchor);
    });

    message.appendChild(linkList);
  }

  chatMessages.appendChild(message);
  chatMessages.scrollTop = chatMessages.scrollHeight;
}

function showTyping() {
  const typing = document.createElement("div");
  typing.className = "message assistant";
  typing.textContent = "Thinking through your symptoms...";
  chatMessages.appendChild(typing);
  chatMessages.scrollTop = chatMessages.scrollHeight;
  return typing;
}

function speakText(text) {
  if (!voiceEnabled || !("speechSynthesis" in window)) {
    return;
  }

  window.speechSynthesis.cancel();
  const utterance = new SpeechSynthesisUtterance(text.replace(/\n/g, " "));
  utterance.rate = 0.97;
  utterance.pitch = 1.01;
  window.speechSynthesis.speak(utterance);
}

async function checkApiHealth() {
  try {
    const response = await fetch(`${apiBase}/api/health`);
    const payload = await response.json();
    apiStatus.textContent = payload.database === "connected" ? "DB connected" : "DB offline";

    if (window.location.protocol === "file:") {
      setStatusText(launchHint, "Frontend opened directly. Use http://localhost:3000 for the full connected app.");
    } else {
      setStatusText(launchHint, "Frontend and backend are connected.");
    }
  } catch (_error) {
    apiStatus.textContent = "API offline";
    setStatusText(launchHint, "Backend is not reachable. Start the server, then open http://localhost:3000.", true);
  }
}

async function loginUser(name, email) {
  const response = await fetch(`${apiBase}/api/auth/login`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify({ name, email })
  });

  if (!response.ok) {
    throw new Error("Login failed");
  }

  return response.json();
}

async function submitHealthQuery(message) {
  const response = await fetch(`${apiBase}/api/chat/query`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify({
      sessionId,
      userMessage: message
    })
  });

  if (!response.ok) {
    throw new Error("Query failed");
  }

  return response.json();
}

async function handleChatSubmit(text) {
  const cleanText = text.trim();

  if (!cleanText || !sessionId) {
    return;
  }

  switchDashboard("assistantDashboard");
  addMessage(cleanText, "user");
  userInput.value = "";
  userInput.focus();

  const typing = showTyping();

  try {
    const payload = await submitHealthQuery(cleanText);
    typing.remove();
    addMessage(payload.response.text, "assistant", payload.response.guidance.trustedLinks);
    speakText(payload.response.text);
  } catch (_error) {
    typing.remove();
    addMessage("The assistant could not reach the server right now. Please check that the backend is running and try again.", "assistant");
  }
}

function setupVoiceInput() {
  const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;

  if (!SpeechRecognition) {
    micButton.disabled = true;
    micButton.textContent = "No Mic";
    micButton.title = "Voice input is not supported in this browser.";
    return;
  }

  recognition = new SpeechRecognition();
  recognition.lang = "en-IN";
  recognition.continuous = false;
  recognition.interimResults = true;
  recognition.maxAlternatives = 1;

  recognition.addEventListener("start", () => {
    isListening = true;
    micButton.textContent = "Listening";
    micButton.classList.add("listening");
    userInput.placeholder = "Listening... speak clearly about your symptom";
  });

  recognition.addEventListener("end", () => {
    isListening = false;
    micButton.textContent = "Mic";
    micButton.classList.remove("listening");
    userInput.placeholder = "Describe your symptom, duration, and severity...";
  });

  recognition.addEventListener("error", () => {
    isListening = false;
    micButton.textContent = "Mic";
    micButton.classList.remove("listening");
    userInput.placeholder = "Describe your symptom, duration, and severity...";
    addMessage("Voice input could not start. Please allow microphone access in your browser or type your message.", "assistant");
  });

  recognition.addEventListener("result", (event) => {
    let finalTranscript = "";
    let interimTranscript = "";

    for (let index = event.resultIndex; index < event.results.length; index += 1) {
      const transcript = event.results[index][0].transcript;

      if (event.results[index].isFinal) {
        finalTranscript += transcript;
      } else {
        interimTranscript += transcript;
      }
    }

    userInput.value = (finalTranscript || interimTranscript).replace(/\s+/g, " ").trimStart();

    if (finalTranscript.trim()) {
      recognition.stop();
      handleChatSubmit(finalTranscript);
    }
  });
}

loginForm.addEventListener("submit", async (event) => {
  event.preventDefault();
  setStatusText(loginStatus, "Creating your session...");

  try {
    const payload = await loginUser(nameInput.value.trim(), emailInput.value.trim());
    currentUser = payload.user;
    sessionId = payload.sessionId;
    currentUserLabel.textContent = `${currentUser.name} | ${currentUser.email}`;

    landingScreen.classList.add("app-hidden");
    appShell.classList.remove("app-hidden");
    chatMessages.innerHTML = "";

    const greeting = `Hi ${currentUser.name}, I'm ready to help you think through symptoms, precautions, and next steps. Tell me what is going on and how long it has been happening.`;
    addMessage(greeting, "assistant");
    speakText(greeting);
    setStatusText(loginStatus, "");
    userInput.focus();
    checkApiHealth();
  } catch (_error) {
    setStatusText(loginStatus, "The server could not create your session. Make sure the backend is running and open the app from http://localhost:3000.", true);
  }
});

chatForm.addEventListener("submit", (event) => {
  event.preventDefault();
  handleChatSubmit(userInput.value);
});

clearInputButton.addEventListener("click", () => {
  if (recognition && isListening) {
    recognition.stop();
  }

  userInput.value = "";
  userInput.focus();
});

voiceToggle.addEventListener("click", () => {
  voiceEnabled = !voiceEnabled;
  voiceToggle.textContent = voiceEnabled ? "Voice On" : "Voice Off";
  voiceToggle.setAttribute("aria-pressed", String(voiceEnabled));

  if (!voiceEnabled && "speechSynthesis" in window) {
    window.speechSynthesis.cancel();
  }
});

micButton.addEventListener("click", () => {
  if (!recognition) {
    return;
  }

  if (isListening) {
    recognition.stop();
    return;
  }

  try {
    userInput.value = "";
    recognition.start();
  } catch (_error) {
    micButton.textContent = "Mic";
    micButton.classList.remove("listening");
  }
});

topicButtons.forEach((button) => {
  button.addEventListener("click", () => {
    handleChatSubmit(button.dataset.topic);
  });
});

navButtons.forEach((button) => {
  button.addEventListener("click", () => {
    switchDashboard(button.dataset.dashboard);
  });
});

setupVoiceInput();
checkApiHealth();
