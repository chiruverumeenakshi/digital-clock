function showTime() {
    const now = new Date();

    let hours = now.getHours();
    let minutes = now.getMinutes();
    let seconds = now.getSeconds();
    let ampm = "AM";

    if (hours >= 12) {
        ampm = "PM";
    }

    hours = hours % 12;
    hours = hours ? hours : 12;

    hours = hours < 10 ? "0" + hours : hours;
    minutes = minutes < 10 ? "0" + minutes : minutes;
    seconds = seconds < 10 ? "0" + seconds : seconds;

    document.getElementById("time").innerText =
        `${hours}:${minutes}:${seconds} ${ampm}`;
}

setInterval(showTime, 1000);
showTime();

function toggleMode() {
    document.body.classList.toggle("dark");
    document.body.classList.toggle("light");
}
