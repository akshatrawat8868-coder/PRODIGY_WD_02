const display = document.getElementById("display");
const startBtn = document.getElementById("start");
const pauseBtn = document.getElementById("pause");
const resetBtn = document.getElementById("reset");
const lapBtn = document.getElementById("lap");
const laps = document.getElementById("laps");

let startTime = 0;
let elapsedTime = 0;
let timerInterval = null;

function formatTime(time) {
    let milliseconds = time % 1000;
    let seconds = Math.floor((time / 1000) % 60);
    let minutes = Math.floor((time / (1000 * 60)) % 60);
    let hours = Math.floor((time / (1000 * 60 * 60)));

    return (
        String(hours).padStart(2, "0") + ":" +
        String(minutes).padStart(2, "0") + ":" +
        String(seconds).padStart(2, "0") + "." +
        String(milliseconds).padStart(3, "0")
    );
}

function updateTime() {
    elapsedTime = Date.now() - startTime;
    display.textContent = formatTime(elapsedTime);
}

startBtn.addEventListener("click", () => {
    if (timerInterval) return;

    startTime = Date.now() - elapsedTime;

    timerInterval = setInterval(updateTime, 10);
});

pauseBtn.addEventListener("click", () => {
    clearInterval(timerInterval);
    timerInterval = null;
});

resetBtn.addEventListener("click", () => {
    clearInterval(timerInterval);
    timerInterval = null;
    elapsedTime = 0;
    display.textContent = "00:00:00.000";
    laps.innerHTML = "";
});

lapBtn.addEventListener("click", () => {
    if (!timerInterval) return;

    const li = document.createElement("li");
    li.textContent = formatTime(elapsedTime);
    laps.prepend(li);
});
const themeBtn = document.getElementById("theme");

themeBtn.addEventListener("click", () => {
    document.body.classList.toggle("light-mode");

    if(document.body.classList.contains("light-mode")){
        themeBtn.textContent = "🌙 Dark Mode";
    }else{
        themeBtn.textContent = "☀️ Light Mode";
    }
});
document.addEventListener("keydown", (e) => {

    if (e.code === "Space") {
        e.preventDefault();

        if (timerInterval) {
            clearInterval(timerInterval);
            timerInterval = null;
        } else {
            startTime = Date.now() - elapsedTime;
            timerInterval = setInterval(updateTime, 10);
        }
    }

});
function updateClock(){

    const now = new Date();

    document.getElementById("clock").textContent =
        now.toLocaleTimeString();

    document.getElementById("date").textContent =
        now.toDateString();

}

setInterval(updateClock,1000);

updateClock();