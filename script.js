"use strict";
const $=(s,r=document)=>r.querySelector(s), $$=(s,r=document)=>[...r.querySelectorAll(s)];
const reducedMotion=matchMedia("(prefers-reduced-motion: reduce)").matches;

const themeButton=$("#themeBtn");
function applyTheme(theme){document.documentElement.dataset.theme=theme;const dark=theme==="dark";themeButton.innerHTML=`<i class="fa-solid fa-${dark?"sun":"moon"}" aria-hidden="true"></i>`;themeButton.setAttribute("aria-label",`Switch to ${dark?"light":"dark"} theme`);try{localStorage.setItem("anup-portfolio-theme",theme)}catch(_){}}
let storedTheme="light";try{storedTheme=localStorage.getItem("anup-portfolio-theme")||"light"}catch(_){}applyTheme(storedTheme);
themeButton.addEventListener("click",()=>applyTheme(document.documentElement.dataset.theme==="dark"?"light":"dark"));

const menu=$("#menu"),burger=$("#burger");
function setMenu(open){menu.classList.toggle("open",open);document.body.classList.toggle("menu-open",open);burger.setAttribute("aria-expanded",String(open));burger.setAttribute("aria-label",open?"Close navigation":"Open navigation");burger.innerHTML=`<i class="fa-solid fa-${open?"xmark":"bars"}" aria-hidden="true"></i>`}
burger.addEventListener("click",()=>setMenu(!menu.classList.contains("open")));$$('a[href^="#"]',menu).forEach(link=>link.addEventListener("click",()=>setMenu(false)));document.addEventListener("keydown",event=>{if(event.key==="Escape")setMenu(false)});

// Add verified items using: company, role, duration, location, responsibilities[].
const experienceEntries=[];
// Add only genuine recommendations using: quote, name, designation and company.
const testimonialEntries=[];
const timeline=$("#experienceTimeline");
if(!experienceEntries.length){timeline.innerHTML='<div class="timeline-empty"><i class="fa-solid fa-briefcase" aria-hidden="true"></i><div><h3>Verified career details coming soon</h3><p>This section is ready for Anup’s confirmed company names, job titles, dates, responsibilities and achievements. No placeholder employers or unverified claims have been published.</p></div></div>'}else{timeline.innerHTML=experienceEntries.map(entry=>`<article class="timeline-entry"><div><time>${entry.duration}</time><small>${entry.location}</small></div><div><h3>${entry.role}</h3><strong>${entry.company}</strong><ul>${entry.responsibilities.map(item=>`<li>${item}</li>`).join("")}</ul></div></article>`).join("")}
if(testimonialEntries.length){$("#testimonials").hidden=false;$("#testimonialGrid").innerHTML=testimonialEntries.map(item=>`<article class="testimonial-card"><blockquote>“${item.quote}”</blockquote><footer><strong>${item.name}</strong>${item.designation}${item.company?` · ${item.company}`:""}</footer></article>`).join("")}

function animateCounter(element){const target=Number(element.dataset.count),suffix=element.dataset.suffix||"";if(reducedMotion){element.textContent=`${target}${suffix}`;return}const start=performance.now(),duration=1100;function tick(now){const progress=Math.min((now-start)/duration,1),eased=1-Math.pow(1-progress,3);element.textContent=`${Math.round(target*eased)}${suffix}`;if(progress<1)requestAnimationFrame(tick)}requestAnimationFrame(tick)}
if("IntersectionObserver" in window&&!reducedMotion){const observer=new IntersectionObserver((entries,io)=>entries.forEach(entry=>{if(!entry.isIntersecting)return;entry.target.classList.add("show");$$('[data-count]',entry.target).forEach(animateCounter);io.unobserve(entry.target)}),{threshold:.14});$$(".reveal").forEach(el=>observer.observe(el))}else{$$(".reveal").forEach(el=>el.classList.add("show"));$$('[data-count]').forEach(animateCounter)}

const workflowButtons=$$("[data-workflow]");workflowButtons.forEach(button=>button.addEventListener("click",()=>{workflowButtons.forEach(item=>item.setAttribute("aria-selected",String(item===button)));$("#accountWorkflow").hidden=button.dataset.workflow!=="account";$("#purchaseWorkflow").hidden=button.dataset.workflow!=="purchase"}));
workflowButtons.forEach((button,index)=>button.addEventListener("keydown",event=>{if(!["ArrowLeft","ArrowRight"].includes(event.key))return;event.preventDefault();const next=workflowButtons[(index+(event.key==="ArrowRight"?1:-1)+workflowButtons.length)%workflowButtons.length];next.focus();next.click()}));

const header=$("#siteHeader"),toTop=$("#toTop"),sections=$$("main section[id]:not([hidden])"),menuLinks=$$('a[href^="#"]',menu);
const navigationSection={home:"home",highlights:"home",about:"about",experience:"experience",expertise:"expertise",approach:"approach",contact:"contact"};
function updateOnScroll(){header.classList.toggle("scrolled",scrollY>12);toTop.classList.toggle("show",scrollY>650);let current="home";sections.forEach(section=>{if(scrollY>=section.offsetTop-150&&navigationSection[section.id])current=navigationSection[section.id]});menuLinks.forEach(link=>link.classList.toggle("active",link.getAttribute("href")===`#${current}`))}addEventListener("scroll",updateOnScroll,{passive:true});updateOnScroll();

const form=$("#contactForm"),status=$("#formStatus"),fields=["name","email","subject","message"];
function fieldError(input){if(input.validity.valueMissing)return`${input.labels[0].textContent} is required.`;if(input.validity.typeMismatch)return"Enter a valid email address.";return""}
function validateField(input){const error=fieldError(input);input.setAttribute("aria-invalid",String(Boolean(error)));$(`#${input.id}Error`).textContent=error;return!error}
fields.forEach(id=>{const input=$(`#${id}`);input.addEventListener("blur",()=>validateField(input));input.addEventListener("input",()=>{if(input.getAttribute("aria-invalid")==="true")validateField(input)})});
form.addEventListener("submit",event=>{event.preventDefault();const valid=fields.map(id=>validateField($(`#${id}`))).every(Boolean);if(!valid){status.textContent="Please complete the highlighted fields.";form.querySelector('[aria-invalid="true"]').focus();return}const data=new FormData(form),subject=encodeURIComponent(data.get("subject")),body=encodeURIComponent(`${data.get("message")}\n\nFrom: ${data.get("name")}\nEmail: ${data.get("email")}`);status.textContent="Your email application is opening with a prepared draft. Please review and send it there.";window.location.href=`mailto:anup2786@gmail.com?subject=${subject}&body=${body}`});
$("#year").textContent=new Date().getFullYear();
