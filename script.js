(function(){
    var KEY = "miacad_site_lang";
    function apply(lang){
          document.documentElement.setAttribute("lang", lang === "tr" ? "tr" : "en");
          document.querySelectorAll("[data-tr]").forEach(function(el){
                  el.hidden = false;
          });
          document.querySelectorAll(".i18n").forEach(function(el){
                  var tr = el.querySelectorAll(".lang-tr");
                  var en = el.querySelectorAll(".lang-en");
                  tr.forEach(function(n){ n.hidden = lang !== "tr"; });
                  en.forEach(function(n){ n.hidden = lang !== "en"; });
          });
          document.querySelectorAll(".lang-toggle button").forEach(function(b){
                  b.classList.toggle("active", b.dataset.lang === lang);
          });
          try{ localStorage.setItem(KEY, lang); }catch(e){}
    }
    function initial(){
          try{
                  var saved = localStorage.getItem(KEY);
                  if(saved === "tr" || saved === "en") return saved;
          }catch(e){}
          var nav = (navigator.language || "en").toLowerCase();
          return nav.indexOf("tr") === 0 ? "tr" : "en";
    }
    document.addEventListener("DOMContentLoaded", function(){
          document.querySelectorAll(".lang-toggle button").forEach(function(b){
                  b.addEventListener("click", function(){ apply(b.dataset.lang); });
          });
          apply(initial());

          // mobile nav toggle
          var navBtn = document.getElementById("navToggle");
          var navEl = document.getElementById("mainNav");
          if(navBtn && navEl){
                  navBtn.addEventListener("click", function(){
                            navEl.classList.toggle("open");
                  });
          }
    });
})();

// Ziyaretci sayaci (Cloudflare Worker: miacad-counter)
(function(){var U="https://miacad-counter.tar-aydin.workers.dev/";var d=new Date().toISOString().slice(0,10),k="miacad_seen",p="count";try{if(localStorage.getItem(k)!==d){p="hit";localStorage.setItem(k,d);}}catch(e){}fetch(U+p,{cache:"no-store"}).then(function(r){return r.json();}).then(function(j){var f=document.querySelector("footer .foot-row > div");if(!f||typeof j.count!=="number")return;var s=document.createElement("div");s.className="i18n visit-count";s.style.cssText="font-size:13px;color:var(--text-dim)";var n=j.count.toLocaleString("tr-TR");s.innerHTML='<span class="lang-tr">Ziyaretçi: '+n+'</span><span class="lang-en">Visitors: '+n+'</span>';var tr=document.documentElement.lang==="tr";s.querySelector(".lang-tr").hidden=!tr;s.querySelector(".lang-en").hidden=tr;f.parentNode.insertBefore(s,f.nextSibling);}).catch(function(){});})();
