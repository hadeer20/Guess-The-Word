// setting game name
let gamename="Guess The Word";
document.title=gamename;
document.querySelector("h1").innerHTML=gamename;
document.querySelector("footer").innerHTML=`${gamename} Game Created By Hadeer`

// setting game options
let numberoftries=6;
let numberofletters=6;
let currenttry=1;
let numberofhints=2;

// manage words
let wordToGuess="";
const words=["Create", "Update", "Delete", "Master", "Branch", "Mainly", "School"];
wordToGuess=words[Math.floor(Math.random()*words.length)].toLowerCase();
console.log(wordToGuess);
let massegearea=document.querySelector(".message");

// manage hints
document.querySelector(".hint span").innerHTML=numberofhints;
const hintbtn=document.querySelector(".hint");
hintbtn.addEventListener("click",gethint);


function generateinput(){
    // create main try div
    const inputcontainer=document.querySelector(".inputs")
    for(let i=1 ; i<=numberoftries ; i++){
    const trydiv=document.createElement("div");
    trydiv.classList.add(`try-${i}`);
    trydiv.innerHTML = `<span>Try ${i}</span>`;
    if(i!==1) trydiv.classList.add("disabled-inputs")
    inputcontainer.appendChild(trydiv);
    
    // craet inputs
    for(let j=1 ; j<=numberofletters; j++)
    {
        const input=document.createElement("input");
        input.type="text";
        input.id=`guess${i}-letter${j}`;
        input.setAttribute("maxlength","1")
        trydiv.appendChild(input)
    }
}
inputcontainer.children[0].children[1].focus();
// disable all inputs except first one
const InputsDisabledDiv=document.querySelectorAll(".disabled-inputs input");
InputsDisabledDiv.forEach((input)=>(input.disabled=true));

const inputs=document.querySelectorAll("input");
inputs.forEach((input,index)=>{
    input.addEventListener("input",function(){
    // convert to uppercase
    this.value=this.value.toUpperCase()
    // move to the next space
    const nextinput=inputs[index+1];
    if(nextinput)nextinput.focus();
})
})
}

// check button
const checkbtn=document.querySelector(".check");
checkbtn.addEventListener("click",handlecheckbtn);

function handlecheckbtn(){
    let successword=true;
    for(let i=1 ; i<=numberofletters ; i++){
        const inputfield=document.querySelector(`#guess${currenttry}-letter${i}`);
        const letter=inputfield.value.toLowerCase(); 
        const actualletter=wordToGuess[i-1];

        // game logic
        if(letter===actualletter){
            // letter is correct and in place
            inputfield.classList.add("yes-in-place")
        }
        // letter is correct but not in place
        else if(wordToGuess.includes(letter) && letter!=="")
        {
            inputfield.classList.add("not-in-place");
            successword=false;
        }
        // letter is not correct
        else{
            inputfield.classList.add("wrong");
            successword=false;
        }   
    }

    // check the user win or lose
    if(successword){
massegearea.innerHTML=`<p>
Congratulations You Win
<br>
The word is <span>${wordToGuess}</span>
</p>`;


// add disabled to all try divs
let alltrydivs=document.querySelectorAll(".inputs > div");
alltrydivs.forEach((trydiv)=>trydiv.classList.add("disabled-inputs"));

// disable check button
checkbtn.disabled=true;
hintbtn.disabled=true;
    }

    // if user lose
else{
document.querySelector(`.try-${currenttry}`).classList.add("disabled-inputs");
const currenttryinputs=document.querySelectorAll(`.try-${currenttry} input`);
currenttryinputs.forEach((input)=>input.disabled=true);
currenttry++;
const nexttryinputs=document.querySelectorAll(`.try-${currenttry} input`);
nexttryinputs.forEach((input)=>input.disabled=false);

let el=document.querySelector(`.try-${currenttry}`);
if(el){
document.querySelector(`.try-${currenttry}`).classList.remove("disabled-inputs");
el.children[1].focus();
}
else{
massegearea.innerHTML=`<p>
Sorry You Lose
<br>
The word is <span>${wordToGuess}</span>
</p>`;
checkbtn.disabled=true;
hintbtn.disabled=true;
}
}
}

// get hint function
function gethint(){
if(numberofhints>0){
numberofhints--;
document.querySelector(".hint span").innerHTML=numberofhints;
}
if(numberofhints===0){
    hintbtn.disabled=true;
}
const enabledinputs=document.querySelectorAll("input:not([disabled])");
const emptyenabledinputs=Array.from(enabledinputs).filter((input)=>input.value==="");
if(emptyenabledinputs.length>0){
    const randomindex=Math.floor(Math.random()*emptyenabledinputs.length);
    const randominput=emptyenabledinputs[randomindex];
    const indextofill=Array.from(enabledinputs).indexOf(randominput);
    if(indextofill!== -1){
        randominput.value=wordToGuess[indextofill].toUpperCase();
}
}
}

// handle backspace key
function handlebackspace(event){
    if(event.key==="Backspace"){
        const inputs=document.querySelectorAll("input:not([disabled])");
        const currentindex=Array.from(inputs).indexOf(document.activeElement);
        if(currentindex>0){
            const currentinput=inputs[currentindex];
            const previousinput=inputs[currentindex-1];
            currentinput.value="";
            previousinput.value="";
            previousinput.focus();
        }
    }
}

document.addEventListener("keydown",handlebackspace);
window.onload=function(){
    generateinput();
}
