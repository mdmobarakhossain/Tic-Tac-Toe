let boxs = document.querySelectorAll(".box");
let resetBtn = document.querySelector("#reset");
let newGameBtn = document.querySelector("#new-btn");
let msgCointener = document.querySelector(".msg-container");
let msg = document.querySelector("#msg")


let turn0 = true;

const winPartterns = [
    [0,1,2],
    [0,3,6],
    [0,4,8],
    [1,4,7],
    [2,5,8],
    [2,4,6],
    [3,4,5],
    [6,7,8]
];

const resetGame = () =>{
        turn0 = true;
        enableBoxes();
        msgCointener.classList.add("hide");
}

boxs.forEach((box) =>{
    box.addEventListener("click", () =>{
        
        box.innerText = "ABCD";

        if(turn0){
            box.innerText = "0";
            turn0 = false;
        }
        else{
            box.innerText = "X"
            turn0 = true; 
        }
        box.disabled = true;

        checkWinner();
        
    });
});

const disableBoxes = () =>{
    for(let box of boxs){
        box.disabled = true;
    }
}

const enableBoxes = () =>{
    for(let box of boxs){
        box.disabled = false;
        box.innerText = "";
    }
}

const showWinner = (Winner) =>{
msg.innerText = `Congratulation, Winner is ${Winner}`;
msgCointener.classList.remove("hide");
disableBoxes();
} 

const checkWinner = () => {
    for(let pattern of winPartterns){
        let posi1Val = boxs[pattern[0]].innerText;
        let posi2Val = boxs[pattern[1]].innerText;
        let posi3Val = boxs[pattern[2]].innerText;

        if(posi1Val != "" && posi2Val != "" && posi3Val != ""){
            if(posi1Val === posi2Val && posi2Val === posi3Val){
            
                showWinner(posi1Val);
                
            }
        }
    }
};

newGameBtn.addEventListener("click",resetGame);
resetBtn.addEventListener("click",resetGame);
