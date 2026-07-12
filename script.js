/* ==========================================
   MOBILE MENU
========================================== */

const menuBtn = document.querySelector(".menu-btn");
const navLinks = document.querySelector(".nav-links");

menuBtn.addEventListener("click", () => {
    navLinks.classList.toggle("active");

    if(navLinks.classList.contains("active")){
        menuBtn.innerHTML = '<i class="fa-solid fa-xmark"></i>';
    }else{
        menuBtn.innerHTML = '<i class="fa-solid fa-bars"></i>';
    }
});

/* ==========================================
   CLOSE MENU WHEN LINK CLICKED
========================================== */

document.querySelectorAll(".nav-links a").forEach(link=>{

    link.addEventListener("click",()=>{

        navLinks.classList.remove("active");
        menuBtn.innerHTML='<i class="fa-solid fa-bars"></i>';

    });

});

/* ==========================================
   SMOOTH SCROLL
========================================== */

document.querySelectorAll('a[href^="#"]').forEach(anchor=>{

    anchor.addEventListener("click",function(e){

        e.preventDefault();

        const target=document.querySelector(this.getAttribute("href"));

        if(target){

            target.scrollIntoView({

                behavior:"smooth"

            });

        }

    });

});

/* ==========================================
   STICKY NAVBAR
========================================== */

const navbar=document.querySelector(".navbar");

window.addEventListener("scroll",()=>{

    if(window.scrollY>80){

        navbar.style.background="rgba(0,0,0,.92)";
        navbar.style.boxShadow="0 10px 30px rgba(0,0,0,.35)";
        navbar.style.padding="18px 8%";

    }else{

        navbar.style.background="rgba(10,10,10,.75)";
        navbar.style.boxShadow="none";
        navbar.style.padding="22px 8%";

    }

});

/* ==========================================
   SCROLL REVEAL
========================================== */

const observer=new IntersectionObserver((entries)=>{

entries.forEach(entry=>{

if(entry.isIntersecting){

entry.target.style.opacity="1";
entry.target.style.transform="translateY(0)";

}

});

},{
threshold:.15
});

document.querySelectorAll(

".trust-card,.service-card,.portfolio-card,.testimonial-card,.result-card,.contact-card,.about-image,.about-content"

).forEach(el=>{

el.style.opacity="0";
el.style.transform="translateY(40px)";
el.style.transition=".8s ease";

observer.observe(el);

});

/* ==========================================
   RESULT COUNTER
========================================== */

const counters=document.querySelectorAll(".result-card h1");

let started=false;

function startCounter(){

if(started) return;

const section=document.querySelector(".results");

if(!section) return;

const top=section.getBoundingClientRect().top;

if(top<window.innerHeight-120){

started=true;

counters.forEach(counter=>{

const text=counter.innerText;

const value=parseInt(text.replace(/\D/g,""));

if(isNaN(value)) return;

const suffix=text.replace(/[0-9]/g,"");

let current=0;

const step=Math.ceil(value/60);

const timer=setInterval(()=>{

current+=step;

if(current>=value){

current=value;

clearInterval(timer);

}

counter.innerText=current+suffix;

},30);

});

}

}

window.addEventListener("scroll",startCounter);

/* ==========================================
   PORTFOLIO VIDEO AUTO PLAY
========================================== */

document.querySelectorAll(".portfolio-card video").forEach(video=>{

video.muted=true;

video.addEventListener("mouseenter",()=>{

video.play();

});

video.addEventListener("mouseleave",()=>{

video.pause();
video.currentTime=0;

});

});

/* ==========================================
   ACTIVE NAV LINK
========================================== */

const sections=document.querySelectorAll("section");
const navItems=document.querySelectorAll(".nav-links a");

window.addEventListener("scroll",()=>{

let current="";

sections.forEach(section=>{

const top=section.offsetTop-120;

const height=section.clientHeight;

if(pageYOffset>=top){

current=section.getAttribute("id");

}

});

navItems.forEach(link=>{

link.classList.remove("active");

if(link.getAttribute("href")==="#"+current){

link.classList.add("active");

}

});

});

/* ==========================================
   PRELOADER FADE
========================================== */

window.addEventListener("load",()=>{

document.body.style.opacity="0";

setTimeout(()=>{

document.body.style.transition=".8s";
document.body.style.opacity="1";

},100);

});

/* ==========================================
   CONSOLE
========================================== */

console.log("%c EditedVision Portfolio Loaded Successfully 🚀",
"color:#ff4040;font-size:18px;font-weight:bold;");