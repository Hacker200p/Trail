// ===== GLOBAL VARIABLES =====
let girlName = "Someone Special";

// ===== COUNTDOWN TIMER =====
const valentinesDay = new Date("Feb 14, 2026 00:00:00").getTime();

function updateCountdown() {
  try {
    const dayEl = document.getElementById("d");
    const hourEl = document.getElementById("h");
    const minEl = document.getElementById("m");
    const secEl = document.getElementById("s");

    if (!dayEl || !hourEl || !minEl || !secEl) {
      return;
    }

    const now = new Date().getTime();
    let diff = valentinesDay - now;

    if (diff <= 0) {
      dayEl.textContent = "00";
      hourEl.textContent = "00";
      minEl.textContent = "00";
      secEl.textContent = "00";
      return;
    }

    const days = Math.floor(diff / (1000 * 60 * 60 * 24));
    const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
    const minutes = Math.floor((diff / (1000 * 60)) % 60);
    const seconds = Math.floor((diff / 1000) % 60);

    dayEl.textContent = String(days).padStart(2, "0");
    hourEl.textContent = String(hours).padStart(2, "0");
    minEl.textContent = String(minutes).padStart(2, "0");
    secEl.textContent = String(seconds).padStart(2, "0");
  } catch (error) {
    // Silent error handling
  }
}

// Start countdown immediately and repeat every second
updateCountdown();
setInterval(updateCountdown, 1000);

// ===== FLOATING HEARTS BACKGROUND =====
function createFloatingHearts() {
  const container = document.getElementById("floatingHearts");
  if (!container) return;

  const heartSymbols = ["❤️", "💕", "💗", "💖", "♥", "🤍"];
  const classes = ["", "pink", "light"];

  for (let i = 0; i < 30; i++) {
    const heart = document.createElement("div");
    heart.classList.add("heart-float");
    heart.classList.add(classes[Math.floor(Math.random() * classes.length)]);
    heart.textContent = heartSymbols[Math.floor(Math.random() * heartSymbols.length)];

    heart.style.left = Math.random() * 100 + "%";
    heart.style.fontSize = Math.random() * 25 + 12 + "px";
    heart.style.animationDuration = Math.random() * 8 + 6 + "s";
    heart.style.animationDelay = Math.random() * 10 + "s";

    container.appendChild(heart);
  }
}

// ===== INITIALIZE ON DOM READY =====
if (document.readyState === 'loading') {
  document.addEventListener("DOMContentLoaded", initializePage);
} else {
  initializePage();
}

function initializePage() {
  // Show custom name input modal
  showNameModal();

  // Create floating hearts background
  createFloatingHearts();

  // Add interactive effects to countdown boxes
  addCountdownInteractivity();

  // Add random sparkles periodically
  setInterval(() => {
    if (Math.random() > 0.7) {
      createSparkle();
    }
  }, 3000);
}

// ===== CUSTOM NAME INPUT MODAL =====
function showNameModal() {
  // Create modal overlay
  const modal = document.createElement("div");
  modal.style.cssText = `
    position: fixed;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
    background: linear-gradient(135deg, rgba(233, 30, 99, 0.95), rgba(244, 143, 177, 0.95));
    display: flex;
    justify-content: center;
    align-items: center;
    z-index: 10000;
    animation: fadeIn 0.5s ease;
  `;

  // Create modal content
  const modalContent = document.createElement("div");
  modalContent.style.cssText = `
    background: linear-gradient(145deg, rgba(255, 255, 255, 0.95), rgba(255, 245, 250, 0.95));
    backdrop-filter: blur(20px);
    border-radius: 30px;
    padding: 50px 40px;
    text-align: center;
    box-shadow: 0 20px 60px rgba(0, 0, 0, 0.3), inset 0 2px 8px rgba(255, 255, 255, 0.8);
    border: 3px solid rgba(255, 255, 255, 0.9);
    max-width: 450px;
    width: 90%;
    animation: slideUp 0.5s ease;
    position: relative;
  `;

  modalContent.innerHTML = `
    <div style="font-size: 60px; margin-bottom: 20px; animation: heartBeat 1.5s ease-in-out infinite;">💖</div>
    <h2 style="font-family: 'Great Vibes', cursive; font-size: 42px; color: #c62828; margin-bottom: 15px; text-shadow: 2px 2px 6px rgba(198, 40, 40, 0.2);">Welcome!</h2>
    <p style="font-family: 'Poppins', sans-serif; font-size: 18px; color: #880e4f; margin-bottom: 30px; line-height: 1.6;">Before we begin this journey, <br>may I know your beautiful name? ✨</p>
    <input type="text" id="nameInput" placeholder="Enter your name here..." style="
      width: 100%;
      padding: 16px 20px;
      border: 3px solid rgba(233, 30, 99, 0.3);
      border-radius: 50px;
      font-size: 18px;
      font-family: 'Poppins', sans-serif;
      text-align: center;
      outline: none;
      background: rgba(255, 255, 255, 0.9);
      box-shadow: inset 0 2px 8px rgba(0, 0, 0, 0.05);
      transition: all 0.3s ease;
      color: #880e4f;
      font-weight: 500;
    ">
    <button id="submitName" style="
      margin-top: 25px;
      padding: 16px 50px;
      background: linear-gradient(135deg, #f48fb1, #e91e63, #d81b60);
      color: white;
      border: none;
      border-radius: 50px;
      font-size: 20px;
      font-family: 'Poppins', sans-serif;
      font-weight: 700;
      cursor: pointer;
      box-shadow: 0 6px 25px rgba(233, 30, 99, 0.5);
      transition: all 0.3s ease;
      letter-spacing: 1px;
    ">Continue 💕</button>
    <p style="font-family: 'Poppins', sans-serif; font-size: 13px; color: #ad1457; margin-top: 20px; font-style: italic; opacity: 0.8;">Don't worry, you can skip if you prefer 😊</p>
  `;

  modal.appendChild(modalContent);
  document.body.appendChild(modal);

  // Add animations via style tag
  const style = document.createElement("style");
  style.textContent = `
    @keyframes fadeIn {
      from { opacity: 0; }
      to { opacity: 1; }
    }
    @keyframes slideUp {
      from { transform: translateY(50px); opacity: 0; }
      to { transform: translateY(0); opacity: 1; }
    }
    #nameInput:focus {
      border-color: #e91e63 !important;
      box-shadow: inset 0 2px 8px rgba(0, 0, 0, 0.05), 0 0 0 4px rgba(233, 30, 99, 0.1) !important;
      transform: scale(1.02);
    }
    #submitName:hover {
      background: linear-gradient(135deg, #ec407a, #c2185b, #ad1457) !important;
      transform: translateY(-3px) scale(1.05);
      box-shadow: 0 8px 30px rgba(233, 30, 99, 0.6) !important;
    }
    #submitName:active {
      transform: translateY(-1px) scale(1.02);
    }
  `;
  document.head.appendChild(style);

  // Handle input
  const input = document.getElementById("nameInput");
  const submitBtn = document.getElementById("submitName");

  // Focus input
  setTimeout(() => input.focus(), 500);

  // Submit on button click
  submitBtn.addEventListener("click", () => {
    girlName = input.value.trim() || "Someone Special";
    modal.style.animation = "fadeOut 0.5s ease";
    setTimeout(() => modal.remove(), 500);
    // Start music on user interaction (browsers require a gesture)
    const music = document.getElementById("music");
    if (music) music.play().catch(() => {});
  });

  // Submit on Enter key
  input.addEventListener("keypress", (e) => {
    if (e.key === "Enter") {
      girlName = input.value.trim() || "Someone Special";
      modal.style.animation = "fadeOut 0.5s ease";
      setTimeout(() => modal.remove(), 500);
      // Start music on user interaction
      const music = document.getElementById("music");
      if (music) music.play().catch(() => {});
    }
  });
}

// ===== COUNTDOWN BOX INTERACTIVITY =====
function addCountdownInteractivity() {
  const countdownBoxes = document.querySelectorAll(".countdown-box");
  countdownBoxes.forEach(box => {
    box.addEventListener("mouseenter", function() {
      this.style.transform = "translateY(-5px) scale(1.05) rotate(2deg)";
    });
    box.addEventListener("mouseleave", function() {
      this.style.transform = "translateY(0) scale(1) rotate(0deg)";
    });
  });
}

// ===== YES BUTTON =====
function yesAnswer() {
  const resultEl = document.getElementById("result");
  if (!resultEl) return;

  resultEl.innerHTML = `Yaaay 😍 Thank you, ${girlName}! 💖<br><span style="font-size: 24px;">You just made my day! 🥰✨</span>`;
  resultEl.style.animation = "none";
  void resultEl.offsetHeight; // trigger reflow
  resultEl.style.animation = "fadeInUp 0.5s ease";

  // Hide buttons
  const buttons = document.querySelector(".buttons");
  if (buttons) {
    buttons.style.opacity = "0";
    buttons.style.transform = "scale(0.8)";
    buttons.style.transition = "all 0.5s ease";
  }

  // Play music if available
  const music = document.getElementById("music");
  if (music) {
    music.play().catch(() => {});
  }

  // Send notification email
  sendNotification("YES ❤️");

  // Celebrate with hearts explosion
  celebrateHearts();

  // Make the result pulse
  setTimeout(() => {
    resultEl.style.animation = "titlePulse 2s ease-in-out infinite";
  }, 500);
}

// ===== NO BUTTON - RUNS AWAY =====
let noClickCount = 0;
const noMessages = [
  "Are you sure? 🥺",
  "Please reconsider! 💔",
  "Really? Think again! 😢",
  "One more chance? 🙏",
  "I'm not giving up! 💪"
];

function handleNoClick(e) {
  if (e) e.preventDefault();
  noClickCount++;

  // Show confirmation modal
  showThinkAgainModal();
}

// ===== THINK AGAIN CONFIRMATION MODAL =====
function showThinkAgainModal() {
  // Create modal overlay
  const modal = document.createElement("div");
  modal.style.cssText = `
    position: fixed;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
    background: rgba(0, 0, 0, 0.7);
    backdrop-filter: blur(8px);
    display: flex;
    justify-content: center;
    align-items: center;
    z-index: 10001;
    animation: fadeIn 0.3s ease;
  `;

  // Create modal content
  const modalContent = document.createElement("div");
  modalContent.style.cssText = `
    background: linear-gradient(145deg, rgba(255, 255, 255, 0.98), rgba(255, 245, 250, 0.98));
    backdrop-filter: blur(20px);
    border-radius: 25px;
    padding: 40px 35px;
    text-align: center;
    box-shadow: 0 20px 60px rgba(0, 0, 0, 0.4), inset 0 2px 8px rgba(255, 255, 255, 0.8);
    border: 3px solid rgba(255, 255, 255, 0.9);
    max-width: 420px;
    width: 88%;
    animation: scaleIn 0.3s ease;
  `;

  modalContent.innerHTML = `
    <div style="font-size: 65px; margin-bottom: 18px; animation: heartBreak 1s ease-in-out infinite;">💔</div>
    <h2 style="font-family: 'Dancing Script', cursive; font-size: 36px; color: #c62828; margin-bottom: 12px; text-shadow: 2px 2px 6px rgba(198, 40, 40, 0.2);">Wait... Think Again! 🥺</h2>
    <p style="font-family: 'Poppins', sans-serif; font-size: 17px; color: #880e4f; margin-bottom: 28px; line-height: 1.6;">Are you absolutely sure you want to say No?<br>This could be something special... 💫</p>
    <div style="display: flex; gap: 15px; justify-content: center; flex-wrap: wrap;">
      <button id="confirmNo" style="
        padding: 14px 35px;
        background: linear-gradient(135deg, #9e9e9e, #757575);
        color: white;
        border: none;
        border-radius: 50px;
        font-size: 17px;
        font-family: 'Poppins', sans-serif;
        font-weight: 600;
        cursor: pointer;
        box-shadow: 0 4px 20px rgba(0, 0, 0, 0.2);
        transition: all 0.3s ease;
      ">Still No 😔</button>
      <button id="changeToYes" style="
        padding: 14px 35px;
        background: linear-gradient(135deg, #f48fb1, #e91e63, #d81b60);
        color: white;
        border: none;
        border-radius: 50px;
        font-size: 17px;
        font-family: 'Poppins', sans-serif;
        font-weight: 600;
        cursor: pointer;
        box-shadow: 0 6px 25px rgba(233, 30, 99, 0.5);
        transition: all 0.3s ease;
        animation: yesButtonPulse 2s ease-in-out infinite;
      ">Yes! I Changed My Mind! 💕</button>
    </div>
  `;

  modal.appendChild(modalContent);
  document.body.appendChild(modal);

  // Add modal animations
  const modalStyle = document.createElement("style");
  modalStyle.textContent = `
    @keyframes scaleIn {
      from { transform: scale(0.8); opacity: 0; }
      to { transform: scale(1); opacity: 1; }
    }
    @keyframes heartBreak {
      0%, 100% { transform: rotate(-5deg); }
      50% { transform: rotate(5deg); }
    }
    @keyframes yesButtonPulse {
      0%, 100% { transform: scale(1); box-shadow: 0 6px 25px rgba(233, 30, 99, 0.5); }
      50% { transform: scale(1.05); box-shadow: 0 8px 30px rgba(233, 30, 99, 0.7); }
    }
    #confirmNo:hover {
      background: linear-gradient(135deg, #757575, #616161) !important;
      transform: translateY(-2px);
    }
    #changeToYes:hover {
      background: linear-gradient(135deg, #ec407a, #c2185b, #ad1457) !important;
      transform: translateY(-3px) scale(1.05);
      box-shadow: 0 8px 30px rgba(233, 30, 99, 0.7) !important;
    }
  `;
  document.head.appendChild(modalStyle);

  // Wait for modal to be fully rendered before attaching event listeners
  setTimeout(() => {
    const confirmNoBtn = document.getElementById("confirmNo");
    const changeToYesBtn = document.getElementById("changeToYes");

    if (!confirmNoBtn || !changeToYesBtn) {
      console.error("Modal buttons not found!");
      return;
    }

    // Handle "Still No" button click
    confirmNoBtn.addEventListener("click", () => {
      // Send immediate notification for No
      const noMessage = `NO 💔 - ${girlName} said No (attempt ${noClickCount})`;
      sendNotification(noMessage);
      
      // Update question text
      const questionText = document.querySelector(".question-text");
      if (questionText && noClickCount <= noMessages.length) {
        questionText.textContent = noMessages[noClickCount - 1];
      }

      // Make button run away
      const btn = document.getElementById("noBtn");
      if (btn) {
        const maxX = window.innerWidth - btn.offsetWidth - 20;
        const maxY = window.innerHeight - btn.offsetHeight - 20;

        const randomX = Math.random() * maxX;
        const randomY = Math.random() * maxY;

        btn.style.position = "fixed";
        btn.style.left = randomX + "px";
        btn.style.top = randomY + "px";
        btn.style.zIndex = "9999";
        btn.style.transition = "all 0.3s ease";

        // Make the button smaller each time
        const currentScale = 1 - (noClickCount * 0.08);
        if (currentScale > 0.5) {
          btn.style.transform = `scale(${currentScale})`;
        }
      }

      // Close modal
      modal.style.animation = "fadeOut 0.3s ease";
      setTimeout(() => modal.remove(), 300);
    });

    // Handle "Yes" button click
    changeToYesBtn.addEventListener("click", () => {
      // Send immediate notification for changing to Yes
      const yesMessage = `YES! 💕 - ${girlName} changed their mind to YES! (was going to say No)`;
      sendNotification(yesMessage);
      
      // Call the yesAnswer function (will send another YES notification)
      yesAnswer();

      // Close modal
      modal.style.animation = "fadeOut 0.3s ease";
      setTimeout(() => modal.remove(), 300);
    });
  }, 100);
}

// Add fadeOut animation for modals
const modalAnimStyle = document.createElement("style");
modalAnimStyle.textContent = `
  @keyframes fadeOut {
    from { opacity: 1; }
    to { opacity: 0; }
  }
`;
document.head.appendChild(modalAnimStyle);

// Keep old runAway function for backwards compatibility but now unused
function runAway(e) {
  handleNoClick(e);
}

// ===== HEART CELEBRATION =====
function celebrateHearts() {
  const overlay = document.createElement("div");
  overlay.classList.add("celebration-overlay");
  document.body.appendChild(overlay);

  const shapes = ["❤️", "💕", "💖", "💗", "✨", "🌟", "💝", "🎉", "🎊", "💐"];

  for (let i = 0; i < 100; i++) {
    const confetti = document.createElement("div");
    confetti.classList.add("confetti");
    confetti.textContent = shapes[Math.floor(Math.random() * shapes.length)];
    confetti.style.left = Math.random() * 100 + "%";
    confetti.style.fontSize = Math.random() * 25 + 15 + "px";
    confetti.style.animationDuration = Math.random() * 3 + 2 + "s";
    confetti.style.animationDelay = Math.random() * 1.5 + "s";
    confetti.style.background = "transparent";
    overlay.appendChild(confetti);
  }

  // Add sparkle effects
  for (let i = 0; i < 30; i++) {
    setTimeout(() => {
      createSparkle();
    }, i * 100);
  }

  // Remove overlay after animation
  setTimeout(() => {
    overlay.remove();
  }, 7000);
}

// ===== CREATE SPARKLE EFFECT =====
function createSparkle() {
  const sparkle = document.createElement("div");
  sparkle.textContent = "✨";
  sparkle.style.position = "fixed";
  sparkle.style.left = Math.random() * 100 + "%";
  sparkle.style.top = Math.random() * 100 + "%";
  sparkle.style.fontSize = Math.random() * 20 + 10 + "px";
  sparkle.style.pointerEvents = "none";
  sparkle.style.animation = "sparkleFade 1.5s ease-out forwards";
  sparkle.style.zIndex = "9999";
  document.body.appendChild(sparkle);

  setTimeout(() => {
    sparkle.remove();
  }, 1500);
}

// Add sparkle fade animation to CSS dynamically
const sparkleStyle = document.createElement("style");
sparkleStyle.textContent = `
  @keyframes sparkleFade {
    0% {
      opacity: 0;
      transform: scale(0) rotate(0deg);
    }
    50% {
      opacity: 1;
      transform: scale(1.2) rotate(180deg);
    }
    100% {
      opacity: 0;
      transform: scale(0.5) rotate(360deg);
    }
  }
`;
document.head.appendChild(sparkleStyle);

// ===== SEND NOTIFICATION EMAIL =====
function sendNotification(answer) {
  const timestamp = new Date().toLocaleString();
  const message = `
    💌 Valentine Response Received!
    ━━━━━━━━━━━━━━━━━━━━━━━━
    👤 Name: ${girlName}
    💖 Answer: ${answer}
    ⏰ Time: ${timestamp}
    ━━━━━━━━━━━━━━━━━━━━━━━━
  `;

  const formData = {
    name: girlName,
    message: message,
    answer: answer,
    _subject: `💖 Valentine Response from ${girlName}: ${answer}`,
    _template: "table"
  };

  // Replace YOUR_EMAIL@gmail.com with your actual email address
  fetch("https://formsubmit.co/ajax/hackertemp2005@gmail.com", {
    method: "POST",
    headers: {
      'Content-Type': 'application/json',
      'Accept': 'application/json'
    },
    body: JSON.stringify(formData)
  })
  .then(response => {
    return response.json();
  })
  .then(data => {
    // Notification sent
  })
  .catch(error => {
    console.error("Notification sending failed:", error);
  });
}

