const lamp = document.querySelector(".blub");
const handle = document.querySelector(".handle");

handle.addEventListener("click", function () {
  lamp.classList.toggle("on");
});
