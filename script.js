// MOBILE MENU

function toggleMenu() {
    document.getElementById("navLinks").classList.toggle("active");
}

// BLADE SELECTION

let selectedBlade = "PHOENIX FURY";
let wins = 0;
let losses = 0;
let battles = 0;

const bladeEmojis = {
    "PHOENIX FURY": "🔥",
    "OCEAN TITAN": "🌊",
    "SHADOW STORM": "⚡"
};

function selectBlade(name) {
    selectedBlade = name;

    document.getElementById("playerName").innerText = name;
    document.getElementById("playerBlade").innerText = bladeEmojis[name];

    document.getElementById("battleStatus").innerText =
        name + " SELECTED! READY TO FIGHT?";

    document.querySelector(".arena").scrollIntoView({
        behavior: "smooth",
        block: "center"
    });
}

// BATTLE SYSTEM

function startBattle() {
    const button = document.getElementById("launchBtn");
    const status = document.getElementById("battleStatus");
    const player = document.getElementById("playerBlade");
    const enemy = document.querySelector(".enemy");

    button.disabled = true;

    player.classList.add("spinning");
    enemy.classList.add("spinning");

    status.innerText = "⚡ 3... 2... 1... LET IT RIP!";

    button.innerText = "BATTLE IN PROGRESS...";

    setTimeout(function() {

        const playerPower = Math.floor(Math.random() * 100) + 1;
        const enemyPower = Math.floor(Math.random() * 100) + 1;

        battles++;

        if (playerPower >= enemyPower) {
            wins++;
            status.innerText =
                "🏆 VICTORY! " + selectedBlade + " WINS!";

        } else {
            losses++;
            status.innerText =
                "💥 DEFEAT! OCEAN TITAN WINS THIS ROUND!";
        }

        document.getElementById("wins").innerText = wins;
        document.getElementById("losses").innerText = losses;
        document.getElementById("battles").innerText = battles;

        player.classList.remove("spinning");
        enemy.classList.remove("spinning");

        button.disabled = false;
        button.innerText = "⚡ BATTLE AGAIN";

    }, 2500);
}

// CLOSE MOBILE MENU WHEN LINK IS CLICKED

document.querySelectorAll("#navLinks a").forEach(function(link) {
    link.addEventListener("click", function() {
        document.getElementById("navLinks").classList.remove("active");
    });
});
