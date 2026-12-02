function snakeWaterGunGame() {
    alert("This game will be of 10 rounds");

    const computerOptions = {
        1: "snake",
        2: "water",
        3: "gun"
    };

    let computerPoints = 0;
    let userPoints = 0;
    let drawPoints = 0;
    let roundCount = 0;
    const maxRoundCount = 10;

    while (roundCount < maxRoundCount) {
        let computerChoice =
            computerOptions[Math.floor(Math.random() * 3) + 1];

        let userChoice = prompt(
            "Choose between Snake, Water and Gun:"
        );

        if (userChoice === null) {
            alert("Game cancelled!");
            return;
        }

        userChoice = userChoice.toLowerCase().trim();

        if (!["snake", "water", "gun"].includes(userChoice)) {
            alert("Invalid choice! Please enter snake, water or gun.");
            continue;
        }

        roundCount++;

        if (userChoice === computerChoice) {
            drawPoints++;
        }
        else if (
            (userChoice === "snake" && computerChoice === "water") ||
            (userChoice === "water" && computerChoice === "gun") ||
            (userChoice === "gun" && computerChoice === "snake")
        ) {
            userPoints++;
        }
        
        else {
            computerPoints++;
        }

        alert(
            `Round ${roundCount}\n` +
            `Your choice: ${userChoice}\n` +
            `Computer choice: ${computerChoice}\n` +
            `Your score: ${userPoints}\n` +
            `Computer score: ${computerPoints}\n` +
            `Draws: ${drawPoints}`
        );
    }

    alert(
        `Final Results:\n` +
        `Computer's Score: ${computerPoints}\n` +
        `Your Score: ${userPoints}\n` +
        `Number of Draws: ${drawPoints}\n\n` +
        (userPoints > computerPoints
            ? "Congratulations! You won!"
            : userPoints < computerPoints
                ? "Computer won! Better luck next time!"
                : "The game is a draw!")
    );
}

let confirmation = confirm("Ready to play the game?");

while (confirmation) {
    snakeWaterGunGame();

    confirmation = confirm("Do you want to play again?");
}
