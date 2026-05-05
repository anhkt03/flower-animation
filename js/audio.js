let myAudio = new Audio("./js/haru.mp3");

window.onload = function () {
    myAudio.loop = true;

    // Khôi phục thời gian nhạc từ trang trước
    const savedTime = sessionStorage.getItem("audioTime");
    if (savedTime) {
        myAudio.currentTime = parseFloat(savedTime);
    }

    // Lưu thời gian nhạc mỗi 500ms
    setInterval(() => {
        sessionStorage.setItem("audioTime", myAudio.currentTime);
    }, 500);

    // Thử play ngay
    const tryPlay = () => {
        myAudio.play().catch(() => {});
    };

    tryPlay();

    // Nếu bị block autoplay, chờ user click bất kỳ đâu
    document.addEventListener("click", function handler() {
        myAudio.play().catch(() => {});
        document.removeEventListener("click", handler);
    });
};