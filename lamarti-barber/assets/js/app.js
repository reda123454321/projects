/* =========================================================
   LAMARTI BARBER — INTERACTIONS
   Frontend interactions only. Real booking/auth needs backend.
   ========================================================= */

const languageSelect = document.querySelector("#language");
const menuToggle = document.querySelector(".menu-toggle");
const mainNav = document.querySelector(".main-nav");

/* Mobile navigation: open/close and close after choosing a link. */
menuToggle?.addEventListener("click", () => {
  const open = mainNav.classList.toggle("open");
  menuToggle.setAttribute("aria-expanded", String(open));
  menuToggle.setAttribute("aria-label", open ? "Close menu" : "Open menu");
});

mainNav?.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => {
    mainNav.classList.remove("open");
    menuToggle?.setAttribute("aria-expanded", "false");
  });
});

/* Simple language direction support. Text translations can be expanded later. */
languageSelect?.addEventListener("change", (event) => {
  const language = event.target.value;
  document.documentElement.lang = language;
  document.documentElement.dir = language === "ar" ? "rtl" : "ltr";
});

/* Live clock uses Morocco's timezone, regardless of the computer timezone. */
function updateShopClock() {
  const clock = document.querySelector("#shop-clock");
  if (!clock) return;

  clock.textContent = new Intl.DateTimeFormat("en-GB", {
    timeZone: "Africa/Casablanca",
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
    hour12: false
  }).format(new Date());
}

updateShopClock();
window.setInterval(updateShopClock, 1000);

/* Generate appointment slots every 30 minutes from 10:00 to 23:30. */
const visitTime = document.querySelector("#visit-time");
if (visitTime) {
  for (let minutes = 10 * 60; minutes <= 23 * 60 + 30; minutes += 30) {
    const hour = String(Math.floor(minutes / 60)).padStart(2, "0");
    const minute = String(minutes % 60).padStart(2, "0");
    const option = document.createElement("option");
    option.value = `${hour}:${minute}`;
    option.textContent = `${hour}:${minute}`;
    visitTime.appendChild(option);
  }
}

/* Prevent selecting a date in the past (browser-local date). */
const dateInput = document.querySelector("#visit-date");
if (dateInput) {
  const today = new Date();
  dateInput.min = new Date(today.getTime() - today.getTimezoneOffset() * 60000)
    .toISOString()
    .slice(0, 10);
}

/* Gallery category filters. */
document.querySelectorAll(".filter-button").forEach((button) => {
  button.addEventListener("click", () => {
    document.querySelectorAll(".filter-button").forEach((item) => {
      item.classList.remove("active");
    });
    button.classList.add("active");

    const category = button.dataset.filter;
    document.querySelectorAll(".style-card").forEach((card) => {
      card.hidden = category !== "all" && card.dataset.category !== category;
    });
  });
});

/* Reveal sections gently as they enter the viewport. */
const revealItems = document.querySelectorAll(".reveal");
if ("IntersectionObserver" in window) {
  const revealObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });

  revealItems.forEach((item) => revealObserver.observe(item));
} else {
  revealItems.forEach((item) => item.classList.add("is-visible"));
}

/* Lightweight 3D tilt for service cards on pointer devices. */
const finePointer = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
if (finePointer) {
  document.querySelectorAll(".tilt-card").forEach((card) => {
    card.addEventListener("pointermove", (event) => {
      const bounds = card.getBoundingClientRect();
      const x = (event.clientX - bounds.left) / bounds.width;
      const y = (event.clientY - bounds.top) / bounds.height;
      const rotateY = (x - 0.5) * 7;
      const rotateX = (0.5 - y) * 7;
      card.style.transform = `perspective(900px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-3px)`;
    });

    card.addEventListener("pointerleave", () => {
      card.style.transform = "";
    });
  });
}

/* Keep the footer year current. */
const year = document.querySelector("#year");
if (year) year.textContent = String(new Date().getFullYear());

/* Two-step appointment form and validation. */
const bookingForm=document.querySelector("#booking-form");
if(bookingForm){const steps=[...bookingForm.querySelectorAll("[data-booking-step]")],progress=document.querySelector("#booking-progress-fill");const showStep=i=>{steps.forEach((s,n)=>{s.hidden=n!==i;s.classList.toggle("is-active",n===i)});if(progress)progress.style.width=i===0?"50%":"100%";bookingForm.querySelector(".form-heading span:last-child").textContent=i===0?"01 — 02 ✦":"02 — 02 ✦"};bookingForm.querySelector("[data-booking-next]")?.addEventListener("click",()=>{const bad=[...steps[0].querySelectorAll("input,select")].find(f=>!f.checkValidity());if(bad){bad.reportValidity();return}showStep(1);steps[1].querySelector("input")?.focus()});bookingForm.querySelector("[data-booking-back]")?.addEventListener("click",()=>showStep(0));bookingForm.addEventListener("submit",e=>{e.preventDefault();const bad=[...steps[1].querySelectorAll("[required]")].find(f=>!f.checkValidity());if(bad){bad.reportValidity();return}const m=document.querySelector("#form-message");m.textContent="Your details look good. This is a preview: no appointment has been sent or saved.";m.classList.add("is-success")})}
document.querySelector("#contact-form")?.addEventListener("submit",e=>{e.preventDefault();const f=e.currentTarget;if(!f.reportValidity())return;const m=document.querySelector("#contact-message-status");m.textContent="Thank you. Message delivery will work after the secure contact backend is connected.";m.classList.add("is-success")});
document.querySelectorAll("[data-shop-status]").forEach(b=>b.addEventListener("click",()=>{const p=document.querySelector("#admin-status-preview");if(p)p.textContent=b.dataset.shopStatus;document.querySelectorAll("[data-shop-status]").forEach(x=>x.classList.toggle("is-selected",x===b))}));

/* Luxury hero clock and shop state: Morocco local time. */
function updateLuxuryHeroWidgets(){
  const now=new Date();
  const timeOptions={timeZone:"Africa/Casablanca",hour:"2-digit",minute:"2-digit",second:"2-digit",hour12:false};
  const dateOptions={timeZone:"Africa/Casablanca",weekday:"short",month:"short",day:"2-digit",year:"numeric",timeZoneName:"short"};
  const clock=document.querySelector("#hero-clock");
  const date=document.querySelector("#hero-date");
  const status=document.querySelector("#hero-shop-status");
  if(clock) clock.textContent=new Intl.DateTimeFormat("en-GB",timeOptions).format(now);
  if(date) date.textContent=new Intl.DateTimeFormat("en-GB",dateOptions).format(now);
  if(status){
    const parts=new Intl.DateTimeFormat("en-GB",{timeZone:"Africa/Casablanca",hour:"2-digit",hourCycle:"h23"}).formatToParts(now);
    const hour=Number(parts.find(part=>part.type==="hour")?.value||0);
    const open=hour>=10;
    status.textContent=open?"Open":"Closed";
    status.classList.toggle("shop-open",open);
    status.classList.toggle("shop-closed",!open);
  }
}
updateLuxuryHeroWidgets();
window.setInterval(updateLuxuryHeroWidgets,1000);
