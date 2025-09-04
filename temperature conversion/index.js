const textbox=document.getElementById("textBox");
const tofahrein=document.getElementById("tofahrein");
const tocel=document.getElementById("tocelcius");
const result=document.getElementById("res");


let temp;

function convert(){

    temp=Number(textbox.value);

    if(tofahrein.checked){
        temp=temp*(9/5)+32;
        result.textContent=`In fahreinheit it's ${temp}\u00B0F`;
    }else if(tocel.checked){
       temp=(5/9)*(temp-32);
       result.textContent=`In Celcius it's ${temp.toFixed(3)}\u00B0C`;//3 decimals after point
    }else{
        result.textContent="select a unit";
    }
}
