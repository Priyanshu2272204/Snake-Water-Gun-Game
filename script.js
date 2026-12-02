let conformation = confirm("Ready to play the game??");

if (conformation) {
    alert("This game will be of 10 rounds");
    const computerOptions = {
        1: "snake",
        2: "water",
        3: "gun"
    }

    let computerChoice = computerOptions[Math.floor(Math.random() * 3) + 1];
    let userChoice;
    let comptuerPoints = 0;
    let userPoints = 0;
    let drawPoints = 0;
    let roundCount = 0;
    let maxRoundCount = 10;
    while (roundCount < maxRoundCount) {
        userChoice = prompt("Choose between Snake, Water and Gun: (small letters are recommanded)");
        if (userChoice == "snake" && computerChoice == "water") {
            userPoints++;
        }
        else if (userChoice == "snake" && computerChoice == "gun") {
            computerChoice++;
        }
        else if (userChoice == "water" && computerChoice == "snake") {
            comptuerPoints++;
        }
        else if (userChoice == "water" && computerChoice == "gun") {
            userPoints++;
        }
        else if (userChoice == "gun" && computerChoice == "snake") {
            userPoints++;
        }
        else if (userChoice == "gun" && computerChoice == "water") {
            comptuerPoints++;
        }
        else if (userChoice == computerChoice) {
            drawPoints++;
        }
        else {
            alert("Your entered value is incorrect or you have used any Capital letter.");
        }
        roundCount++;
    }
    alert(`The results are : \n Computer's Score : ${comptuerPoints} \n Your Score : ${userPoints} \n Number of Draw : ${drawPoints}`);
}
