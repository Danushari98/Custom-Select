const selected = document.getElementById("selected");
const optionsContainer = document.getElementById("optionsContainer");
const optionsList = document.querySelectorAll(".option");

selected.addEventListener("click", () => {
  const isOpen = optionsContainer.style.maxHeight === "200px";
  optionsContainer.style.maxHeight = isOpen ? "0px" : "200px";
});

optionsList.forEach(option => {
  option.addEventListener("click", () => {
    selected.textContent = option.textContent;
    optionsContainer.style.maxHeight = "0px";
  });
});
