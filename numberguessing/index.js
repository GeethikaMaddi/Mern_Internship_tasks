const minnum = 1;
const maxnum = 100;

// CORRECT calculation
const ans = Math.floor(Math.random() * (maxnum - minnum + 1)) + minnum;


console.log(ans);
let attempts=0;
let guess;
let running=true;

while(running){
    guess=window.prompt(`guess a num b/w ${minnum} and ${maxnum}`);
    guess=Number(guess);
//is not a number
    if(isNaN(guess)){
        window.alert("please enter valid number");
    }else if(guess<minnum||guess>maxnum){
        window.alert("please enter valid num");
    }else{
        attempts++;
        if(guess<ans){
            window.alert("too low");
        }else if(guess>ans){
            window.alert("Too high");
        }else{
           window.alert(`correct, it took ${attempts} attempts`);
            running=false;
            
        }
    }
   
}
