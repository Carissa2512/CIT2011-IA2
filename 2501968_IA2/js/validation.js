document.addEventListener("DOMContentLoaded", () => {
    const form = document.getElementById("registration-form");
    const fileInput = document.getElementById("avatar-upload");
    const dropArea = document.getElementById("drop-area");
    
    // UI Elements
    const uploadPrompt = document.getElementById("upload-prompt");
    const uploadPreview = document.getElementById("upload-preview");
    const previewImg = document.getElementById("preview-img");
    
    // Form State
    let uploadedFileBase64 = "";

    // 1. Handle File Uploads
    fileInput.addEventListener("change", handleFileSelect);
    
    // Drag and drop events
    ['dragenter', 'dragover'].forEach(eventName => {
        dropArea.addEventListener(eventName, (e) => { e.preventDefault(); dropArea.classList.add('dragover'); });
    });
    ['dragleave', 'drop'].forEach(eventName => {
        dropArea.addEventListener(eventName, (e) => { e.preventDefault(); dropArea.classList.remove('dragover'); });
    });
    dropArea.addEventListener('drop', (e) => {
        const file = e.dataTransfer.files[0];
        fileInput.files = e.dataTransfer.files;
        handleFileSelect({ target: { files: [file] } });
    });

    function handleFileSelect(e) {
        const file = e.target.files[0];
        if (!file) return;

        const fileError = document.getElementById("avatar-error");

        // Validate Type
        if (!['image/jpeg', 'image/png'].includes(file.type)) {
            fileError.textContent = "File type must be JPG or PNG.";
            fileError.style.display = "block";
            return;
        }
        // Validate Size (500KB = 500 * 1024 bytes)
        if (file.size > 500 * 1024) {
            fileError.textContent = "File too large. Please upload a photo under 500KB.";
            fileError.style.display = "block";
            return;
        }

        fileError.textContent = "";
        fileError.style.display = "none";

        // Preview Image using FileReader (Required for localStorage)
        const reader = new FileReader();
        reader.onload = (event) => {
            uploadedFileBase64 = event.target.result;
            previewImg.src = uploadedFileBase64;
            uploadPrompt.hidden = true;
            uploadPreview.hidden = false;
            dropArea.style.border = "1px solid rgba(255,255,255,0.2)";
        };
        reader.readAsDataURL(file);
    }

    // Remove/Change image buttons
    document.getElementById("remove-btn").addEventListener("click", () => {
        fileInput.value = "";
        uploadedFileBase64 = "";
        uploadPrompt.hidden = false;
        uploadPreview.hidden = true;
    });
    document.getElementById("change-btn").addEventListener("click", () => fileInput.click());

    // ==========================================
    // 2. Form Submission & Validation
    // ==========================================
    form.addEventListener("submit", (e) => {
        e.preventDefault();
        let isValid = true;

        const name = document.getElementById("fullName").value.trim();
        const email = document.getElementById("email").value.trim();
        
        const githubInput = document.getElementById("github").value.trim();
        const github = githubInput === "" ? "@Carissa2512" : githubInput; 
        // ------------------------------------------

        // Reset Errors
        document.querySelectorAll(".error-msg").forEach(el => el.style.display = "none");
        document.querySelectorAll("input").forEach(el => el.classList.remove("error-input"));

        // Validate Name
        if (name === "") {
            showError("fullName", "name-error", "Full name is required.");
            isValid = false;
        }

        // Validate Email (Regex)
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(email)) {
            showError("email", "email-error", "Please enter a valid email address.");
            isValid = false;
        }

        // Validate GitHub (Must start with @)
        const githubRegex = /^@[a-zA-Z0-9-]+$/;
        if (!githubRegex.test(github)) {
            showError("github", "github-error", "Please enter a valid GitHub handle starting with @.");
            isValid = false;
        }

        // Validate Avatar
        if (uploadedFileBase64 === "") {
            document.getElementById("avatar-error").textContent = "Please upload an avatar.";
            document.getElementById("avatar-error").style.display = "block";
            isValid = false;
        }

        // Save to localStorage if valid
        if (isValid) {
            const userData = {
                fullName: name,
                email: email,
                github: github, // This will now be @Carissa2512 if left blank
                avatar: uploadedFileBase64
            };
            localStorage.setItem("codingConfUser", JSON.stringify(userData));
            window.location.href = "ticket.html";
        }
    });

    function showError(inputId, errorId, message) {
        document.getElementById(inputId).classList.add("error-input");
        const errorEl = document.getElementById(errorId);
        errorEl.textContent = message;
        errorEl.style.display = "block";
    }
});
