let userScore = 0;
let compScore = 0;

const choices = document.querySelectorAll(".choice");

const msg = document.querySelector("#msg");

const userScorePara = document.querySelector("#user-score");
const compScorePara = document.querySelector("#comp-score");

const userNamePara = document.querySelector("#user-name");
let playerName = prompt("Enter Your Name:");
if (playerName !== null && playerName !== ""){
    userNamePara.innerText = playerName;
} else {
    userNamePara.innerText = "You";
}

const genCompChoice = () => {
    const options = ["stone", "paper", "scissor"];
    const randIdx = Math.floor(Math.random() * 3);
    return options[randIdx];
}

const drawGame = (userChoice) => { // userChoice ko yha pe bhi likhna jaruri hai taaki message me use kar sake
    // console.log("Game Draw!");
    msg.innerText = `Game Draw! You both chose ${userChoice}`;
    msg.style.backgroundColor = "#425265ff";
}

const showWinner = (userWin, userChoice, compChoice) => {
    if (userWin) {
        userScore++;
        userScorePara.innerText = userScore;
        // console.log("You Win.");
        msg.innerText = `You Win. Your ${userChoice} beats Computer's ${compChoice}`;
        msg.style.backgroundColor = "green";
    } else {
        compScore++;
        compScorePara.innerText = compScore;
        // console.log("You Lose!");
        msg.innerText = `You Lose! Computer's ${compChoice} beats Your ${userChoice}`;
        msg.style.backgroundColor = "red";
    }
}

const playGame = (userChoice) => {
    console.log("You Choose =", userChoice);
    // Generate computer choice
    const compChoice = genCompChoice();
    console.log("Computer Choose =", compChoice);

    if (userChoice === compChoice) {           //Draw Game
        drawGame(userChoice);
    } else {
        let userWin = true;
        if (userChoice === "stone") { // to computer k pas paper or scissor h
            userWin = (compChoice === "paper") ? false : true;
        } else if (userChoice === "paper") { // to computer k pas scissors or stone h
            userWin = (compChoice === "scissor") ? false : true; 
        } else if (userChoice === "scissors") {  // to computer k pas stone or paper h
            userWin = (compChoice === "stone") ? false : true;
        }
        showWinner(userWin, userChoice, compChoice);
    }
}

choices.forEach((choice) => {
    // console.log(choice);
    choice.addEventListener("click", () => {
        const userChoice = choice.getAttribute("id");
        playGame(userChoice);
    })
}); 



