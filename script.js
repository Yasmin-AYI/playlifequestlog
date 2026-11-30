const scenes = [ "CASE 01: THE FAKE CEO. New case, detective.",
"Friday, 4:52 PM. Sunny is about to go home. Then this arrives.",
"An email from the CEO himself. From: Benny Bear, CEO.", "Sunny, I need you to pay this invoice to a new supplier within the hour. I'm in a meeting, so don't call. Keep this between us. - Benny",
"What should Sunny do?"
];
const lesson = [
    `1. Hurry: "within the hour".`,
    `2. Secret: "keep this between us".`,
    `3. No checking: "don't call".`,
    `Always call back on a number you already have. Stay sharp, detective.`

];

let current = 0;
let score = 100;
let step = 0;

const text = document.getElementById("text");
const next= document.getElementById("next");
const choiceA = document.getElementById("choiceA");
const choiceB = document.getElementById("choiceB");
const scoreBoard = document.getElementById("score");
const speaker = document.getElementById ("speaker");
const moreCases = document.getElementById ("moreCases");
const playAgain = document.getElementById ("playAgain");

function show (){
text.textContent= scenes [current];

if (current === scenes.length - 1){
next.hidden = true;
choiceA.hidden = false;
choiceB.hidden = false;
}
}
function showLesson(){
    speaker.hidden =false;
    text.textContent = lesson [step];
    step = step +1;
    if (step === lesson.length) {
        next.hidden = true;
        moreCases.hidden = false;
        playAgain.hidden = false;

    }
    
}

next.addEventListener ("click", function()
{
    if (current <scenes.length -1){
        current = current +1;
        show();
        } else {
            showLesson();
        }
});
show();

choiceA.addEventListener ("click", function (){
    score =score - 40;
    scoreBoard.textContent = "SCORE " + score;
    text.textContent = "GAME OVER. Ka-ching... for the scammer. The money is gone, and it's not coming back. -40 points.";
    choiceA.hidden = true;
    choiceB.hidden = true;
    next.hidden = false;

});
choiceB.addEventListener("click",function(){
    text.textContent = "CASE SOLVED. B was right. Benny Bear never sent that email. Great detective work!" ;
    choiceA.hidden = true;
    choiceB.hidden = true;
    next.hidden = false;
});
playAgain.addEventListener ("click", function(){
    current = 0;
    score = 100;
    step = 0;
    scoreBoard.textContent = "SCORE" + score;
    speaker.hidden = true;
    moreCases.hidden = true;
    playAgain.hidden = true;
    next.hidden = false;
    show();
})