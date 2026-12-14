// Select by class
const firstCard = document.querySelector('.speaker-card');

// Select all items matching a class
const allCards = document.querySelectorAll('.speaker-card');

// Select by element type
const firstParagraph = document.querySelector('p');

// Complex CSS selectors
const emailInput = document.querySelector('input[type="email"]');
const navLinks = document.querySelectorAll('nav a');

// Loop through a NodeList
allCards.forEach(function(card) {
    console.log(card);
});

console.log(firstCard);
console.log(allCards);
console.log(firstParagraph);
console.log(emailInput);
console.log(navLinks);