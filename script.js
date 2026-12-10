// ======= دكتور إيهاب خالد — الموقع الشخصي =======
// قائمة الهاتف + تمييز الرابط النشط في الشريط العلوي

(function () {
  "use strict";

  // 1) قائمة الهاتف
  var menuBtn = document.getElementById("menuBtn");
  var nav = document.getElementById("mainNav");
  if (menuBtn && nav) {
    menuBtn.addEventListener("click", function () {
      var open = nav.classList.toggle("open");
      menuBtn.setAttribute("aria-expanded", open ? "true" : "false");
    });
    // إغلاق القائمة عند اختيار رابط
    nav.querySelectorAll("a").forEach(function (link) {
      link.addEventListener("click", function () {
        nav.classList.remove("open");
        menuBtn.setAttribute("aria-expanded", "false");
      });
    });
  }

  // 2) تمييز القسم الحالي في الشريط العلوي أثناء التمرير
  var links = document.querySelectorAll(".nav a[href^='#']");
  var sections = [];
  links.forEach(function (link) {
    var target = document.querySelector(link.getAttribute("href"));
    if (target) sections.push({ link: link, el: target });
  });

  function onScroll() {
    var pos = window.scrollY + 90;
    var current = sections[0];
    sections.forEach(function (s) {
      if (s.el.offsetTop <= pos) current = s;
    });
    links.forEach(function (l) { l.classList.remove("active"); });
    if (current) current.link.classList.add("active");
  }
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();
})();
