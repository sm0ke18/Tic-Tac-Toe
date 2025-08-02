const boxes=document.querySelectorAll(".box");
const gameInfo=document.querySelector(".game-info");
const newGameBtn=document.querySelector(".btn");

let currentPlayer;
let gameGrid;

//012 345 678  0136 147 258 048 246 
const winningPositions=[
    [0,1,2],
    [3,4,5],
    [6,7,8],
    [0,3,6],
    [1,4,7],
    [2,5,8],
    [0,4,8],
    [2,4,6]
];

//lets create a function to iniitialise a game
function initGame(){
    currentPlayer="X";
    gameGrid=["","","","","","","","",""];
    //UI PE EMPTY BHI KARNA PADEGA
    boxes.forEach((box,index)=>{
        box.innerText="";
        boxes[index].style.pointerEvents="all";
        //remove green color too
        box.classList=`box box${index+1}`;
    });
    newGameBtn.classList.remove("active");
    gameInfo.innerText-`Current Player-${currentPlayer}`;

}
initGame();

function swapTurn(){
    if(currentPlayer==="X"){
        currentPlayer="O";
    }
    else{
        currentPlayer="X";
    }
    gameInfo.innerText=`Current Player-${currentPlayer}`;
}

function checkGameover(){
    //
    let answer="";
    winningPositions.forEach((position)=>{
        if((gameGrid[position[0]]!=="" || gameGrid[position[1]]!=="" || gameGrid[position[2]]!=="") && (gameGrid[position[0]]===gameGrid[position[1]]) && (gameGrid[position[1]]===gameGrid[position[2]])){
            //check if winner is X
            if(gameGrid[position[0]]==='X')
                answer="X";
            else
                answer="0";
            //disale pointer
            boxes.forEach((box) => {
                box.style.pointerEvents="none";
            })
            //now we know X/0 is a winner
            boxes[position[0]].classList.add("win");
            boxes[position[1]].classList.add("win");
            boxes[position[2]].classList.add("win");

        }
    });
    if(answer!==""){
        gameInfo.innerText=`Winner player-${answer}`;
        newGameBtn.classList.add("active");
        return;
    }
    //when there is no winner
    let fillcount=0;
    gameGrid.forEach((box)=>{
        if(box!=="")
            fillCount++;
    });
    //boardis filled game is TIE
    if(fillcount===9){
        gameInfo.innerText="Game tied!"
        newGameBtn.classList.add("active");
    }
}

function handleClick(index){
    if(gameGrid[index]===""){
        boxes[index].innerHTML=currentPlayer;
        gameGrid[index]=currentPlayer;
        swapTurn();
        //check if anyone has won or not
        checkGameover();
    }
}
//lets create a function to handle box click
boxes.forEach((box,index)=>{
    box.addEventListener("click",()=>{
        handleClick(index);
    })
});

newGameBtn.addEventListener("click",initGame);