let bar = document.getElementById("bar");
let percent = document.getElementById("percent");
let load = 0;

let boot = setInterval(() => {
    load += Math.floor(Math.random() * 8) + 3;
    if (load > 100) load = 100;

    bar.style.width = load + "%";
    percent.innerText = load + "%";

    if (load === 100) {
        clearInterval(boot);
        setTimeout(() => {
            document.getElementById("boot").classList.add("hidden");
            document.getElementById("menu").classList.remove("hidden");
        }, 600);
    }
}, 300);

const message = `
Hey Bubbie..
I know today isn’t your best day,
your body’s tired, your energy’s low.
So please, take it slow, ya.

Kalau capek, pause dulu.
You don’t have to be strong all the time.
And when you feel weak,
lean on me — even if it’s just virtually.

I’m so proud of you,
even on days when you don’t feel okay.
I’ll be right here,
waiting for you to feel better, to smile again.

Sending you a warm hug from afar
Get well soon,
my love.
`;

let index = 0;
function typeText(){
    let box = document.getElementById("typedText");
    if(index < message.length){
        box.innerHTML += message.charAt(index);
        index++;
        setTimeout(typeText, 40);
    }
}

function openMsg(){
    playSound();
    document.getElementById("menu").classList.add("hidden");
    document.getElementById("msg").classList.remove("hidden");
    document.getElementById("heartbeat").play();
    index = 0;
    document.getElementById("typedText").innerHTML = "";
    typeText();
}

function back(){
    document.getElementById("heartbeat").pause();
    document.getElementById("msg").classList.add("hidden");
    document.getElementById("menu").classList.remove("hidden");
}

function hug(){
    playSound();
    alert("Pelukan terkirim!\nJangan lupa istirahat ya!\nIf you like kukis, i can give you my kiss💋💅.");
}

function playSound(){
    document.getElementById("beep").play();
}
