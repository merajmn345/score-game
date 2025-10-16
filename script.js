const scoreHome = document.getElementById("score-board-home");
const scoreGuest = document.getElementById("score-board-guest");

const homeOne = document.getElementById("home-one");
const homeTwo = document.getElementById("home-two");
const homeFive = document.getElementById("home-five");

const scoreAway = document.getElementById("score-away");

let homeCount = 0;
let guestCount = 0;

function addToHomeScore(amount) {
    homeCount += amount;
    scoreHome.innerHTML = homeCount;
}

function addToGuestScore(amount) {
    guestCount += amount;
    scoreGuest.innerHTML = guestCount;
}

function resetScore() {
    guestCount = 0;
    homeCount = 0;
    scoreHome.innerHTML = homeCount;
    scoreGuest.innerHTML = guestCount;
}
