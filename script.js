const lamp = document.querySelector("#lamp");
const handle = document.querySelector("#handle");
const cord = document.querySelector("#cord");
const light = document.querySelector("#light");

let isDragging = false;

let startY = 0;

let pullDistance = 0;

let isLampOn = false;

const MAX_PULL = 100;

const MIN_PULL_TO_TOGGLE = 35;

handle.addEventListener("pointerdown", (event) => {
  isDragging = true;

  startY = event.clientY;

  pullDistance = 0;

  handle.setPointerCapture(event.pointerId);

  handle.style.transition = "none";

  cord.style.transition = "none";
});

document.addEventListener("pointermove", (event) => {
  if (!isDragging) {
    return;
  }

  let distance = event.clientY - startY;

  if (distance < 0) {
    distance = 0;
  }

  if (distance > MAX_PULL) {
    distance = MAX_PULL;
  }

  pullDistance = distance;

  cord.style.transform = `scaleY(${1 + distance / 120})`;

  handle.style.transform = `translateY(${distance}px)`;
});

document.addEventListener("pointerup", () => {
  if (!isDragging) {
    return;
  }

  isDragging = false;

  cord.style.transition = "transform 0.4s cubic-bezier(0.34, 1.56, 0.64, 1)";

  handle.style.transition = "transform 0.4s cubic-bezier(0.34, 1.56, 0.64, 1)";

  cord.style.transform = "scaleY(1)";

  handle.style.transform = "translateY(0)";

  if (pullDistance >= MIN_PULL_TO_TOGGLE) {
    toggleLamp();
  }

  pullDistance = 0;
});

function toggleLamp() {
  isLampOn = !isLampOn;

  if (isLampOn) {
    turnOnLamp();
  } else {
    turnOffLamp();
  }
}

function turnOnLamp() {
  lamp.classList.add("on");

  light.classList.add("active");
}

function turnOffLamp() {
  lamp.classList.remove("on");

  light.classList.remove("active");
}
