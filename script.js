const numbers = document.querySelectorAll(".stat h3");

numbers.forEach(number => {

    const target = number.innerText;

    const isPercent = target.includes("%");

    const value = parseInt(target);

    let count = 0;

    const speed = value / 80;

    const update = () => {

        if(count < value){

            count += speed;

            if(isPercent){

                number.innerText = count.toFixed(1) + "%";

            }else{

                number.innerText = Math.floor(count) + "+";

            }

            requestAnimationFrame(update);

        }else{

            number.innerText = target;

        }

    };

    update();

});
const hiddenElements = document.querySelectorAll(".hidden");

const observer = new IntersectionObserver((entries)=>{

    entries.forEach(entry=>{

        if(entry.isIntersecting){

            entry.target.classList.add("show");

        }

    });

});

hiddenElements.forEach(element=>{

    observer.observe(element);

});
tsParticles.load("particles-js", {

    background: {
        color: "transparent"
    },

    fpsLimit: 60,

    particles: {

        number: {
            value: 55
        },

        color: {
            value: "#00ffff"
        },

        links: {

            enable: true,

            color: "#00ffff",

            distance: 150,

            opacity: 0.25

        },

        move: {

            enable: true,

            speed: 1.2

        },

        opacity: {

            value: 0.45

        },

        size: {

            value: {
                min: 1,
                max: 3
            }

        }

    },

    interactivity: {

        events: {

            onHover: {

                enable: true,

                mode: "grab"

            },

            onClick: {

                enable: true,

                mode: "push"

            }

        },

        modes: {

            grab: {

                distance: 180,

                links: {

                    opacity: 0.8

                }

            },

            push: {

                quantity: 4

            }

        }

    }

});
/* ==========================================
   TYPING ANIMATION
========================================== */

const text = "Welcome to NEXUS Cybernetics";

const typing = document.getElementById("typing");

let index = 0;

function typeText(){

    if(index < text.length){

        typing.textContent += text.charAt(index);

        index++;

        setTimeout(typeText,80);

    }

}

typeText();
/* ==========================================
   ACTIVE NAVBAR
========================================== */

const sections = document.querySelectorAll("section");

const navLinks = document.querySelectorAll("nav ul li a");

window.addEventListener("scroll", () => {

    let current = "";

    sections.forEach(section => {

        const sectionTop = section.offsetTop - 120;

        const sectionHeight = section.offsetHeight;

        if(window.scrollY >= sectionTop){

            current = section.getAttribute("id");

        }

    });

    navLinks.forEach(link => {

        link.classList.remove("active");

        if(link.getAttribute("href") === "#" + current){

            link.classList.add("active");

        }

    });

});
/* ==========================================
   BACK TO TOP BUTTON
========================================== */

const backToTop = document.getElementById("backToTop");

window.addEventListener("scroll",()=>{

    if(window.scrollY > 400){

        backToTop.classList.add("show");

    }else{

        backToTop.classList.remove("show");

    }

});

backToTop.addEventListener("click",()=>{

    window.scrollTo({

        top:0,

        behavior:"smooth"

    });

});
/* ==========================================
   CUSTOM SMOOTH SCROLL
========================================== */

const links = document.querySelectorAll('nav a');

links.forEach(link => {

    link.addEventListener("click", function(e){

        e.preventDefault();

        const target = document.querySelector(this.getAttribute("href"));

        const targetPosition = target.offsetTop - 90;

        const startPosition = window.pageYOffset;

        const distance = targetPosition - startPosition;

        const duration = 1000;

        let start = null;

        function animation(currentTime){

            if(start === null){

                start = currentTime;

            }

            const timeElapsed = currentTime - start;

            const progress = Math.min(timeElapsed / duration, 1);

            const ease = easeInOutCubic(progress);

            window.scrollTo(0, startPosition + distance * ease);

            if(timeElapsed < duration){

                requestAnimationFrame(animation);

            }

        }

        function easeInOutCubic(t){

            return t < 0.5
                ? 4 * t * t * t
                : 1 - Math.pow(-2 * t + 2, 3) / 2;

        }

        requestAnimationFrame(animation);

    });

});
/* ==========================================
   LOADING SCREEN
========================================== */

window.addEventListener("load", () => {

    const loader = document.getElementById("loader");

    setTimeout(() => {

        loader.classList.add("loader-hidden");

    }, 2500);

});