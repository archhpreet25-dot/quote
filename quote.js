const quotes = [
  "Artificial intelligence amplifies human potential.",
  "Data is powerful, but insight is priceless.",
  "The future is built by those who learn continuously.",
  "AI is a tool — creativity is the real engine.",
  "Innovation begins where curiosity lives.",
  "Technology evolves, learning never stops."
];

const quoteText = document.getElementById("quoteText");
const quoteBox = document.getElementById("quoteBox");
const button = document.getElementById("generateBtn");

button.addEventListener("click", () => {
  const randomIndex = Math.floor(Math.random() * quotes.length);
  quoteText.textContent = quotes[randomIndex];

  quoteBox.classList.add("active");
  setTimeout(() => {
    quoteBox.classList.remove("active");
  }, 300);
});
