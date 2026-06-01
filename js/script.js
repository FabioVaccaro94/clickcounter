let counter = document.createElement("span");
let counterValue = 0;
let themeBtn;

function createUI() {
    const counterDiv = document.createElement("div");
    counterDiv.classList.add("counter-container");
    const resetDiv = document.createElement("div");
    resetDiv.classList.add("reset-container");
    const incrementBtn = document.createElement("button");
    incrementBtn.classList.add("btn");
    const decrementBtn = document.createElement("button");
    decrementBtn.classList.add("btn");
    const resetBtn = document.createElement("button");
    themeBtn = document.createElement("button");

    incrementBtn.textContent = "+";
    decrementBtn.textContent = "-";
    counter.textContent = "0";
    resetBtn.textContent = "RESET";
    themeBtn.textContent = "🌙";

    document.body.append(resetDiv);
    document.body.append(counterDiv);

    resetDiv.append(resetBtn);
    resetDiv.append(themeBtn);
    counterDiv.append(decrementBtn);

    counterDiv.append(counter);

    counterDiv.append(incrementBtn);

    incrementBtn.addEventListener("click", function () {
        increment()
    })
    decrementBtn.addEventListener("click", function () {
        decrement()
    })
    resetBtn.addEventListener("click", function () {
        reset()
    })

    themeBtn.addEventListener("click", function () {
        toggleTheme()
    })
}

function increment() {
    counterValue++;
    counter.textContent = counterValue;
}

function decrement() {
    counterValue--;
    counter.textContent = counterValue;
}

function reset() {
    counterValue = 0;
    counter.textContent = counterValue;
}

function toggleTheme() {
    document.body.classList.toggle("dark-theme")
    if (themeBtn.textContent === "🌙") {
        themeBtn.textContent = "☀️"
    }
    else {
        themeBtn.textContent = "🌙"
    }
}

createUI();