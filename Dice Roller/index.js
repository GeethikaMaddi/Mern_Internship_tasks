function display(){
    const numofdice=document.getElementById("num").value;
    const diceres=document.getElementById("diceres");
    const diceimg=document.getElementById("diceimg");
    const values=[];
    const images=[];


    for(let i=0;i<numofdice;i++){
        const val=Math.floor(Math.random()*6)+1;//[1,6]
        values.push(val);
        images.push(`<img src="dice img/${val}.png" alt="Dice ${val}"  >`);

    }
    diceres.textContent=`dice: ${values.join(', ')}`
    diceimg.innerHTML=images.join(' ');
}