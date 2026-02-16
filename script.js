let box = document.querySelectorAll(".box");
let resetbtn = document.querySelector("#Reset");
let msgcontainer = document.querySelector(".msg-container");
let msg = document.querySelector("#msg");
let newgame = document.querySelector("#new")
let x = true;

let winner = [
    [0,1,2],[0,4,8],[0,3,6],[1,4,7],[3,4,5],[2,4,6],[2,5,8],[6,7,8]
];



box.forEach((box)=>{
    box.addEventListener("click",()=>{
    if(x == true){
        box.innerText="x"
        x=false;
    }else if(x == false){
        box.innerText="o"
        x=true;
    }
   box.disabled=true;
      
   checkwinner();
});
});

const disablebtn = () => {
    for(let boxs of box){
        boxs.disabled=true;
    }
}
const enablebtn = () => {
    for(let boxs of box){
        boxs.disabled=false;
        boxs.innerText="";
      
    }
}

const showwinner=(winner)=>{
    msg.innerText = `winner is ${winner}`;
    msgcontainer.classList.remove("hide");
    disablebtn();
}

const checkwinner=()=>{
    for(let pattern of winner){
        // console.log(pattern[0],pattern[1],pattern[2])
        let pattern1 = box [pattern[0]].innerText;
        let pattern2 = box [pattern[1]].innerText;
        let pattern3 = box [pattern[2]].innerText;
       
        if(pattern1 != "" && pattern2 != "" && pattern3 != ""){
            if(pattern1 === pattern2 && pattern2 === pattern3){
                console.log ("winner is",pattern1);
             showwinner(pattern1);
             disablebtn();
          }
        }
    }
}

const resetgame = () => {
    enablebtn();
    msgcontainer.classList.add("hide");
};
resetbtn.addEventListener("click",resetgame);
newgame.addEventListener("click",resetgame)

