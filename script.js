// INTRO ELEMENTS
const intro = document.getElementById("intro");
const enterBtn = document.getElementById("enterBtn");

// PASSWORD ELEMENTS
const passwordScreen = document.getElementById("passwordScreen");
const passwordInput = document.getElementById("password");
const loginButton = document.getElementById("login");
const error = document.getElementById("error");

// WEBSITE
const website = document.getElementById("website");
const roseTransition = document.getElementById("roseTransition");

// COUNTER
const counterText = document.getElementById("counterText");

// ENTER BUTTON
enterBtn.addEventListener("click", () => {

    intro.style.display = "none";
    passwordScreen.style.display = "flex";

});

// LOGIN
loginButton.addEventListener("click", () => {

    if(passwordInput.value === "2606"){

        passwordScreen.style.display = "none";
        roseTransition.style.display="flex";

setTimeout(()=>{

roseTransition.style.display="none";
website.style.display="block";
website.style.animation="fadeIn 2.5s ease";

},3500);

        updateCounter();
        setInterval(updateCounter,1000);

    }else{

        error.innerText = "Wrong password ❤️";

    }

});

// COUNTER

const startDate = new Date("2026-06-26T00:00:00");

function updateCounter(){

    const now = new Date();

    const difference = now - startDate;

    if(difference < 0){

        counterText.innerHTML = "26 June 2026 ❤️";

        return;

    }

    const days = Math.floor(difference / (1000*60*60*24));

    const hours = Math.floor((difference % (1000*60*60*24)) / (1000*60*60));

    const minutes = Math.floor((difference % (1000*60*60)) / (1000*60));

    const seconds = Math.floor((difference % (1000*60)) / 1000);

    counterText.innerHTML =
    `${days} Days ${hours} Hours ${minutes} Minutes ${seconds} Seconds`;

}
const images = document.querySelectorAll(".memory-img");
const viewer = document.getElementById("imageViewer");
const bigImage = document.getElementById("bigImage");


images.forEach(item=>{

item.addEventListener("click",()=>{

if(item.tagName==="IMG"){

viewer.style.display="flex";

bigImage.src=item.src;

}

});

});


viewer.addEventListener("click",()=>{

viewer.style.display="none";

});
// MEMORY SCROLL ANIMATION

const memories = document.querySelectorAll(".memory-item");


window.addEventListener("scroll",()=>{

memories.forEach(memory=>{

const top = memory.getBoundingClientRect().top;

const screen = window.innerHeight;


if(top < screen - 100){

memory.classList.add("show");

}

});

});
