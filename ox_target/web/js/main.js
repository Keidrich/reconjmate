import { createOptions } from "./createOptions.js";

const optionsWrapper = document.getElementById("options-wrapper");
const body = document.body;
const eyeWrapper = document.getElementById("eye"); // wrapper, not just one icon

window.addEventListener("message", (event) => {
  optionsWrapper.innerHTML = "";

  switch (event.data.event) {
    case "visible": {
      body.style.visibility = event.data.state ? "visible" : "hidden";
      eyeWrapper.classList.remove("on-target");
      eyeWrapper.classList.add("no-target");
      break;
    }

    case "leftTarget": {
      eyeWrapper.classList.remove("on-target");
      eyeWrapper.classList.add("no-target");
      break;
    }

    case "setTarget": {
      eyeWrapper.classList.remove("no-target");
      eyeWrapper.classList.add("on-target");

      if (event.data.options) {
        for (const type in event.data.options) {
          event.data.options[type].forEach((data, id) => {
            createOptions(type, data, id + 1);
          });
        }
      }

      if (event.data.zones) {
        for (let i = 0; i < event.data.zones.length; i++) {
          event.data.zones[i].forEach((data, id) => {
            createOptions("zones", data, id + 1, i + 1);
          });
        }
      }
      break;
    }
  }
});
