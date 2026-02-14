// Generate random room code
function createRoom() {
  let code = Math.random().toString(36).substring(2, 7).toUpperCase();
  localStorage.setItem("room", code);
  localStorage.setItem("answers", JSON.stringify({A:0,B:0,C:0}));
  window.location.href = "host.html";
}

// Join room
function joinRoom() {
  let code = document.getElementById("roomCode").value;
  localStorage.setItem("room", code);
  window.location.href = "member.html";
}

// Show room code on host page
if (document.getElementById("code")) {
  document.getElementById("code").innerText = localStorage.getItem("room");
}

// Host sends question
function sendQuestion() {
  let q = document.getElementById("question").value;
  localStorage.setItem("question", q);
}

// Show question on member page
if (document.getElementById("questionText")) {
  document.getElementById("questionText").innerText =
    localStorage.getItem("question") || "Waiting for question...";
}

// Member answers anonymously
function answer(option) {
  let answers = JSON.parse(localStorage.getItem("answers"));
  answers[option]++;
  localStorage.setItem("answers", JSON.stringify(answers));
  alert("Answer submitted anonymously!");
}

// Show results on host page
if (document.getElementById("results")) {
  setInterval(() => {
    let answers = JSON.parse(localStorage.getItem("answers"));
    document.getElementById("results").innerHTML =
      `A: ${answers.A} | B: ${answers.B} | C: ${answers.C}`;
  }, 1000);
}
