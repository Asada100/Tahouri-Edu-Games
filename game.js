// =====================================
// Tahouri Edu Games
// Version 1.0
// Game Engine
// =====================================

//=========================
// عناصر صفحه
//=========================

const startScreen=document.getElementById("startScreen");
const gameScreen=document.getElementById("gameScreen");
const endScreen=document.getElementById("endScreen");

const startBtn=document.getElementById("startBtn");
const restartBtn=document.getElementById("restartBtn");

const playerNameInput=document.getElementById("playerName");

const showName=document.getElementById("showName");
const finalName=document.getElementById("finalName");

const number=document.getElementById("number");

const evenBtn=document.getElementById("evenBtn");
const oddBtn=document.getElementById("oddBtn");

const message=document.getElementById("message");

const scoreText=document.getElementById("score");

const finalScore=document.getElementById("finalScore");

const questionNumber=document.getElementById("questionNumber");

const totalQuestions=document.getElementById("totalQuestions");

const progressBar=document.getElementById("progressBar");

const correctCount=document.getElementById("correctCount");

const percentResult=document.getElementById("percentResult");

const stars=document.getElementById("stars");

//=========================
// صداها
//=========================

const correctSound=document.getElementById("correctSound");

const wrongSound=document.getElementById("wrongSound");

const winSound=document.getElementById("winSound");

//=========================
// متغیرهای بازی
//=========================

let currentQuestion=0;

let score=0;

let correctAnswers=0;

let playerName="";

//=========================
// شروع بازی
//=========================

startBtn.addEventListener("click",startGame);

function startGame(){

playerName=playerNameInput.value.trim();

if(playerName===""){

alert("😊 لطفاً نام خود را وارد کنید.");

return;

}

createQuestions();

currentQuestion=0;

score=0;

correctAnswers=0;

showName.innerText=playerName;

scoreText.innerText=0;

questionNumber.innerText=1;

totalQuestions.innerText=questions.length;

progressBar.style.width="0%";

message.innerHTML="";

number.innerText=questions[0].number;

startScreen.classList.add("hidden");

endScreen.classList.add("hidden");

gameScreen.classList.remove("hidden");

}

//=========================
// دکمه ها
//=========================

evenBtn.addEventListener("click",function(){

checkAnswer("زوج");

});

oddBtn.addEventListener("click",function(){

checkAnswer("فرد");

});

//=========================
// بررسی پاسخ
//=========================

function checkAnswer(userAnswer){

let correctAnswer=questions[currentQuestion].answer;

evenBtn.disabled=true;

oddBtn.disabled=true;

if(userAnswer===correctAnswer){

score+=10;

correctAnswers++;

scoreText.innerText=score;

message.innerHTML="🎉 آفرین، پاسخ درست بود.";

message.style.color="#00E676";

if(correctSound){

correctSound.currentTime=0;

correctSound.play().catch(()=>{});

}

gameScreen.classList.add("correctEffect");

}

else{

message.innerHTML="😊 دقت کن، پاسخ درست نبود.";

message.style.color="#FF5252";

if(wrongSound){

wrongSound.currentTime=0;

wrongSound.play().catch(()=>{});

}

gameScreen.classList.add("wrongEffect");

}

setTimeout(nextQuestion,1200);

}//=========================
// سوال بعدی
//=========================

function nextQuestion(){

gameScreen.classList.remove("correctEffect");

gameScreen.classList.remove("wrongEffect");

currentQuestion++;

if(currentQuestion>=questions.length){

showResult();

return;

}

number.innerText=questions[currentQuestion].number;

questionNumber.innerText=currentQuestion+1;

let percent=(currentQuestion/questions.length)*100;

progressBar.style.width=percent+"%";

message.innerHTML="";

evenBtn.disabled=false;

oddBtn.disabled=false;

}

//=========================
// پایان بازی
//=========================

function showResult(){

gameScreen.classList.add("hidden");

endScreen.classList.remove("hidden");

finalName.innerText=playerName;

correctCount.innerText=correctAnswers+" از "+questions.length;

finalScore.innerText=score;

let percent=Math.round(

(correctAnswers/questions.length)*100

);

percentResult.innerText=percent;

//=========================
// ستاره ها
//=========================

let starCount=0;

if(percent>=90){

starCount=5;

}

else if(percent>=75){

starCount=4;

}

else if(percent>=60){

starCount=3;

}

else if(percent>=40){

starCount=2;

}

else if(percent>=20){

starCount=1;

}

else{

starCount=0;

}

let resultStars="";

for(let i=0;i<5;i++){

if(i<starCount){

resultStars+="⭐";

}

else{

resultStars+="☆";

}

}

stars.innerHTML=resultStars;

//=========================
// پیام تشویقی
//=========================

let resultMessage="";

if(percent==100){

resultMessage="🏆 عالی بود! بی‌نقص جواب دادی.";

}

else if(percent>=80){

resultMessage="🌟 خیلی خوب بود.";

}

else if(percent>=60){

resultMessage="👏 خوب بود، فقط کمی بیشتر تمرین کن.";

}

else{

resultMessage="💪 با تمرین بیشتر حتماً موفق می‌شوی.";

}

message.innerHTML=resultMessage;

//=========================
// صدای پایان
//=========================

if(winSound){

winSound.currentTime=0;

winSound.play().catch(()=>{});

}

}

//=========================
// بازی دوباره
//=========================

restartBtn.addEventListener("click",restartGame);

function restartGame(){

endScreen.classList.add("hidden");

startScreen.classList.remove("hidden");

playerNameInput.value="";

playerNameInput.focus();

}

//=========================
// جلوگیری از انتخاب سریع
//=========================

document.addEventListener("keydown",function(e){

if(gameScreen.classList.contains("hidden")){

return;

}

if(e.key==="ArrowLeft"){

evenBtn.click();

}

if(e.key==="ArrowRight"){

oddBtn.click();

}

});