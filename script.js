const notFineBtn = document.getElementById("notFineBtn");
const superbBtn = document.getElementById("superbBtn");
const gifBox = document.getElementById("gifBox");

// Move "Suma" button when cursor comes near
notFineBtn.addEventListener("mouseenter", () => {
  const x = Math.random() * (window.innerWidth - 100);
  const y = Math.random() * (window.innerHeight - 50);

  notFineBtn.style.left = x + "px";
  notFineBtn.style.top = y + "px";
});

// Show GIF when "Tell Something" is clicked
superbBtn.addEventListener("click", () => {
  gifBox.style.display = "block";
});
