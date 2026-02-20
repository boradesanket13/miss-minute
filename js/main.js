// -------------------------
// DIGITAL CLOCK
// -------------------------
let digital = document.getElementById("digital"),
  hrText = document.getElementById("hr"),
  minText = document.getElementById("min"),
  secText = document.getElementById("sec"),
  meridiemText = document.getElementById("meridiem");

setInterval(() => {
  let dateInfo = new Date();
  let timeTextInfo = dateInfo.toLocaleTimeString();
  let [hr, min, sec] = timeTextInfo.split(":");
  let meridiem = "AM";

  if (hr >= 12) {
    meridiem = "PM";
    if (hr > 12) hr = (hr - 12).toString().padStart(2, "0");
  }
  if (hr === "00") hr = "12";

  hrText.textContent = hr;
  minText.textContent = min;
  secText.textContent = sec;
  meridiemText.textContent = meridiem;
}, 1000);

// -------------------------
// ANALOG CLOCK ANGLES
// -------------------------
function updateAnalogClock() {
  let dateInfo = new Date();
  let hr = dateInfo.getHours();
  let min = dateInfo.getMinutes();
  let sec = dateInfo.getSeconds();
  let millisec = dateInfo.getMilliseconds();

  let hrAngle = hr * 30 + (min * 6) / 12;
  let minAngle = min * 6 + (sec * 6) / 60;
  let secAngle = sec * 6 + (millisec * 0.36) / 1000;

  setAngle("hr-hand", hrAngle);
  setAngle("min-hand", minAngle);
  setAngle("sec-hand", secAngle);
}
setInterval(updateAnalogClock, 50); // smooth update

function setAngle(wrapper, angle) {
  document.querySelectorAll("." + wrapper).forEach((element) => {
    element.style.transform = "rotate(" + angle + "deg)";
  });
}

// -------------------------
// THEME TOGGLE
// -------------------------
function themeChange() {
  let element = document.body;
  element.classList.toggle("darkmodecss");
  element.classList.toggle("cite");

  let x = document.querySelector(".heading");
  let icon = document.getElementById("icon");

  if (x.innerHTML === "Light") {
    x.innerHTML = "Dark";
    icon.classList.add("bxs-moon");
    icon.classList.remove("bxs-sun");
  } else {
    x.innerHTML = "Light";
    icon.classList.add("bxs-sun");
    icon.classList.remove("bxs-moon");
  }
}

// -------------------------
// CUSTOM BACKGROUND
// -------------------------
const clock = document.getElementById("clock");

// Color picker
const bgColorInput = document.getElementById("bg-color");
bgColorInput.addEventListener("input", (e) => {
  clock.style.background = e.target.value;
});

// Image upload
const bgImageInput = document.getElementById("bg-image");
bgImageInput.addEventListener("change", (e) => {
  const file = e.target.files[0];
  if (file) {
    const imageUrl = URL.createObjectURL(file);
    clock.style.background = `url(${imageUrl}) center/cover no-repeat`;
  }
});

// -------------------------
// QUOTES / JOKE API
// -------------------------
const quote = document.querySelector("q");
const cite = document.querySelector("cite");

async function updateJoke() {
  const response = await fetch("https://v2.jokeapi.dev/joke/Any");
  const data = await response.json();

  if (!data.error) {
    if (data.type === "single") {
      quote.innerText = data.joke;
    } else {
      quote.innerText = data.setup + "\n" + data.delivery;
    }
  } else {
    quote.textContent = "An error occurred";
    console.log(data);
  }
}

updateJoke(); // initial call

// -------------------------
// CLOCK STYLE SWITCHER
// -------------------------
let clock_style = {
  Normal: { name: "Normal", id: "normal" },
  Transparent: { name: "Transparent", id: "transparent" },
};

Object.values(clock_style).forEach((obj) => {
  let div = document.createElement("div");
  div.innerText = obj.name;

  div.addEventListener("click", () => {
    for (let element of document.getElementsByClassName("clk")) {
      if (element.dataset.name === obj.id) {
        element.classList.add("activeClk");
        element.classList.remove("hideClk");
      } else {
        element.classList.add("hideClk");
        element.classList.remove("activeClk");
      }
    }

    if (digital.dataset.name !== obj.id) {
      digital.classList.add(obj.id);
      digital.classList.remove(digital.dataset.name);
      digital.dataset.name = obj.id;
    }
  });

  document.getElementById("clocks").appendChild(div);
});