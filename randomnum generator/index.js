const btn=document.getElementById("mybtn");
const lab=document.getElementById("ourlab");


// btn.onclick=function(){
//    let x=Math.floor(Math.random()*50+100);
//    //lab.textContent+= `,${x}`;//134,13,45,
//    lab.textContent= `Generated val is ${x}`;
// }

btn.onclick = function () {
    const min = Number(document.getElementById("minval").value);
    const max = Number(document.getElementById("maxval").value);

    if (isNaN(min) || isNaN(max) || min > max) {
        lab.textContent = "Please enter valid min and max values.";
        return;
    }

    const x = Math.floor(Math.random() * (max - min + 1)) + min;
    lab.textContent = `Generated val is: ${x}`;
}




const btn1=document.getElementById("sub");
const btn2=document.getElementById("myage");

btn1.onclick=function(){
    let age=Number(btn2.value);
    if(age>=18 && age<30){
        document.getElementById("print").textContent=`You are young,eligible`;
    }
    else if(age >=30 && age<=50){
        document.getElementById("print").textContent=`You are old `;
    }else if(age==0){
        document.getElementById("print").textContent=`Invalid`;
    }else if(age>=100){
        document.getElementById("print").textContent=`You are too old`;
    }

}