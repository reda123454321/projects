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


/* Local demo account + profile. Replace with secure PHP sessions/database before production. */
const PROFILE_STORAGE_KEY = "lamartiBarberProfile";

function readLocalProfile() {
  try { return JSON.parse(localStorage.getItem(PROFILE_STORAGE_KEY) || "null"); }
  catch { return null; }
}

function syncAccountHeader() {
  const actions = document.querySelector(".luxury-header-actions");
  if (!actions) return;
  const profile = readLocalProfile();
  const signUpLink = actions.querySelector('a[href*="mode=signup"]');
  if (profile && signUpLink) {
    const link = document.createElement("a");
    link.className = "account-profile-link";
    link.href = "profile.html";
    link.setAttribute("aria-label", "Open your profile");
    link.innerHTML = profile.avatar
      ? '<img src="' + profile.avatar + '" alt="">'
      : '<span class="profile-avatar-fallback">' + (profile.username || "U").trim().charAt(0).toUpperCase() + '</span>';
    signUpLink.replaceWith(link);
  }
}
syncAccountHeader();

/* Signup stores only a local demo profile, never the password. */
const authForm = document.querySelector("[data-demo-auth]");
if (authForm) {
  authForm.addEventListener("submit", (event) => {
    event.preventDefault();
    if (!authForm.reportValidity()) return;
    const params = new URLSearchParams(location.search);
    const mode = params.get("mode") === "signup" ? "signup" : "login";
    const email = document.querySelector("#auth-email")?.value.trim().toLowerCase();
    const message = authForm.querySelector(".auth-note");

    if (mode === "signup") {
      const username = document.querySelector("#auth-name")?.value.trim();
      if (!username || !email) return;
      const profile = { username, email, avatar: "", createdAt: new Date().toISOString() };
      localStorage.setItem(PROFILE_STORAGE_KEY, JSON.stringify(profile));
      location.href = "profile.html?welcome=1";
      return;
    }

    if (message) {
      message.textContent = "Sign-in is a preview at the moment. Secure password verification and sessions will be enabled when the PHP backend is connected. After creating your demo profile, use the profile icon on the homepage.";
    }
  });
}

/* Profile editor: preview image, resize it, and save profile changes locally. */
const profileForm = document.querySelector("#profile-form");
if (profileForm) {
  const profile = readLocalProfile();
  if (!profile) {
    location.replace("auth.html?mode=signup");
  } else {
    const usernameInput = document.querySelector("#profile-username");
    const emailOutput = document.querySelector("#profile-email");
    const avatarPreview = document.querySelector("#profile-avatar-preview");
    const avatarInput = document.querySelector("#profile-avatar");
    const status = document.querySelector("#profile-status");
    const setAvatar = (data) => {
      avatarPreview.innerHTML = data
        ? '<img src="' + data + '" alt="Your profile photo">'
        : '<span>' + (usernameInput.value.trim().charAt(0) || "U").toUpperCase() + '</span>';
    };
    usernameInput.value = profile.username || "";
    emailOutput.textContent = profile.email || "";
    setAvatar(profile.avatar || "");

    avatarInput?.addEventListener("change", () => {
      const file = avatarInput.files?.[0];
      if (!file) return;
      if (!file.type.startsWith("image/")) {
        status.textContent = "Please choose an image file.";
        avatarInput.value = "";
        return;
      }
      if (file.size > 8 * 1024 * 1024) {
        status.textContent = "Choose an image smaller than 8 MB.";
        avatarInput.value = "";
        return;
      }
      const reader = new FileReader();
      reader.onload = () => {
        const image = new Image();
        image.onload = () => {
          const canvas = document.createElement("canvas");
          const scale = Math.min(1, 420 / Math.max(image.width, image.height));
          canvas.width = Math.round(image.width * scale);
          canvas.height = Math.round(image.height * scale);
          canvas.getContext("2d").drawImage(image, 0, 0, canvas.width, canvas.height);
          const compressed = canvas.toDataURL("image/jpeg", 0.78);
          profile.avatar = compressed;
          setAvatar(compressed);
          status.textContent = "Photo ready. Press SUBMIT to save your changes.";
        };
        image.onerror = () => { status.textContent = "Could not load that image. Try another one."; };
        image.src = reader.result;
      };
      reader.readAsDataURL(file);
    });

    usernameInput?.addEventListener("input", () => {
      if (!profile.avatar) setAvatar("");
    });

    profileForm.addEventListener("submit", (event) => {
      event.preventDefault();
      if (!profileForm.reportValidity()) return;
      const username = usernameInput.value.trim();
      if (username.length < 2) {
        usernameInput.setCustomValidity("Username must contain at least 2 characters.");
        usernameInput.reportValidity();
        usernameInput.setCustomValidity("");
        return;
      }
      profile.username = username;
      try {
        localStorage.setItem(PROFILE_STORAGE_KEY, JSON.stringify(profile));
        status.textContent = "Profile updated successfully.";
        setAvatar(profile.avatar || "");
        syncAccountHeader();
      } catch {
        status.textContent = "Could not save this photo. Please choose a smaller image.";
      }
    });

    document.querySelector("#profile-signout")?.addEventListener("click", () => {
      localStorage.removeItem(PROFILE_STORAGE_KEY);
      location.href = "index.html";
    });
  }
}


/* Persistent Back control on every site page. */
(function addGlobalBackButton(){
  if(document.querySelector(".page-back-button")) return;
  const button=document.createElement("button");
  button.type="button";
  button.className="page-back-button";
  button.setAttribute("aria-label","Go back to the previous page");
  button.innerHTML='<span aria-hidden="true">←</span> BACK';
  button.addEventListener("click",()=>{
    if(document.referrer && new URL(document.referrer).origin===location.origin && history.length>1){
      history.back();
    }else if(!/index\.html?$/.test(location.pathname) && !location.pathname.endsWith("/")){
      location.href="index.html";
    }else{
      window.scrollTo({top:0,behavior:"smooth"});
    }
  });
  document.body.appendChild(button);
})();


/* Appointment services: multi-select with a one-tap All Services option. */
(function initAppointmentServicePicker(){
  const picker=document.querySelector("#booking-service-picker");
  if(!picker)return;
  const hidden=picker.querySelector("#service");
  const buttons=[...picker.querySelectorAll("[data-service-choice]")];
  const allButton=picker.querySelector('[data-service-choice="all"]');
  const individual=buttons.filter(button=>button!==allButton);
  const hint=picker.querySelector("#service-picker-hint");
  const selected=new Set();
  const sync=()=>{
    individual.forEach(button=>{
      const active=selected.has(button.dataset.serviceChoice);
      button.setAttribute("aria-pressed",String(active));
    });
    const allSelected=selected.size===individual.length;
    allButton.setAttribute("aria-pressed",String(allSelected));
    hidden.value=[...selected].join(", ");
    hidden.setCustomValidity(selected.size?"":"Please select at least one service.");
    if(hint)hint.textContent=selected.size===0
      ?"You can select several services. Choose All Services to select everything."
      :allSelected
        ?"All services selected. Tap any service to customize your selection."
        :selected.size+" service"+(selected.size===1?"":"s")+" selected: "+[...selected].join(", ");
  };
  buttons.forEach(button=>button.addEventListener("click",()=>{
    const choice=button.dataset.serviceChoice;
    if(choice==="all"){
      if(selected.size===individual.length)selected.clear();
      else individual.forEach(item=>selected.add(item.dataset.serviceChoice));
    }else if(selected.has(choice))selected.delete(choice);
    else selected.add(choice);
    sync();
  }));
  sync();
})();


/* =========================================================
   ADMIN DASHBOARD — appointment and client directory preview
   Demo records are local to this browser only; no real booking
   or customer database is connected yet.
   ========================================================= */
(function initAdminDashboard(){
  const root=document.querySelector(".admin-shell");
  if(!root)return;
  const STORAGE_KEY="lamartiAdminDemoAppointmentsV1";
  const seed=[
    {id:"LB-2401",name:"Youssef Amrani",phone:"+212 6 12 34 56 78",email:"youssef@example.com",service:"Haircut",date:"2026-12-02",time:"20:00",status:"In progress",barber:"Mohamed Lamarti"},
    {id:"LB-2402",name:"Adam Benali",phone:"+212 6 23 45 67 89",email:"adam@example.com",service:"Keratin Treatment",date:"2026-12-02",time:"20:15",status:"In progress",barber:"Mohamed Lamarti"},
    {id:"LB-2403",name:"Omar Tazi",phone:"+212 6 34 56 78 90",email:"omar@example.com",service:"Haircut",date:"2026-12-02",time:"21:00",status:"Upcoming",barber:"Mohamed Lamarti"},
    {id:"LB-2404",name:"Anas El Fassi",phone:"+212 6 45 67 89 01",email:"anas@example.com",service:"Protein Treatment",date:"2026-12-02",time:"18:30",status:"Validated",barber:"Mohamed Lamarti"},
    {id:"LB-2405",name:"Mehdi Karim",phone:"+212 6 56 78 90 12",email:"mehdi@example.com",service:"Facial Treatment",date:"2026-12-03",time:"11:30",status:"Upcoming",barber:"Mohamed Lamarti"},
    {id:"LB-2406",name:"Hamza Idrissi",phone:"+212 6 67 89 01 23",email:"hamza@example.com",service:"Haircut, Facial Treatment",date:"2026-12-02",time:"17:00",status:"Validated",barber:"Mohamed Lamarti"}
  ];
  let appointments;
  try{const saved=localStorage.getItem(STORAGE_KEY);appointments=saved?JSON.parse(saved):seed;if(!saved)localStorage.setItem(STORAGE_KEY,JSON.stringify(seed));}
  catch{appointments=seed;}
  let activeFilter="all";
  const $=id=>document.getElementById(id);
  const safe=value=>String(value??"").replace(/[&<>"']/g,ch=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[ch]));
  const dateLabel=value=>{const d=new Date(value+"T12:00:00");return Number.isNaN(d.getTime())?value:new Intl.DateTimeFormat("en-GB",{day:"2-digit",month:"short",year:"numeric"}).format(d);};
  const initials=name=>name.trim().split(/\s+/).slice(0,2).map(x=>x[0]).join("").toUpperCase();
  const save=()=>{try{localStorage.setItem(STORAGE_KEY,JSON.stringify(appointments));}catch{}};
  const statusClass=status=>status==="In progress"?"progress":status==="Validated"?"validated":"upcoming";
  const renderStats=()=>{
    $("stat-total").textContent=appointments.length;
    $("stat-progress").textContent=appointments.filter(a=>a.status==="In progress").length;
    $("stat-waiting").textContent=appointments.filter(a=>a.status==="Upcoming").length;
    $("stat-validated").textContent=appointments.filter(a=>a.status==="Validated"&&a.date==="2026-12-02").length;
  };
  const actionButton=a=>{
    if(a.status==="In progress")return '<button class="admin-action-btn validate" type="button" data-validate="'+safe(a.id)+'">✓ VALIDATE COMPLETION</button>';
    if(a.status==="Upcoming")return '<button class="admin-action-btn start" type="button" data-start="'+safe(a.id)+'">START SERVICE</button>';
    return '<span class="admin-done-label">✓ COMPLETED</span>';
  };
  const renderLive=()=>{
    const live=appointments.filter(a=>a.status==="In progress");
    $("admin-live-list").innerHTML=live.length?live.map(a=>'<article class="admin-live-item"><div class="admin-client-avatar">'+safe(initials(a.name))+'</div><div class="admin-live-client"><strong>'+safe(a.name)+'</strong><span>'+safe(a.service)+'</span></div><div class="admin-live-time"><strong>'+safe(a.time)+'</strong><span>'+safe(a.barber)+'</span></div><span class="admin-status progress">IN PROGRESS</span><button class="admin-action-btn validate" type="button" data-validate="'+safe(a.id)+'">✓ VALIDATE</button></article>').join(""):'<div class="admin-empty">No client is currently in the chair.</div>';
  };
  const renderBookings=()=>{
    const q=$("booking-search").value.trim().toLowerCase();
    const rows=appointments.filter(a=>(activeFilter==="all"||a.status===activeFilter)&&[a.name,a.phone,a.service,a.id].join(" ").toLowerCase().includes(q));
    $("booking-count").textContent=rows.length+" APPOINTMENTS";
    $("admin-bookings-body").innerHTML=rows.map(a=>'<tr><td><div class="admin-table-client"><span class="admin-client-avatar small">'+safe(initials(a.name))+'</span><span><strong>'+safe(a.name)+'</strong><small>'+safe(a.phone)+'</small></span></div></td><td>'+safe(a.service)+'</td><td><strong>'+safe(dateLabel(a.date))+'</strong><small class="admin-cell-sub">'+safe(a.time)+'</small></td><td><span class="admin-status '+statusClass(a.status)+'">'+safe(a.status.toUpperCase())+'</span></td><td>'+actionButton(a)+'</td></tr>').join("");
    $("booking-empty").hidden=rows.length>0;
  };
  const renderCustomers=()=>{
    const q=$("customer-search").value.trim().toLowerCase();
    const byEmail=new Map();
    appointments.forEach(a=>{const key=(a.email||a.phone).toLowerCase();if(!byEmail.has(key))byEmail.set(key,{...a,visits:0,lastVisit:a.date});const c=byEmail.get(key);c.visits++;if(a.date>c.lastVisit)c.lastVisit=a.date;});
    const clients=[...byEmail.values()].filter(c=>[c.name,c.email,c.phone].join(" ").toLowerCase().includes(q));
    $("customer-count").textContent=clients.length+" CLIENTS";
    $("admin-customers-grid").innerHTML=clients.map(c=>'<article class="admin-customer-card"><div class="admin-customer-top"><span class="admin-client-avatar">'+safe(initials(c.name))+'</span><span class="admin-customer-visits">'+c.visits+' VISIT'+(c.visits===1?"":"S")+'</span></div><h3>'+safe(c.name)+'</h3><p>'+safe(c.email)+'</p><p>'+safe(c.phone)+'</p><div class="admin-customer-foot"><span>LAST APPOINTMENT</span><strong>'+safe(dateLabel(c.lastVisit))+'</strong></div></article>').join("");
    $("customer-empty").hidden=clients.length>0;
  };
  const render=()=>{renderStats();renderLive();renderBookings();renderCustomers();};
  root.addEventListener("click",event=>{
    const validate=event.target.closest("[data-validate]");
    const start=event.target.closest("[data-start]");
    if(validate){const item=appointments.find(a=>a.id===validate.dataset.validate);if(item){item.status="Validated";save();render();}}
    if(start){const item=appointments.find(a=>a.id===start.dataset.start);if(item){item.status="In progress";save();render();}}
  });
  $("booking-search").addEventListener("input",renderBookings);
  $("customer-search").addEventListener("input",renderCustomers);
  document.querySelectorAll("[data-booking-filter]").forEach(button=>button.addEventListener("click",()=>{activeFilter=button.dataset.bookingFilter;document.querySelectorAll("[data-booking-filter]").forEach(b=>b.classList.toggle("is-active",b===button));renderBookings();}));
  render();
})();
