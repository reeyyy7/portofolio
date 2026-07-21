const texts=[

"Full Stack Web Developer",

"PHP Developer",

"WordPress Developer",

"SIMRS Developer",

"Backend Developer"

];

let count=0;

let index=0;

let currentText='';

let letter='';

(function type(){

if(count===texts.length){

count=0;

}

currentText=texts[count];

letter=currentText.slice(0,++index);

document.getElementById("typing").textContent=letter;

if(letter.length===currentText.length){

count++;

index=0;

setTimeout(type,1200);

}else{

setTimeout(type,80);

}

})();

const progressBars = document.querySelectorAll(".progress-bar");

let done = false;

window.addEventListener("scroll",()=>{

const section=document.querySelector("#skills");

const pos=section.getBoundingClientRect().top;

if(pos<window.innerHeight-150 && !done){

progressBars.forEach(bar=>{

const value=bar.dataset.width;

bar.style.width=value+"%";

const text=bar.parentElement.previousElementSibling.querySelector(".counter");

let start=0;

const timer=setInterval(()=>{

start++;

text.innerHTML=start+"%";

if(start>=value){

clearInterval(timer);

}

},20);

});

done=true;

}

});

/* ======================
   Mouse Glow
====================== */

const glow = document.querySelector(".mouse-glow");

let mouseX = 0;
let mouseY = 0;

let currentX = 0;
let currentY = 0;

document.addEventListener("mousemove", (e)=>{

    mouseX = e.clientX;
    mouseY = e.clientY;

});

function animateGlow(){

    currentX += (mouseX-currentX)*0.12;
    currentY += (mouseY-currentY)*0.12;

    glow.style.left = currentX+"px";
    glow.style.top = currentY+"px";

    requestAnimationFrame(animateGlow);

}

animateGlow();