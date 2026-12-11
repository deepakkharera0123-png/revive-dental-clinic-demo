const toggle=document.querySelector(".toggle"),nav=document.querySelector(".nav");
toggle.addEventListener("click",()=>{const open=toggle.getAttribute("aria-expanded")==="true";toggle.setAttribute("aria-expanded",String(!open));toggle.textContent=open?"☰":"×";toggle.setAttribute("aria-label",open?"Open menu":"Close menu");nav.classList.toggle("open",!open)});
nav.querySelectorAll("a").forEach(a=>a.addEventListener("click",()=>{nav.classList.remove("open");toggle.setAttribute("aria-expanded","false");toggle.textContent="☰"}));
const observer=new IntersectionObserver(entries=>entries.forEach(entry=>{if(entry.isIntersecting){entry.target.classList.add("visible");observer.unobserve(entry.target)}}),{threshold:.12});
document.querySelectorAll(".reveal").forEach(el=>observer.observe(el));
document.querySelector("#appointmentForm").addEventListener("submit",e=>{e.preventDefault();if(!e.currentTarget.reportValidity())return;document.querySelector(".feedback").textContent="Thank you. This preview form is not connected yet; the clinic's contact system needs to be added before launch.";e.currentTarget.reset()});
document.querySelector("#year").textContent=new Date().getFullYear();
