let currentValue = "";

const display = document.createElement("input");
display.type = "text";
display.readOnly = true;
display.placeholder = "0";
display.className = "display";

const container = document.querySelector(".item-canter");
container.insertBefore(display, container.children[1]);

const buttons = document.querySelectorAll("button");

buttons.forEach((btn) => {
  btn.addEventListener("click", () => {
    const value = btn.innerText;

    if (value === "C") {
      currentValue = "";
    } else if (value === "=") {
      try {
        currentValue = eval(currentValue.replace("x", "*").replace("÷", "/"));
      } catch {
        currentValue = "Error";
      }
    } else if (value === "+/-") {
      currentValue = currentValue ? String(Number(currentValue) * -1) : "";
    } else {
      currentValue += value;
    }

    display.value = currentValue;
  });
});
