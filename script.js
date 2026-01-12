// Typewriter Effect
const textElement = document.getElementById('typewriter');
const phrases = ['Amazon Selling', 'Faceless Marketing', 'Passive Income'];
let phraseIndex = 0;
let characterIndex = 0;

function type() {
    if (characterIndex < phrases[phraseIndex].length) {
        textElement.textContent += phrases[phraseIndex].charAt(characterIndex);
        characterIndex++;
        setTimeout(type, 100);
    } else {
        setTimeout(erase, 2000);
    }
}

function erase() {
    if (characterIndex > 0) {
        textElement.textContent = phrases[phraseIndex].substring(0, characterIndex - 1);
        characterIndex--;
        setTimeout(erase, 50);
    } else {
        phraseIndex = (phraseIndex + 1) % phrases.length;
        setTimeout(type, 500);
    }
}

// Start the effect on load
document.addEventListener('DOMContentLoaded', type);

// Success check for console
console.log("Oscar's Portfolio Loaded Successfully!");