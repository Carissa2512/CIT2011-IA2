document.addEventListener("DOMContentLoaded", () => {
    // 1. Retrieve data from localStorage
    const userDataString = localStorage.getItem("codingConfUser");

    // 2. Route Guard: If no data exists, redirect to index.html
    if (!userDataString) {
        window.location.href = "index.html";
        return; // Stop execution
    }

    // 3. Parse the data
    const user = JSON.parse(userDataString);

    // 4. Populate the DOM elements
    // Get just the first name for the greeting
    const firstName = user.fullName.split(' ')[0]; 
    document.getElementById("display-name").textContent = firstName;
    document.getElementById("display-full-name").textContent = user.fullName;
    document.getElementById("display-email").textContent = user.email;
    document.getElementById("display-avatar").src = user.avatar;

    // 5. Setup GitHub Link
    const githubLink = document.getElementById("display-github");
    // Remove the @ symbol for the URL
    const githubUsername = user.github.replace('@', '');
    githubLink.href = `https://github.com/${githubUsername}`;
    githubLink.textContent = user.github; // Display @username

    // 6. Generate a random ticket serial
    const randomSerial = Math.floor(10000 + Math.random() * 90000);
    document.getElementById("display-serial").textContent = `#${randomSerial}`;
});
