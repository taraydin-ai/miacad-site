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
