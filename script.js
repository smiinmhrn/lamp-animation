const lamp = document.querySelector(".blub");
const handle = document.querySelector(".handle");
const cord = document.querySelector(".cord");

let isDragging = false;
let startY;
let cordHeight = 150;

handle.addEventListener("mousedown", function (event) {
  isDragging = true;
  startY = event.clientY;
});

document.addEventListener("mouseup", function () {
  isDragging = false;
  cord.style.height = `${cordHeight}px`;
  lamp.classList.toggle("on");
});

document.addEventListener("mousemove", function (event) {
  if (isDragging) {
    let currentY = event.clientY - startY;
    cord.style.height = `${cordHeight + currentY}px`;
  }
});
