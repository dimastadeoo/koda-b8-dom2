const red = document.querySelector(".bg-not-aktif-red");
const yellow = document.querySelector(".bg-not-aktif-yellow");
const green = document.getElementById("green");
const container = document.querySelector(".container");

// Membuat wrapper utama
const trafficWrapper = document.createElement("div");
trafficWrapper.setAttribute("class", "traffic-wrapper");

// Membuat tiang
const pole = document.createElement("div");
pole.setAttribute("class", "pole");

// Membuat alas
const base = document.createElement("div");
base.setAttribute("class", "base");

// Memindahkan container lampu ke dalam wrapper
document.body.prepend(trafficWrapper);

// Menambahkan lampu, tiang, dan alas ke wrapper
trafficWrapper.append(container);
trafficWrapper.append(pole);
trafficWrapper.append(base);

function resetLights() {
    red.classList.remove("bg-red-aktif");
    yellow.classList.remove("bg-yellow-aktif");
    green.classList.remove("bg-green-aktif");
}

function startTrafficLight() {
    resetLights();
    red.classList.add("bg-red-aktif");

    window.setTimeout(() => {
        resetLights();
        yellow.classList.add("bg-yellow-aktif");

        window.setTimeout(() => {
            resetLights();
            green.classList.add("bg-green-aktif");

            window.setTimeout(() => {
                startTrafficLight();
            }, 3000);
        }, 2000);
    }, 3000);
}

startTrafficLight();