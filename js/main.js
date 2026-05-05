onload = () =>{
        document.body.classList.remove("container");
};
// Audio
let myAudio = new Audio("./js/haru.mp3");
myAudio.loop = true;

const savedTime = sessionStorage.getItem("audioTime");
if (savedTime) {
    myAudio.currentTime = parseFloat(savedTime);
}

setInterval(() => {
    sessionStorage.setItem("audioTime", myAudio.currentTime);
}, 500);

myAudio.play().catch(() => {
    document.addEventListener("click", function handler() {
        myAudio.play().catch(() => {});
        document.removeEventListener("click", handler);
    });
});

// ... phần code cũ của main.js bên dưới