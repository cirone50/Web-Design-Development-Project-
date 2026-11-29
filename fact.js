const facts = [
	"Around one third of all food made in the world gets wasted every year!",
	"It takes 2,700 liters of water to make just one cotton t-shirt.",
	"Recycling one aluminum can saves enough energy to run a TV for 3 hours."
];
let index = 0;

function changeFact() {
	index = (index + 1) % facts.length;
						document.getElementById("fact").innerText = facts[index];
}