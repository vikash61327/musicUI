const container = document.querySelector('.container .music');
const music = document.querySelector('.music-section .container');
const other = document.querySelector('.container ul li')

container.addEventListener('click', function() {
    console.log("you are clicked");
        music.style.marginTop = "100px"; 
        music.style.backgroundColor = "blue";
})

other.addEventListener('click', function() {
music.style.marginTop = "0"; 
music.style.backgroundColor = "";


});