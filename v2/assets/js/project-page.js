// Interaksi halaman studi kasus: pengalih bahasa ID/EN dan menu mobile.
(() => {
 const languageButtons=Array.from(document.querySelectorAll("[data-language]"));
 const translated=Array.from(document.querySelectorAll("[data-id][data-en]"));
 const menuToggle=document.querySelector(".menu-toggle");
 const header=document.querySelector(".site-header");
 const nav=document.querySelector("#site-nav");
 function setLanguage(language){
  const selected=language==="en"?"en":"id";
  translated.forEach(element=>{element.textContent=element.dataset[selected];});
  document.documentElement.lang=selected;
  languageButtons.forEach(button=>button.setAttribute("aria-pressed",String(button.dataset.language===selected)));
  if(menuToggle){
   const open=menuToggle.getAttribute("aria-expanded")==="true";
   menuToggle.setAttribute("aria-label",selected==="en"?(open?"Close navigation":"Open navigation"):(open?"Tutup navigasi":"Buka navigasi"));
  }
  try{localStorage.setItem("portfolio-language-v2",selected);}catch(_){/* Bahasa tetap bisa diganti tanpa penyimpanan. */}
 }
 if(menuToggle&&header){
  menuToggle.addEventListener("click",()=>{
   const open=menuToggle.getAttribute("aria-expanded")==="true";
   header.classList.toggle("nav-open",!open);
   menuToggle.setAttribute("aria-expanded",String(!open));
  });
  nav?.querySelectorAll("a").forEach(link=>link.addEventListener("click",()=>{
   header.classList.remove("nav-open");menuToggle.setAttribute("aria-expanded","false");
  }));
  document.addEventListener("keydown",event=>{
   if(event.key==="Escape"){header.classList.remove("nav-open");menuToggle.setAttribute("aria-expanded","false");}
  });
 }
 languageButtons.forEach(button=>button.addEventListener("click",()=>setLanguage(button.dataset.language)));
 const year=document.querySelector("#copyright-year");if(year)year.textContent=String(new Date().getFullYear());
 let language="id";try{const preference=localStorage.getItem("portfolio-language-v2") || localStorage.getItem("portfolio-language-v3");if(preference==="en")language="en";}catch(_){/* Fallback ke Bahasa Indonesia. */}
 setLanguage(language);
})();
