const yesBtn = document.getElementById("yesBtn");
const noBtn = document.getElementById("noBtn");

const question = document.getElementById("question");
const details = document.getElementById("details");

let yesSize = 1;

const messageText =
"You are someone very special to me, and I don't want to lose you because of my stupdity. From now, I will constantly make an effort to make you feel safe, secure and comfortable with me and try to be the best partner for you. Someone who you actually deserve.";


// YES BUTTON CLICK

yesBtn.addEventListener("click", () => {

question.style.display = "none";
details.classList.remove("hidden");

document.body.style.background =
"linear-gradient(#ff9966,#ff5e62,#ffd89b)";

typeMessage(messageText,"typedMessage");

startConfetti();

});



// NO BUTTON JUMP FUNCTION

function jumpNoButton(){

const screenWidth = window.innerWidth;
const screenHeight = window.innerHeight;

const randomX = Math.random() * (screenWidth - 120);
const randomY = Math.random() * (screenHeight - 60);

noBtn.style.position = "absolute";
noBtn.style.left = randomX + "px";
noBtn.style.top = randomY + "px";

yesSize += 0.25;
yesBtn.style.transform = `scale(${yesSize})`;

}


// DESKTOP
noBtn.addEventListener("mouseover", jumpNoButton);

// MOBILE
noBtn.addEventListener("touchstart", (e) => {
e.preventDefault();
jumpNoButton();
});



// TYPEWRITER EFFECT

function typeMessage(text,id,speed=40){

let i=0;

const element=document.getElementById(id);

function typing(){

if(i<text.length){

element.innerHTML += text.charAt(i);
i++;

setTimeout(typing,speed);

}

}

typing();

}



// CONFETTI

function startConfetti(){

const canvas=document.getElementById("confetti");
const ctx=canvas.getContext("2d");

canvas.width=window.innerWidth;
canvas.height=window.innerHeight;

let confetti=[];

for(let i=0;i<150;i++){

confetti.push({

x:Math.random()*canvas.width,
y:Math.random()*canvas.height,
r:Math.random()*6+2,
d:Math.random()*150

});

}

function draw(){

ctx.clearRect(0,0,canvas.width,canvas.height);

ctx.fillStyle="white";

ctx.beginPath();

for(let i=0;i<confetti.length;i++){

let c=confetti[i];

ctx.moveTo(c.x,c.y);
ctx.arc(c.x,c.y,c.r,0,Math.PI*2,true);

}

ctx.fill();

update();

}

let angle=0;

function update(){

angle+=0.01;

for(let i=0;i<confetti.length;i++){

let c=confetti[i];

c.y+=Math.cos(angle+c.d)+1;
c.x+=Math.sin(angle)*2;

if(c.y>canvas.height){

confetti[i]={

x:Math.random()*canvas.width,
y:0,
r:c.r,
d:c.d

};

}

}

}

setInterval(draw,20);

}