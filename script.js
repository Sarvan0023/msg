let love = 50;
let anger = 0;
 
function updateBars() {
    document.getElementById("love").innerText = love ;
    document.getElementById("anger").innerText = anger;
}
function attack(type) {
    let person = document.getElementById("person");
    let effect = document.getElementById("effect");
    if (type === "punch") {
        effect.innerHTML = "🥊";
        anger += 20;
        love -= 10;
        person.classList.add("shake");
        setTimeout(() => {
            person.classList.remove("shake");
        }, 300);
    }
    if (type === "tomato") {
        effect.innerHTML = "🍅";
        anger += 15;
        love -= 5;
        person.classList.add("angry");
        setTimeout(() => {
            person.classList.remove("angry");
        }, 500);
    }   
    if (type === "rose") { 
        effect.innerHTML = "Sərvan gives you a Rose! It's adorable!🌹";
        love += 20;
        anger -= 10;
        createHeart();
    }
    if (love < 0) love = 0;
    if (anger < 0) anger = 0;
    if (anger > 100) anger = 100;
    if (love > 100) love = 100;
    updateBars();
    effect.style.left = "-100px";
    setTimeout(() => {
        effect.style.left = "50%";
    }, 10);
    setTimeout(() => {
        effect.style.left = "-100px";
    }, 500);
    if (anger >= 100) {
        alert("Sərvan is sad! But he understans you.");
        resetGame();
    }
}
function createHeart() {
    let heart = document.createElement("div");
    heart.className = "heart";
    heart.innerHTML = "❤️";
    heart.style.left = Math.random() * 80 + "%";
    heart.style.top = "50%";
    document.querySelector(".game-area").appendChild(heart);
    setTimeout(() => {
        heart.remove();
    }, 2000);   
}
function resetGame() {
    love = 50;
    anger = 0;
    updateBars();
}
   