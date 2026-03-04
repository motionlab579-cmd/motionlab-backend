/* ------------------------------
   HAMBURGER MENU
------------------------------ */
const hamburgerBtn = document.getElementById("hamburgerBtn");
const hamburgerMenu = document.getElementById("hamburgerMenu");
const closeMenuBtn = document.getElementById("closeMenuBtn");

hamburgerBtn.addEventListener("click", () => {
  hamburgerMenu.classList.add("open");
});

closeMenuBtn.addEventListener("click", () => {
  hamburgerMenu.classList.remove("open");
});

/* ------------------------------
   CREDITS POPUP
------------------------------ */
const creditsBtn = document.getElementById("creditsBtn");
const creditsOverlay = document.getElementById("creditsOverlay");
const closeCredits = document.getElementById("closeCredits");

creditsBtn.addEventListener("click", () => {
  creditsOverlay.style.display = "flex";
});

closeCredits.addEventListener("click", () => {
  creditsOverlay.style.display = "none";
});

/* ------------------------------
   FEEDBACK POPUP
------------------------------ */
const feedbackBtn = document.getElementById("feedbackBtn");
const feedbackOverlay = document.getElementById("feedbackOverlay");
const closeFeedback = document.getElementById("closeFeedback");
const sendFeedback = document.getElementById("sendFeedback");

feedbackBtn.addEventListener("click", () => {
  feedbackOverlay.style.display = "flex";
});

closeFeedback.addEventListener("click", () => {
  feedbackOverlay.style.display = "none";
});

sendFeedback.addEventListener("click", async () => {
  const email = document.getElementById("feedbackEmail").value.trim();
  const message = document.getElementById("feedbackText").value.trim();

  if (!email || !message) {
    alert("Please enter your email and feedback.");
    return;
  }

  try {
    const res = await fetch("http://localhost:3000/send-feedback", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email, message })
    });

    const data = await res.json();
    if (data.success) {
      alert("Feedback sent!");
      feedbackOverlay.style.display = "none";
    } else {
      alert("Failed to send feedback.");
    }
  } catch {
    alert("Server error.");
  }
});

const loginScreen = document.getElementById("loginScreen");
const loginEmail = document.getElementById("loginEmail");
const loginCode = document.getElementById("loginCode");
const sendCodeBtn = document.getElementById("sendCodeBtn");
const verifyCodeBtn = document.getElementById("verifyCodeBtn");
const resendCountdown = document.getElementById("resendCountdown");

let cooldown = 15;
let cooldownInterval = null;

function showApp() {
  loginScreen.style.display = "none";
  document.body.classList.remove("locked");
  localStorage.setItem("loggedIn", "true");
}

if (localStorage.getItem("loggedIn") === "true") {
  showApp();
}

function startCooldown() {
  let remaining = cooldown;
  resendCountdown.style.display = "block";
  resendCountdown.textContent = `You can resend in ${remaining}s`;

  if (cooldownInterval) clearInterval(cooldownInterval);

  cooldownInterval = setInterval(() => {
    remaining--;
    if (remaining <= 0) {
      clearInterval(cooldownInterval);
      resendCountdown.textContent = "You can resend now.";
      cooldown = Math.floor(cooldown * 1.7); // 15 → 25 → 36 → etc.
    } else {
      resendCountdown.textContent = `You can resend in ${remaining}s`;
    }
  }, 1000);
}

sendCodeBtn.addEventListener("click", async () => {
  const email = loginEmail.value.trim();
  if (!email) return alert("Enter your email.");

  try {
    const res = await fetch("http://localhost:3000/send-code", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email })
    });

    const data = await res.json();

    if (data.success) {
      alert("Code sent!");
      startCooldown();
    } else {
      alert(data.error);
    }
  } catch {
    alert("Server error.");
  }
});

verifyCodeBtn.addEventListener("click", async () => {
  const email = loginEmail.value.trim();
  const code = loginCode.value.trim();

  if (!email || !code) return alert("Enter email and code.");

  try {
    const res = await fetch("http://localhost:3000/verify-code", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email, code })
    });

    const data = await res.json();

    if (data.success) {
      showApp();
    } else {
      alert(data.error);
    }
  } catch {
    alert("Server error.");
  }
});

sendCodeBtn.addEventListener("click", async () => {
  const email = loginEmail.value.trim();
  if (!email) {
    alert("Enter your email.");
    return;
  }

  try {
    const res = await fetch("http://localhost:3000/send-code", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email })
    });

    const data = await res.json();

    if (data.success) {
      alert("Code sent to your email.");
      startCountdown(data.cooldown || 15);
    } else {
      if (data.remaining) startCountdown(data.remaining);
      alert(data.error || "Could not send code.");
    }
  } catch {
    alert("Could not reach server.");
  }
});

verifyCodeBtn.addEventListener("click", async () => {
  const email = loginEmail.value.trim();
  const code = loginCode.value.trim();

  if (!email || !code) {
    alert("Enter your email and code.");
    return;
  }

  try {
    const res = await fetch("http://localhost:3000/verify-code", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email, code })
    });

    const data = await res.json();

    if (data.success) {
      showApp();
    } else {
      alert(data.error || "Incorrect code.");
    }
  } catch {
    alert("Could not reach server.");
  }
});

/* ------------------------------
   AUDIO PLAYER
------------------------------ */
const audioFile = document.getElementById("audioFile");
const defaultPlayer = document.getElementById("defaultPlayer");

audioFile.addEventListener("change", () => {
  const file = audioFile.files[0];
  if (file) {
    defaultPlayer.src = URL.createObjectURL(file);
    defaultPlayer.play();
  }
});
