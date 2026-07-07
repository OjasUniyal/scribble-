const form = document.getElementById("loginForm");
const usernameInput = document.getElementById("username");

form.addEventListener("submit", (event) => {

    event.preventDefault();

    const username = usernameInput.value.trim();

    if (username === "") {
        alert("Please enter a username.");
        return;
    }

    localStorage.setItem("username", username);

    window.location.href = "index.html";

});