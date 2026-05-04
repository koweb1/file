const button = document.getElementById("btn");
const text = document.getElementById("text");
const title = document.getElementById("title");

button.addEventListener("click", () => {
  title.textContent = "You clicked!";
  text.textContent = "Nice 🎉 You just used JavaScript!";
});
