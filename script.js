function getComputerChoice() {
    let randomNumber = Math.floor(Math.random() * 3);

if (randomNumber === 0) {
    return "rock";
}

else if (randomNumber === 1) {
    return "paper";
}

else {
    return "scissors";
}
}



function getHumanChoice() {
let choice = prompt("Please choose your play: ROCK, PAPER, SCISSORS:");
let choiceFormatted = choice.toLowerCase();

    if (choiceFormatted === "rock") {
        return "rock";
    }
    else if (choiceFormatted === "paper" ) {
        return "paper";
    }
    else if (choiceFormatted === "scissors"){
        return "scissors"
    }
}

var humanScore = 0;
var computerScore = 0;

function playRound(humanChoice, computerChoice){


     if (humanChoice === computerChoice){
        return "DRAW";
     }

     else if (humanChoice === "rock" && computerChoice === "scissors"){
        humanScore++;
        return "YOU, WIN";
     }

     else if (humanChoice === "paper" && computerChoice === "rock"){
        humanScore++;
        return "YOU, WIN";
     }
     else if (humanChoice === "scissors" && computerChoice === "paper"){
        humanScore++;
        return "YOU, WIN";
     }
     else {
        computerScore++
        return "YOU, LOST";
     }

}

    const humanChoice = getHumanChoice();
    const computerChoice = getComputerChoice();

    console.log(playRound(humanChoice,computerChoice));
    console.log(computerScore);
    console.log(humanScore);