const scenes = [ "CASE 01: THE FAKE CEO. New case, detective.",
"Friday, 4:52 PM. Sunny is about to go home. Then this arrives.",
"An email from the CEO himself. From: Benny Bear, CEO.", "Sunny, I need you to pay this invoice to a new supplier within the hour. I'm in a meeting, so don't call. Keep this between us. - Benny",
"What should Sunny do?"
];

let current = 0;

const text = 
document.getElementById("text");
const next= 
document.getElementById("next");

function show (){
text.textContent= scenes [current];
}

next.addEventListener ("click", function()
{
    if (current <scenes.length -1){
        current = current +1;
        show();
    }
});
show();