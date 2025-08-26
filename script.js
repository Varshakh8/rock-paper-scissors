let userscr=0;
let compscr=0;
let u=0;
let c=0;
const choices=document.querySelectorAll(".choice");
const msg =document.querySelector("#msg");
const usersc=document.querySelector("#user-sc");
const compsc=document.querySelector("#comp-sc");

const genecomp=()=>{
    const options=["rock","paper","scissors"]
    const randidx=Math.floor(Math.random()*3);
    return options[randidx];
}
const draw=()=>{
    console.log("Game was draw");
    msg.innerText="Game was draw. Play again";
    msg.style.backgroundColor="#081b31";
}

const restartBtn = document.querySelector("#restart");

const endGame = (winner) => {
    if (winner === "user") {
        msg.innerText = "Game Over! You Won 🎉";
        msg.style.backgroundColor = "green";
    } else {
        msg.innerText = "Game Over! Computer Won 🤖";
        msg.style.backgroundColor = "red";
    }

    // Disable further clicks
    choices.forEach(choice => {
        choice.style.pointerEvents = "none";
    });

    // Show restart button
    restartBtn.style.display = "inline-block";
};

restartBtn.addEventListener("click", () => {
    location.reload(); // This will reload the page and reset everything
});

const showWinner=(userwin,uschId,compch)=>{
    if(userwin){
        u++;
        usersc.innerText=u;
        console.log("You Won!");
        msg.innerText = `You Win! Your ${uschId} beats ${compch}`; 
        msg.style.backgroundColor="green";
    }
    else{
        c++;
        compsc.innerText=c;
        console.log("You Lost");
        msg.innerText = `You Lost :( ${compch} beats your ${uschId}`;
        msg.style.backgroundColor="red";
    }
    if (u === 10 || c === 10) {
        endGame(u === 10 ? "user" : "comp");
    }
}

const playGame=(uschId)=>{
    console.log("User Choice: ", uschId);
    const compch=genecomp();
    console.log("Comp choice: ",compch);
    if(uschId===compch){
        draw();
    }
    else{
        let userwin=true;
        if(uschId==="rock"){
            userwin=compch==="paper"?false:true;
        }
        else if(uschId==="paper"){
            userwin=compch === "scissors" ? false : true;
        }
        else{
            userwin=compch==="rock"?false:true;
        }
        showWinner(userwin,uschId,compch);
    }
}
choices.forEach((choice)=>{
    choice.addEventListener("click",()=>{
        const uschId=choice.getAttribute("id")
        console.log("choice was cicked",uschId);
        playGame(uschId);
    })
})