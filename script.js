const scenes = [ "CASE 01: THE FAKE CEO. New case, detective.",
"Friday, 4:52 PM. Sunny is about to go home. Then this arrives.",
"An email from the CEO himself. From: Benny Bear, CEO.", "Sunny, I need you to pay this invoice to a new supplier within the hour. I'm in a meeting, so don't call. Keep this between us. - Benny",
"What should Sunny do?"
];

let current = 0;
let score = 100;

const text = document.getElementById("text");
const next= document.getElementById("next");
const choiceA = document.getElementById("choiceA");
const choiceB = document.getElementById("choiceB");
const scoreBoard = document.getElementById("score");

function show (){
text.textContent= scenes [current];

if (current === scenes.length - 1){
next.hidden = true;
choiceA.hidden = false;
choiceB.hidden = false;
}
}

next.addEventListener ("click", function()
{
    if (current <scenes.length -1){
        current = current +1;
        show();
    }
});
show();

choiceA.addEventListener ("click", function (){
    score =score - 40;
    scoreBoard.textContent = "SCORE " + score;
    text.textContent = "GAME OVER. Ka-ching... for the scammer. The money is gone, and it's not coming back. -40 points.";
    choiceA.hidden = true;
    choiceB.hidden = true;

});
choiceB.addEventListener("click",function(){
    text.textContent = "CASE SOLVED. B was right. Benny Bear never sent that email. Great detective work!" ;
    choiceA.hidden = true;
    choiceB.hidden = true;
});