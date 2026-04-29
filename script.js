const levels = [
{
mainImage:"https://i.postimg.cc/SNcYZkK0/Water_bottle.jpg",
triviaImage:"https://i.postimg.cc/gk3LMm0m/Water_bottle_drinking.jpg",
sentence:"这是我的水瓶。",
chars:["这","是","我","的","水","瓶","。"],
trivia:[
"所有的生物都需要喝水。",
"人如果一天不喝水，会觉得很累。"
]
},
{
mainImage:"https://i.postimg.cc/tRkgSk0v/School_bag.jpg",
triviaImage:"https://i.postimg.cc/J7xh6xwT/School_bag_school.jpg",
sentence:"这是我的书包。",
chars:["这","是","我","的","书","包","。"],
trivia:[
"书包帮助我们把书本带去学校。",
"太重的书包会让肩膀酸痛。"
]
},
{
mainImage:"https://i.postimg.cc/CLZzR8tm/Shoes.jpg",
triviaImage:"https://i.postimg.cc/ncsCXm53/Shoes_run.jpg",
sentence:"这是我的鞋子。",
chars:["这","是","我","的","鞋","子","。"],
trivia:[
"鞋子可以保护我们的脚不受伤。",
"跑步时穿鞋子会更安全。"
]
},
{
mainImage:"https://i.postimg.cc/pX9pmj7G/Cap.jpg",
triviaImage:"https://i.postimg.cc/ncsCXm5d/Cap_sun_.jpg",
sentence:"这是我的帽子。",
chars:["这","是","我","的","帽","子","。"],
trivia:[
"戴帽子可以遮太阳。",
"有些帽子可以让头保持温暖。"
]
},
{
mainImage:"https://i.postimg.cc/fT6kmLn7/Umbrella.jpg",
triviaImage:"https://i.postimg.cc/15L4wthc/Umbrella_cloud.jpg",
sentence:"这是我的雨伞。",
chars:["这","是","我","的","雨","伞","。"],
trivia:[
"下雨时雨伞可以让我们不被淋湿。",
"雨水来自天空的云。"
]
}
];

let currentLevel=0;
let filled=[];
let isLocked=false;
let waitingWrongTap=false;

function shuffle(array){
return array.sort(()=>Math.random()-0.5);
}

function setMainImage(url){
const el=document.getElementById("mainImage");

if(url && String(url).trim()!==""){
el.innerHTML=`<img class="level-img" src="${url}" alt="level image">`;
}else{
el.innerHTML="Image Placeholder";
}
}

function setTriviaImage(url){
const el=document.getElementById("triviaImage");

if(url && String(url).trim()!==""){
el.innerHTML=`<img class="trivia-img" src="${url}" alt="trivia image">`;
}else{
el.innerHTML="Trivia Image Placeholder";
}
}

function loadLevel(){

const level=levels[currentLevel];

filled=[];
isLocked=false;
waitingWrongTap=false;

document.getElementById("correctContinueBtn").style.display="none";

document.getElementById("boxes").classList.remove("success","wrong");

const mainImage=document.getElementById("mainImage");
mainImage.classList.remove("success");
mainImage.onclick=null;
mainImage.style.cursor="default";

setMainImage(level.mainImage);
setTriviaImage("");

const boxContainer=document.getElementById("boxes");
boxContainer.innerHTML="";

level.chars.forEach(()=>{
const div=document.createElement("div");
div.className="box";
boxContainer.appendChild(div);
});

const tileContainer=document.getElementById("tiles");
tileContainer.innerHTML="";

shuffle([...level.chars]).forEach(char=>{
const div=document.createElement("div");
div.className="tile";
div.innerText=char;
div.onclick=()=>selectChar(div,char);
tileContainer.appendChild(div);
});

}

function selectChar(tile,char){

if(isLocked) return;
if(filled.length>=levels[currentLevel].chars.length) return;

filled.push({char,tile});

tile.classList.add("disabled");

document.getElementsByClassName("box")[filled.length-1].innerText=char;

if(filled.length===levels[currentLevel].chars.length){
checkAnswer();
}

}

function undo(){

if(waitingWrongTap){
exitWrongStateOnly();
}

if(isLocked) return;
if(filled.length===0) return;

const last=filled.pop();

last.tile.classList.remove("disabled");

document.getElementsByClassName("box")[filled.length].innerText="";

}

function checkAnswer(){

const attempt=filled.map(x=>x.char).join("");

if(attempt===levels[currentLevel].sentence){
celebrateCorrect();
}else{
handleWrong();
}

}

function handleWrong(){

isLocked=true;
waitingWrongTap=true;

const boxesRow=document.getElementById("boxes");

boxesRow.classList.add("wrong");

const boxes=document.getElementsByClassName("box");

Array.from(boxes).forEach(b=>{
b.classList.add("wrong");
b.onclick=clearAfterWrongTap;
});

boxesRow.onclick=clearAfterWrongTap;

}

function exitWrongStateOnly(){

if(!waitingWrongTap) return;

waitingWrongTap=false;

document.getElementById("boxes").classList.remove("wrong");

const boxes=document.getElementsByClassName("box");

Array.from(boxes).forEach(b=>{
b.classList.remove("wrong");
b.onclick=null;
});

document.getElementById("boxes").onclick=null;

isLocked=false;

}

function clearAfterWrongTap(){

if(!waitingWrongTap) return;

exitWrongStateOnly();

filled.forEach(x=>x.tile.classList.remove("disabled"));

filled=[];

Array.from(
document.getElementsByClassName("box")
).forEach(b=>{
b.innerText="";
});

}

function celebrateCorrect(){

isLocked=true;

const boxesRow=document.getElementById("boxes");
const mainImage=document.getElementById("mainImage");

boxesRow.classList.add("success");
mainImage.classList.add("success");

mainImage.onclick=showOverlay;
mainImage.style.cursor="pointer";

const boxes=document.getElementsByClassName("box");

Array.from(boxes).forEach(b=>{
b.classList.add("glow");
b.onclick=showOverlay;
});

document.getElementById(
"correctContinueBtn"
).style.display="inline-block";

}

function showOverlay(){

const level=levels[currentLevel];

document.getElementById(
"trivia1"
).innerText=level.trivia[0];

document.getElementById(
"trivia2"
).innerText=level.trivia[1];

setTriviaImage(level.triviaImage);

document.getElementById(
"overlay"
).style.display="flex";

}

function nextLevel(){

document.getElementById(
"overlay"
).style.display="none";

currentLevel=(currentLevel+1)%levels.length;

loadLevel();

}

window.undo=undo;
window.nextLevel=nextLevel;
window.showOverlay=showOverlay;

loadLevel();