
// Get HTML elements
const giftButton = document.getElementById("giftButton");
const giftBag = document.getElementById("giftBag");
const flyingGift = document.getElementById("flyingGift");
const landedGift = document.getElementById("landedGift");

const giftPopup = document.getElementById("giftPopup");
const giftMessage = document.getElementById("giftMessage");

const closeButton = document.getElementById("closeButton");
const againButton = document.getElementById("againButton");

const snowContainer = document.getElementById("snowContainer");


// Christmas gift messages
const messages = [
    "May your Christmas be filled with love, laughter and happiness! ❤️",

    "Wishing you a magical Christmas and a wonderful New Year! 🎄",

    "May all your dreams come true this Christmas! ✨",

    "Sending you warm hugs, endless smiles and Christmas blessings! 🎅",

    "May your heart be filled with peace, joy and beautiful memories! ❤️",

    "Your special gift is a reminder that you are amazing! 🎁",

    "May this Christmas bring new hopes and beautiful beginnings!"
];


// Function to create snowflakes
function createSnowflakes() {

    for (let i = 0; i < 60; i++) {

        const snowflake = document.createElement("span");

        snowflake.classList.add("snowflake");

        snowflake.innerHTML = "❄";

        // Random horizontal position
        snowflake.style.left = Math.random() * 100 + "%";

        // Random animation duration
        snowflake.style.animationDuration =
            (Math.random() * 5 + 5) + "s";

        // Random animation delay
        snowflake.style.animationDelay =
            Math.random() * 5 + "s";

        // Random snowflake size
        snowflake.style.fontSize =
            (Math.random() * 12 + 8) + "px";

        snowContainer.appendChild(snowflake);
    }
}


// Create snowfall when page loads
createSnowflakes();


// Function to give a gift
function getGift() {

    // Prevent multiple clicks during animation
    giftButton.disabled = true;

    // Reset previous animation
    flyingGift.classList.remove("throw");
    landedGift.classList.remove("show");

    // Santa starts throwing the gift
    giftBag.classList.add("throwing");

    // Gift starts flying after a short delay
    setTimeout(() => {

        flyingGift.classList.add("throw");

    }, 300);


    // Gift reaches the user
    setTimeout(() => {

        // Hide flying gift
        flyingGift.classList.remove("throw");

        // Show landed gift
        landedGift.classList.add("show");

        // Select a random message
        const randomIndex = Math.floor(
            Math.random() * messages.length
        );

        // Display the selected message
        giftMessage.textContent = messages[randomIndex];

        // Show the popup
        giftPopup.classList.add("active");

        // Enable the button again
        giftButton.disabled = false;

        // Reset Santa's bag animation
        giftBag.classList.remove("throwing");

    }, 1500);

}


// Get a gift button click event
giftButton.addEventListener("click", getGift);


// Close popup function
function closePopup() {

    giftPopup.classList.remove("active");

    landedGift.classList.remove("show");
}


// Close button event
closeButton.addEventListener("click", closePopup);


// Get another gift button event
againButton.addEventListener("click", () => {

    closePopup();

    setTimeout(() => {

        getGift();

    }, 400);

});


// Close popup when clicking outside the content
giftPopup.addEventListener("click", (event) => {

    if (event.target === giftPopup) {

        closePopup();

    }

});
