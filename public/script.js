const message = document.querySelector(".success-message");

if (message) {
    setTimeout(() => {
    message.style.opacity = "0";

    setTimeout(() => {
    message.remove();
    }, 1000);

    }, 2000);
}