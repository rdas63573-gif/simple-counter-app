let counter=document.querySelector(".count");
let increasebtn=document.querySelector(".increase");
let decreasebtn=document.querySelector(".decrease");
let reset=document.querySelector("#reset");

let count=0;

//Increase

increasebtn.onclick=()=>{
    count++;
    counter.innerText=count;
}

//Decrease

decreasebtn.onclick=()=>{
    if (count>0){
        count--;
        counter.innerText=count;
    }else{
        alert("Counter cannot go below zero.")
    }
}

//Reset

reset.onclick=()=>{
    count=0;
    counter.innerText=count;
}