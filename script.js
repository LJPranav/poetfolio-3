
// Load everything on startup
window.onload = function () {
    loadTheme();
    loadProfilePicture();

    if (localStorage.getItem("aboutMe")) {
        document.getElementById("aboutMe").value = localStorage.getItem("aboutMe");
    }

    loadEssays();
};

/* THEME TOGGLE */
function toggleTheme() {
    document.body.classList.toggle("light");
    localStorage.setItem("theme", document.body.classList.contains("light") ? "light" : "dark");
}

function loadTheme() {
    let theme = localStorage.getItem("theme");
    if (theme === "light") {
        document.body.classList.add("light");
    }
}

/* ABOUT ME SAVING */
function saveAboutMe() {
    let text = document.getElementById("aboutMe").value;
    localStorage.setItem("aboutMe", text);
    alert("Your info has been saved!");
}

/* PROFILE IMAGE UPLOAD */
function uploadProfilePicture() {
    let file = document.getElementById("profileUpload").files[0];
    if (!file) return;

    let reader = new FileReader();
    reader.onload = function (e) {
        localStorage.setItem("profilePic", e.target.result);
        loadProfilePicture();
    };
    reader.readAsDataURL(file);
}

function loadProfilePicture() {
    let savedPic = localStorage.getItem("profilePic");
    if (savedPic) {
        document.getElementById("profileCircle").innerHTML =
            `<img src="${savedPic}" alt="Profile Picture">`;
    }
}

/* ESSAY UPLOAD */
function uploadEssay() {
    let title = document.getElementById("essayTitle").value;
    let description = document.getElementById("essayDescription").value;
    let file = document.getElementById("essayFile").files[0];

    if (!title || !description || !file) {
        alert("Please fill all fields and upload a file.");
        return;
    }

    let reader = new FileReader();
    reader.onload = function (e) {
        let essay = {
            title: title,
            description: description,
            fileName: file.name,
            fileData: e.target.result
        };

        let essays = JSON.parse(localStorage.getItem("essays") || "[]");
        essays.push(essay);
        localStorage.setItem("essays", JSON.stringify(essays));

        loadEssays();
        alert("Essay uploaded successfully!");
    };
    reader.readAsDataURL(file);
}

/* LOAD ESSAYS */
function loadEssays() {
    let list = document.getElementById("essaysList");
    list.innerHTML = "";

    let essays = JSON.parse(localStorage.getItem("essays") || "[]");

    essays.forEach((essay) => {
        let div = document.createElement("div");
        div.className = "essay-item";

        div.innerHTML = `
            <h3>${essay.title}</h3>
            <p>${essay.description}</p>
            <a download="${essay.fileName}" href="${essay.fileData}">Download File</a>
        `;

        list.appendChild(div);
    });
}
