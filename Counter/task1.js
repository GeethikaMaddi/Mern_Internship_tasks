const inbtn=document.getElementById("increase");
const decbtn=document.getElementById("decrease");
const resbtn=document.getElementById("reset");
let countlabel=document.getElementById("countlabel")
let count=0;

decbtn.onclick=function(){
    count--;
    countlabel.textContent=count;
};

inbtn.onclick=function(){
    count++;
    countlabel.textContent=count;

};

resbtn.onclick=function(){
    count=0;
     countlabel.textContent=count;

};
