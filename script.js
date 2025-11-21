let userScore = 0;
let compScore = 0;

const choices = document.querySelectorAll(".choice");
const winMsg = document.querySelector("#msg");

const playGame = (userChoice) => {
    const computerChoice = getCompChoice();

    if(userChoice === computerChoice){
        drawGame();
    }else{
        winUser = true;
        if(userChoice === "stone") {
            //scissor,paper
            winUser = computerChoice === "paper" ? false : true;
        }else if (userChoice === "paper"){
            //stone,scissor
            winUser = computerChoice === "scissor" ? false : true;
        }else{
            //scissor,stone
            winUser = computerChoice === "stone" ? false : true;
        }
        showWinner(winUser, computerChoice, userChoice);
    }
}



let showWinner = (winUser, computerChoice, userChoice) => {
    if (winUser) {
        userScore++;
        document.getElementById("user-score").textContent = userScore;
        winMsg.innerText = `You Win! Your ${userChoice} beats ${computerChoice}.`
        winMsg.style.backgroundColor = "green";  
    }else{
        compScore++;
        document.getElementById("comp-score").textContent = compScore;
        winMsg.innerText = `You lose! ${computerChoice} beats your ${userChoice}.`
        winMsg.style.backgroundColor = "red";  
    }
}

let drawGame = () => {
    winMsg.textContent = "It's a tie! Play Again...";
    winMsg.style.backgroundColor = "rgb(5, 2, 32)";
}

const getCompChoice = () => {
    const choices = ["stone", "paper", "scissor"];
    const randomChoice = choices[Math.floor(Math.random() * choices.length)];
    return randomChoice;
}

choices.forEach((choice) => {
    choice.addEventListener("click", () => {
        let userChoice = choice.getAttribute("id");
        playGame(userChoice);
    });
});