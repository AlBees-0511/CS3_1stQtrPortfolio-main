function openNav() {
  document.getElementById("woah").style.width = "250px";
}

function closeNav() {
  document.getElementById("woah").style.width = "0";
}

function checkPersistence() {
    const overlay = document.getElementById("loginOverlay");
    if (localStorage.getItem("isLoggedIn") === "true") {
        if (overlay) {
            overlay.style.display = "none";
        }
    }
}

checkPersistence();

document.addEventListener("DOMContentLoaded", function() {
    checkPersistence();

    const overlay = document.getElementById("loginOverlay");
    const form = document.getElementById("loginForm");
    const title = document.getElementById("loginTitle");
    const game1Link = document.getElementById("game1-link");
    const leadLink = document.getElementById("lead-link");

    if (!localStorage.getItem("startTime")) {
        localStorage.setItem("startTime", Date.now());
    }

    const savedUser = localStorage.getItem("storedUser");
    if (savedUser && title) {
        title.innerText = "Explorer Login";
    }

    if (localStorage.getItem("game2Complete") !== "true") {
        if (game1Link) game1Link.classList.add("locked-link");
    }

    if (localStorage.getItem("gameFinished") !== "true") {
        if (leadLink) leadLink.classList.add("locked-link");
    }

    if (form) {
        form.addEventListener("submit", (e) => {
            e.preventDefault();
            const u = document.getElementById("user").value;
            const p = document.getElementById("pass").value;
            const savedPass = localStorage.getItem("storedPass");

            if (!savedUser) {
                localStorage.removeItem("startTime");
                localStorage.removeItem("gameFinished");
                localStorage.removeItem("game2Complete");
                
                localStorage.setItem("storedUser", u);
                localStorage.setItem("storedPass", p);
                localStorage.setItem("isLoggedIn", "true");
                localStorage.setItem("startTime", Date.now());
                if (overlay) overlay.style.display = "none";
            } else {
                if (u === savedUser && p === savedPass) {
                    localStorage.setItem("isLoggedIn", "true");
                    if (overlay) overlay.style.display = "none";
                } else {
                    const err = document.getElementById("err");
                    if (err) {
                        err.innerText = "Invalid credentials";
                    } else {
                        alert("Invalid credentials");
                    }
                }
            }
        });
    }
});

function logout() {
    localStorage.removeItem("isLoggedIn");
    localStorage.removeItem("startTime");
    localStorage.removeItem("gameFinished");
    location.reload();
}

function showLoreLogin() { 
    const lore = document.getElementById("loreOverlay");
    if (lore) lore.style.display = "flex"; 
}

function hideLoreLogin() { 
    const lore = document.getElementById("loreOverlay");
    if (lore) lore.style.display = "none"; 
}

function checkLore() {
    const key = document.getElementById("loreKey").value;
    if (key === "41729") {
        const start = localStorage.getItem("startTime");
        const totalTime = (Date.now() - start) / 1000;
        const formattedScore = parseFloat(totalTime.toFixed(3));
        const playerName = localStorage.getItem("storedUser") || "Unknown Explorer";

        let userComment = prompt("System Decrypted! Enter your message:", "Mission Accomplished.");
        if (userComment === null) userComment = "..."; 

        let leaderboard = loadLeaderboard();
        leaderboard.push({ 
            name: playerName, 
            score: formattedScore, 
            message: userComment 
        });
        
        leaderboard.sort((a, b) => a.score - b.score);
        saveLeaderboard(leaderboard);

        localStorage.setItem("gameFinished", "true");
        localStorage.removeItem("startTime");
        localStorage.setItem("game1Complete", "false")
        localStorage.setItem("game2Complete", "false")

        alert("Access Granted.");
        window.location.href = "RecLead.html";

    } else {
        alert("The paper flies away.");
    }
}

const STORAGE_KEY = 'gameLeaderboard';
const ENTRIES_PER_PAGE = 5;
let currentPage = 1;

function loadLeaderboard() {
    const data = localStorage.getItem(STORAGE_KEY);
    return data ? JSON.parse(data) : [];
}

function saveLeaderboard(data) {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
}

function deleteScore(index) {
    let leaderboard = loadLeaderboard();
    leaderboard.splice(index, 1);
    saveLeaderboard(leaderboard);
    displayLeaderboard();
}

function displayLeaderboard() {
    const leaderboard = loadLeaderboard();
    const tbody = document.getElementById('leaderboardBody');
    if (!tbody) return;

    tbody.innerHTML = '';
    const start = (currentPage - 1) * ENTRIES_PER_PAGE;
    const end = start + ENTRIES_PER_PAGE;
    const paginatedEntries = leaderboard.slice(start, end);

    paginatedEntries.forEach((entry, index) => {
        const row = `<tr>
            <td>${start + index + 1}</td>
            <td>${entry.name}</td>
            <td style="font-style: italic;">"${entry.message || ''}"</td>
            <td>${entry.score}s</td>
            <td><button onclick="deleteScore(${start + index})">X</button></td>
        </tr>`;
        tbody.innerHTML += row;
    });

    const prevBtn = document.getElementById('prevBtn');
    const nextBtn = document.getElementById('nextBtn');
    if (prevBtn) prevBtn.disabled = currentPage === 1;
    if (nextBtn) nextBtn.disabled = end >= leaderboard.length;
}

function changePage(direction) {
    currentPage += direction;
    displayLeaderboard();
}

function Returnhome() {
    window.location.href = "../Start/mainPROJECT.html";
}

document.addEventListener("DOMContentLoaded", function() {
    if (window.location.pathname.includes("RecLead.html")) {
        if (localStorage.getItem("gameFinished") !== "true") {
            window.location.href = "mainPROJECT.html";
        } else {
            displayLeaderboard();
        }
    }
});
