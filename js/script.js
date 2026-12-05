// Mobile menu toggle
const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");
const authButtons = document.getElementById("authButtons");

menuToggle.addEventListener("click", () => {
  navLinks.classList.toggle("open");
  authButtons.classList.toggle("open");
});

// Button messages and alerts
const actionMessage = document.getElementById("actionMessage");
const playNowBtn = document.getElementById("playNowBtn");
const loginBtn = document.getElementById("loginBtn");
const signupBtn = document.getElementById("signupBtn");
const ctaSignupBtn = document.getElementById("ctaSignupBtn");

playNowBtn.addEventListener("click", () => {
  actionMessage.textContent = "Matching you with an opponent...";
  alert("Starting Play Now!");
});

loginBtn.addEventListener("click", () => {
  alert("Log In clicked!");
});

signupBtn.addEventListener("click", () => {
  alert("Sign Up clicked! Create your free account.");
});

ctaSignupBtn.addEventListener("click", () => {
  alert("Account sign-up started!");
});

const featureButtons = document.querySelectorAll(".feature-btn");
featureButtons.forEach((button) => {
  button.addEventListener("click", () => {
    const feature = button.getAttribute("data-feature");
    alert("Opening " + feature);
  });
});

const socialLinks = document.querySelectorAll(".social-link");
socialLinks.forEach((link) => {
  link.addEventListener("click", () => {
    const platform = link.getAttribute("data-platform");
    alert("Visiting ChessMate on " + platform);
  });
});

// Static chessboard visual
const startingBoard = [
  ["♜", "♞", "♝", "♛", "♚", "♝", "♞", "♜"],
  ["♟", "♟", "♟", "♟", "♟", "♟", "♟", "♟"],
  ["", "", "", "", "", "", "", ""],
  ["", "", "", "", "", "", "", ""],
  ["", "", "", "", "", "", "", ""],
  ["", "", "", "", "", "", "", ""],
  ["♙", "♙", "♙", "♙", "♙", "♙", "♙", "♙"],
  ["♖", "♘", "♗", "♕", "♔", "♗", "♘", "♖"]
];

const chessboardEl = document.getElementById("chessboard");

for (let row = 0; row < 8; row++) {
  for (let col = 0; col < 8; col++) {
    const square = document.createElement("div");
    square.classList.add("square");
    square.classList.add((row + col) % 2 === 0 ? "light" : "dark");
    square.textContent = startingBoard[row][col];
    chessboardEl.appendChild(square);
  }
}