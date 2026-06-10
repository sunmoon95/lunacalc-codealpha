// ================================
// LunaCalc Pro
// ================================

const display = document.getElementById("display");
const historyList = document.getElementById("historyList");
const themeBtn = document.getElementById("themeBtn");
const clock = document.getElementById("clock");

// -------------------------------
// Load History
// -------------------------------

let history = JSON.parse(localStorage.getItem("lunacalcHistory")) || [];

renderHistory();

// -------------------------------
// Calculator Functions
// -------------------------------

function appendValue(value){

    if(display.value==="Error"){

        display.value="";
    }

    display.value+=value;

}

function clearDisplay(){

    display.value="";

}

function deleteLast(){

    display.value=display.value.slice(0,-1);

}

function calculate(){

    try{

        let expression=display.value;

        if(expression==="") return;

        expression=expression
        .replace(/÷/g,"/")
        .replace(/×/g,"*");

        const result=Function('"use strict";return ('+expression+')')();

        history.push(display.value+" = "+result);

        if(history.length>20){

            history.shift();

        }

        localStorage.setItem("lunacalcHistory",JSON.stringify(history));

        renderHistory();

        display.value=result;

    }

    catch{

        display.value="Error";

    }

}

// -------------------------------
// Render History
// -------------------------------

function renderHistory(){

    historyList.innerHTML="";

    [...history].reverse().forEach(item=>{

        const li=document.createElement("li");

        li.textContent=item;

        historyList.appendChild(li);

    });

}

// -------------------------------
// Keyboard Support
// -------------------------------

document.addEventListener("keydown",(e)=>{

    const key=e.key;

    if(!isNaN(key)){

        appendValue(key);

    }

    if(key==="+"||key==="-"||key==="*"||key==="/"||key==="%"){

        appendValue(key);

    }

    if(key==="."){

        appendValue(".");

    }

    if(key==="Backspace"){

        deleteLast();

    }

    if(key==="Escape"){

        clearDisplay();

    }

    if(key==="Enter"){

        e.preventDefault();

        calculate();

    }

});

// -------------------------------
// Live Clock
// -------------------------------

function updateClock(){

    const now=new Date();

    clock.innerHTML=now.toLocaleTimeString([],{

        hour:"2-digit",

        minute:"2-digit"

    });

}

updateClock();

setInterval(updateClock,1000);

// -------------------------------
// Theme Toggle
// -------------------------------

let darkMode=true;

themeBtn.addEventListener("click",()=>{

    if(darkMode){

        document.body.style.background="#eef2ff";

        document.querySelector(".calculator").style.background="rgba(255,255,255,.9)";

        document.querySelectorAll("button").forEach(btn=>{

            btn.style.color="#111";

        });

        display.style.color="#111";

        themeBtn.innerHTML="☀️";

        darkMode=false;

    }

    else{

        location.reload();

    }

});

// -------------------------------
// Button Animation
// -------------------------------

document.querySelectorAll("button").forEach(btn=>{

    btn.addEventListener("click",()=>{

        btn.animate(

            [

                {transform:"scale(1)"},

                {transform:"scale(.92)"},

                {transform:"scale(1)"}

            ],

            {

                duration:150

            }

        );

    });

});

// -------------------------------
// Double Click Display to Copy
// -------------------------------

display.addEventListener("dblclick",()=>{

    navigator.clipboard.writeText(display.value);

    alert("Copied!");

});