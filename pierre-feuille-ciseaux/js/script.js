// ===== Règles du jeu =====
const WINNING_SCORE = 5;
const CHOICES = ["pierre", "feuille", "ciseaux"];
const ICONS = { pierre: "✊", feuille: "✋", ciseaux: "✌️" };
// Chaque coup bat celui indiqué en valeur
const BEATS = { pierre: "ciseaux", feuille: "pierre", ciseaux: "feuille" };

// ===== Éléments du DOM =====
const playerScoreEl = document.getElementById("player-score");
const computerScoreEl = document.getElementById("computer-score");
const playerHandEl = document.getElementById("player-hand");
const computerHandEl = document.getElementById("computer-hand");
const roundResultEl = document.getElementById("round-result");
const choiceButtons = document.querySelectorAll(".choice-btn");
const resetButton = document.getElementById("reset-btn");
const historyList = document.getElementById("history-list");

let playerScore = 0;
let computerScore = 0;
let roundNumber = 0;

// ===== Logique =====
function getComputerChoice() {
    return CHOICES[Math.floor(Math.random() * CHOICES.length)];
}

// Renvoie "win", "lose" ou "draw" du point de vue du joueur
function getOutcome(player, computer) {
    if (player === computer) return "draw";
    return BEATS[player] === computer ? "win" : "lose";
}

function capitalize(word) {
    return word.charAt(0).toUpperCase() + word.slice(1);
}

// Relance une animation CSS en retirant puis en remettant la classe
function restartAnimation(element, className) {
    element.classList.remove(className);
    void element.offsetWidth;
    element.classList.add(className);
}

function setButtonsDisabled(disabled) {
    choiceButtons.forEach(function (button) {
        button.disabled = disabled;
    });
}

function addHistoryEntry(player, computer, outcome) {
    const labels = { win: "gagnée", lose: "perdue", draw: "égalité" };
    const item = document.createElement("li");
    item.textContent = "Manche " + roundNumber + " : " + capitalize(player) + " contre " +
        capitalize(computer) + " → " + labels[outcome];
    historyList.prepend(item);
}

function playRound(playerChoice) {
    const computerChoice = getComputerChoice();
    const outcome = getOutcome(playerChoice, computerChoice);
    roundNumber++;

    playerHandEl.textContent = ICONS[playerChoice];
    computerHandEl.textContent = ICONS[computerChoice];
    restartAnimation(playerHandEl, "shake");
    restartAnimation(computerHandEl, "shake");

    roundResultEl.className = "round-result " + outcome;
    if (outcome === "win") {
        playerScore++;
        restartAnimation(playerScoreEl, "bump");
        roundResultEl.textContent = "Gagné ! " + capitalize(playerChoice) + " bat " + computerChoice + ".";
    } else if (outcome === "lose") {
        computerScore++;
        restartAnimation(computerScoreEl, "bump");
        roundResultEl.textContent = "Perdu ! " + capitalize(computerChoice) + " bat " + playerChoice + ".";
    } else {
        roundResultEl.textContent = "Égalité ! Vous avez tous les deux joué " + playerChoice + ".";
    }

    playerScoreEl.textContent = playerScore;
    computerScoreEl.textContent = computerScore;
    addHistoryEntry(playerChoice, computerChoice, outcome);
    checkEndOfGame();
}

// Fin de partie : premier à 5 points
function checkEndOfGame() {
    if (playerScore === WINNING_SCORE || computerScore === WINNING_SCORE) {
        const playerWon = playerScore === WINNING_SCORE;
        roundResultEl.className = "round-result " + (playerWon ? "win" : "lose");
        roundResultEl.textContent = (playerWon ? "🏆 Bravo, vous remportez la partie " : "💻 L'ordinateur remporte la partie ") +
            playerScore + " à " + computerScore + " ! Cliquez sur « Rejouer ».";
        setButtonsDisabled(true);
    }
}

function resetGame() {
    playerScore = 0;
    computerScore = 0;
    roundNumber = 0;
    playerScoreEl.textContent = "0";
    computerScoreEl.textContent = "0";
    playerHandEl.textContent = "❔";
    computerHandEl.textContent = "❔";
    roundResultEl.className = "round-result";
    roundResultEl.textContent = "Choisissez votre coup pour commencer.";
    historyList.innerHTML = "";
    setButtonsDisabled(false);
}

// ===== Événements =====
choiceButtons.forEach(function (button) {
    button.addEventListener("click", function () {
        playRound(button.dataset.choice);
    });
});

resetButton.addEventListener("click", resetGame);
