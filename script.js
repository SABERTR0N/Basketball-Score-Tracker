let homeScore = 0;
let guestScore = 0;

const home = document.getElementById("home-score");
const guest = document.getElementById("guest-score");

function addHome(points){

    homeScore += points;
    home.textContent = homeScore;

}

function addGuest(points){

    guestScore += points;
    guest.textContent = guestScore;

}

function resetScore(){

    homeScore = 0;
    guestScore = 0;

    home.textContent = homeScore;
    guest.textContent = guestScore;

}