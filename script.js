const myButton = document.createElement("button");
myButton.innerText = "Click Me!";
myButton.style.padding = "10px 20px";
myButton.style.backgroundColor = "#6200ee";
myButton.style.color = "white";
myButton.style.border = "none";
myButton.style.borderRadius = "5px";
myButton.style.cursor = "pointer";
myButton.addEventListener("click", () => {
  alert("Button Created and Clicked ");
  console.log("Action successful.");
});
document.body.appendChild(myButton);
