/* Meltem Demirel Sigorta — ortak başlık/altbilgi, ikonlar ve etkileşimler (taslak, bağımlılıksız). */
(function () {
  "use strict";
  var MD = window.MD = window.MD || {};
  var RM = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ---------- İkonlar (24x24, çizgi) ---------- */
  var P = {
    car: '<path d="M5 17h14M3 13l2-5a2 2 0 0 1 2-1.4h10A2 2 0 0 1 19 8l2 5v4h-2"/><path d="M3 13h18v4H3z"/><circle cx="7.5" cy="17.5" r="1.6"/><circle cx="16.5" cy="17.5" r="1.6"/>',
    carShield: '<path d="M3 15l1.6-4a2 2 0 0 1 1.9-1.3h6"/><path d="M3 15h10v3H3z"/><circle cx="6.5" cy="18.5" r="1.4"/><path d="M17 8l4 1.5V13c0 2.5-1.7 4.3-4 5-2.3-.7-4-2.5-4-5V9.5z"/>',
    scale: '<path d="M12 4v16M7 20h10M5 8h14"/><path d="M5 8l-3 6a3 3 0 0 0 6 0zM19 8l-3 6a3 3 0 0 0 6 0z"/>',
    bike: '<circle cx="6" cy="16" r="3.5"/><circle cx="18" cy="16" r="3.5"/><path d="M6 16l4-7h5l3 7M10 9l-1-3H7M15 9l1-3h2"/>',
    globe: '<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c2.5 2.6 3.8 5.6 3.8 9S14.5 18.4 12 21c-2.5-2.6-3.8-5.6-3.8-9S9.5 5.6 12 3z"/>',
    quake: '<path d="M4 20V10l8-6 8 6v10"/><path d="M4 20h16"/><path d="M11 9l2 3-2 2 2 3"/>',
    home: '<path d="M3 11l9-7 9 7"/><path d="M5 10v10h14V10"/><path d="M10 20v-5h4v5"/>',
    heart: '<path d="M12 20s-7-4.4-9-9a4.6 4.6 0 0 1 9-2 4.6 4.6 0 0 1 9 2c-2 4.6-9 9-9 9z"/>',
    pulse: '<path d="M12 20s-7-4.4-9-9a4.6 4.6 0 0 1 9-2 4.6 4.6 0 0 1 9 2c-2 4.6-9 9-9 9z"/><path d="M6 12h3l1.5-2.5 2 5 1.5-2.5h4"/>',
    plane: '<path d="M2.5 13.5l19-8-5 15-4-6.5z"/><path d="M12.5 14l9-8.5"/>',
    passport: '<rect x="5" y="3" width="14" height="18" rx="2"/><circle cx="12" cy="10" r="3"/><path d="M9 16h6"/>',
    shield: '<path d="M12 3l8 3v6c0 4.4-3.4 7.8-8 9-4.6-1.2-8-4.6-8-9V6z"/><path d="M9 12l2 2 4-4"/>',
    users: '<circle cx="9" cy="8" r="3.5"/><path d="M2.5 20a6.5 6.5 0 0 1 13 0"/><circle cx="17" cy="9" r="2.5"/><path d="M16 14.2a5 5 0 0 1 5.5 5.8"/>',
    piggy: '<path d="M5 11a7 6 0 0 1 13-2l2.5-1v4l-1.5.8A7 6 0 0 1 15 17v3h-3v-2h-2v2H7v-3.3A6 6 0 0 1 5 11z"/><circle cx="15" cy="10" r=".6"/><path d="M10 7h3"/>',
    boat: '<path d="M3 16l1.5 4h15L21 16z"/><path d="M12 3v13M12 4l6 9H12M12 6L7 13h5"/>',
    paw: '<circle cx="7" cy="9" r="1.8"/><circle cx="17" cy="9" r="1.8"/><circle cx="10" cy="5.5" r="1.8"/><circle cx="14" cy="5.5" r="1.8"/><path d="M12 11c-3 0-5.5 4-5.5 6.2 0 1.8 1.6 2.3 3 1.8 1.2-.4 1.8-.6 2.5-.6s1.3.2 2.5.6c1.4.5 3-.1 3-1.8 0-2.2-2.5-6.2-5.5-6.2z"/>',
    phone: '<rect x="7" y="2.5" width="10" height="19" rx="2.5"/><path d="M11 18.5h2"/>',
    store: '<path d="M3 9l2-5h14l2 5"/><path d="M3 9a3 3 0 0 0 6 0 3 3 0 0 0 6 0 3 3 0 0 0 6 0"/><path d="M5 12v8h14v-8M10 20v-5h4v5"/>',
    building: '<rect x="4" y="3" width="16" height="18" rx="1"/><path d="M8 7h2M14 7h2M8 11h2M14 11h2M8 15h2M14 15h2M10 21v-3h4v3"/>',
    briefcase: '<rect x="3" y="7" width="18" height="13" rx="2"/><path d="M9 7V5a2 2 0 0 1 2-2h2a2 2 0 0 1 2 2v2M3 13h18"/>',
    crane: '<path d="M6 21V4h2v17M4 21h8M8 5l12 3M8 8h11M16 8v5"/><rect x="14.5" y="13" width="3" height="3"/>',
    truck: '<path d="M2 6h11v10H2zM13 10h4l4 4v2h-8"/><circle cx="6" cy="17.5" r="1.8"/><circle cx="17" cy="17.5" r="1.8"/>',
    lock: '<rect x="5" y="10.5" width="14" height="10" rx="2"/><path d="M8 10.5V7a4 4 0 0 1 8 0v3.5M12 14.5v2.5"/>',
    bell: '<path d="M6 16V11a6 6 0 0 1 12 0v5l1.5 2h-15z"/><path d="M10 20.5a2 2 0 0 0 4 0"/>',
    search: '<circle cx="11" cy="11" r="7"/><path d="M20.5 20.5L16 16"/>',
    file: '<path d="M14 3H6v18h12V7z"/><path d="M14 3v4h4M9 12h6M9 16h6"/>',
    wrench: '<path d="M14.5 6.5a4 4 0 0 0 5 5L12 19a2.1 2.1 0 0 1-3-3l7.5-7.5"/><path d="M14.5 6.5L17 4l3 3-2.5 2.5"/>',
    alert: '<path d="M12 3.5l9.5 16.5h-19z"/><path d="M12 10v4.5M12 17.5v.5"/>',
    help: '<circle cx="12" cy="12" r="9"/><path d="M9.5 9.5a2.5 2.5 0 1 1 3.5 2.3c-.7.3-1 .9-1 1.7v.5M12 17v.5"/>',
    arrow: '<path d="M5 12h14M13 6l6 6-6 6"/>',
    check: '<path d="M5 12.5l4.5 4.5L19 7.5"/>',
    x: '<path d="M6 6l12 12M18 6L6 18"/>',
    menu: '<path d="M4 7h16M4 12h16M4 17h16"/>',
    play: '<path d="M8 5v14l11-7z"/>',
    pause: '<path d="M8 5v14M16 5v14"/>',
    chevron: '<path d="M6 9l6 6 6-6"/>',
    call: '<path d="M5 3.5h3l1.5 4.5-2 1.5a12 12 0 0 0 6 6l1.5-2 4.5 1.5v3a2 2 0 0 1-2 2A16 16 0 0 1 3 5.5a2 2 0 0 1 2-2z"/>',
    mail: '<rect x="3" y="5" width="18" height="14" rx="2"/><path d="M3.5 6l8.5 7 8.5-7"/>',
    pin: '<path d="M12 21s7-6 7-11.5a7 7 0 0 0-14 0C5 15 12 21 12 21z"/><circle cx="12" cy="9.5" r="2.5"/>',
    clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
    chat: '<path d="M4 18.5l1.2-3.6A8 8 0 1 1 8.6 19z"/><path d="M9 9.5c.3 2.4 2.2 4.3 4.6 4.6l1-1.3 2 .8"/>',
    compare: '<path d="M7 4v16M17 4v16M3 8l4-4 4 4M13 16l4 4 4-4"/>',
    sparkle: '<path d="M12 3l2 6 6 2-6 2-2 6-2-6-6-2 6-2z"/>'
  };
  function icon(name, cls) {
    return '<svg class="ic ' + (cls || "") + '" viewBox="0 0 24 24" aria-hidden="true" focusable="false">' + (P[name] || P.shield) + "</svg>";
  }
  MD.icon = icon;

  /* ---------- Başlık ---------- */
  var page = document.body.getAttribute("data-page") || "";
  var NAV = [["urunler", "Ürünler", "bireysel.html"], ["sirketler", "Anlaşmalı Şirketler", "sirketler.html"], ["hatirlatma", "Poliçe Hatırlatma", "police-hatirlatma.html"], ["hakkimizda", "Hakkımızda", "hakkimizda.html"], ["iletisim", "İletişim", "iletisim.html"]];
  var TEL = "0 (539) 723 25 24", TELH = "tel:+905397232524"; /* temsilî */
  MD.TEL = TEL; MD.TELH = TELH;

  function megaCol(tip, baslik) {
    return '<div class="mega-col"><a class="mega-h" href="' + tip + '.html">' + baslik + " " + icon("arrow", "ic-sm") + "</a><ul>" +
      MD.urunler[tip].map(function (u) { return '<li><a href="urun.html#' + u.id + '">' + u.ad + "</a></li>"; }).join("") + "</ul></div>";
  }

  var header = document.getElementById("site-header");
  if (header) {
    header.innerHTML =
      '<a class="skip" href="#icerik">İçeriğe geç</a>' +
      '<div class="nav"><div class="wrap nav-in">' +
      '<a class="brand" href="index.html" aria-label="Meltem Demirel Sigorta, ana sayfa"><img src="assets/img/logo.svg" alt="Meltem Demirel Sigorta" width="150" height="75"></a>' +
      '<nav class="menu" aria-label="Ana menü"><ul>' +
      NAV.map(function (n) {
        if (n[0] === "urunler") {
          return '<li><button class="menu-btn' + (page === "bireysel" || page === "kurumsal" || page === "urun" ? " is-active" : "") + '" aria-expanded="false" aria-controls="mega">Ürünler ' + icon("chevron", "ic-sm") + "</button></li>";
        }
        return '<li><a href="' + n[2] + '"' + (page === n[0] ? ' class="is-active" aria-current="page"' : "") + ">" + n[1] + "</a></li>";
      }).join("") + "</ul></nav>" +
      '<div class="nav-cta"><a class="nav-tel" href="' + TELH + '">' + icon("call", "ic-sm") + "<span>" + TEL + '</span></a><a class="btn btn-primary" href="teklif-al.html">Teklif al</a>' +
      '<button class="burger" aria-label="Menüyü aç" aria-expanded="false" aria-controls="drawer">' + icon("menu") + "</button></div></div>" +
      '<div class="mega" id="mega" hidden><div class="wrap mega-in">' + megaCol("bireysel", "Bireysel") + megaCol("kurumsal", "Kurumsal") +
      '<div class="mega-note"><p>Aradığınız sigorta listede yoksa da teklif alabiliriz.</p><a class="link" href="teklif-al.html">Teklif formu ' + icon("arrow", "ic-sm") + "</a></div></div></div>" +
      "</div>" +
      '<div class="drawer" id="drawer" hidden><div class="drawer-in"><a href="bireysel.html">Bireysel sigortalar</a><a href="kurumsal.html">Kurumsal sigortalar</a>' +
      NAV.slice(1).map(function (n) { return '<a href="' + n[2] + '">' + n[1] + "</a>"; }).join("") +
      '<a class="btn btn-primary" href="teklif-al.html">Teklif al</a><a class="btn btn-ghost" href="' + TELH + '">' + icon("call") + " " + TEL + "</a></div></div>";
  }

  var footer = document.getElementById("site-footer");
  if (footer) {
    footer.innerHTML =
      '<div class="foot"><div class="wrap foot-grid">' +
      '<div><img src="assets/img/logo-ters.svg" alt="Meltem Demirel Sigorta" width="160" height="80"><p class="slogan">Doğru sigorta, güvenilir hizmet.</p></div>' +
      '<div><h3>Bireysel</h3><ul>' + MD.urunler.bireysel.slice(0, 6).map(function (u) { return '<li><a href="urun.html#' + u.id + '">' + u.ad + "</a></li>"; }).join("") + '<li><a href="bireysel.html">Tümü</a></li></ul></div>' +
      '<div><h3>Kurumsal</h3><ul>' + MD.urunler.kurumsal.slice(0, 5).map(function (u) { return '<li><a href="urun.html#' + u.id + '">' + u.ad + "</a></li>"; }).join("") + '<li><a href="kurumsal.html">Tümü</a></li></ul></div>' +
      '<div><h3>Bize ulaşın</h3><ul class="foot-contact"><li><a href="' + TELH + '">' + TEL + '</a></li><li><a href="https://wa.me/905397232524">WhatsApp</a></li><li>Kalkan, Kaş / Antalya</li><li>Hafta içi 09:00–18:00</li></ul></div>' +
      "</div>" +
      '<div class="wrap legal"><p>Meltem Demirel Sigorta Acenteliği · Levha kayıt no: [eklenecek] · Taslak: adres ve e-posta eklenecek.</p><p><a href="#">KVKK Aydınlatma Metni</a> · <a href="#">Çerez Politikası</a></p></div></div>' +
      '<a class="wa-float" href="https://wa.me/905397232524" aria-label="WhatsApp ile yazın">' + icon("chat") + "</a>";
  }

  /* ---------- Menü ---------- */
  function toggle(btn, panel, open) {
    if (!btn || !panel) return;
    var willOpen = open !== undefined ? open : btn.getAttribute("aria-expanded") !== "true";
    btn.setAttribute("aria-expanded", willOpen ? "true" : "false");
    if (willOpen) { panel.hidden = false; requestAnimationFrame(function () { requestAnimationFrame(function () { panel.classList.add("is-open"); }); }); }
    else { panel.classList.remove("is-open"); setTimeout(function () { if (!panel.classList.contains("is-open")) panel.hidden = true; }, RM ? 0 : 260); }
  }
  var megaBtn = document.querySelector(".menu-btn"), mega = document.getElementById("mega");
  var burger = document.querySelector(".burger"), drawer = document.getElementById("drawer");
  if (megaBtn) megaBtn.addEventListener("click", function () { toggle(megaBtn, mega); });
  if (burger) burger.addEventListener("click", function () { toggle(burger, drawer); document.body.classList.toggle("no-scroll", burger.getAttribute("aria-expanded") === "true"); });
  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape") { toggle(megaBtn, mega, false); toggle(burger, drawer, false); document.body.classList.remove("no-scroll"); }
  });
  document.addEventListener("click", function (e) {
    if (mega && !mega.hidden && !e.target.closest("#mega, .menu-btn")) toggle(megaBtn, mega, false);
  });
  var nav = document.querySelector(".nav");
  window.addEventListener("scroll", function () { if (nav) nav.classList.toggle("is-scrolled", window.scrollY > 8); }, { passive: true });

  /* ---------- Bireysel / Kurumsal anahtarı ---------- */
  MD.segment = function (root, onChange) {
    var btns = root.querySelectorAll("[data-seg]"), ind = root.querySelector(".seg-ind");
    function place(b) { if (ind && b) { ind.style.width = b.offsetWidth + "px"; ind.style.transform = "translateX(" + b.offsetLeft + "px)"; } }
    btns.forEach(function (b) {
      b.addEventListener("click", function () {
        if (b.getAttribute("aria-selected") === "true") return;
        btns.forEach(function (x) { x.setAttribute("aria-selected", x === b ? "true" : "false"); });
        place(b); onChange(b.getAttribute("data-seg"));
      });
    });
    requestAnimationFrame(function () { place(root.querySelector('[aria-selected="true"]') || btns[0]); });
    window.addEventListener("resize", function () { place(root.querySelector('[aria-selected="true"]')); });
  };

  /* ---------- Bir kez tetiklenen görünürlük (yalnızca işaretli öğeler) ---------- */
  MD.onView = function (el, fn) {
    if (!el) return;
    if (RM || !("IntersectionObserver" in window)) return fn(el);
    var io = new IntersectionObserver(function (en) { if (en[0].isIntersecting) { fn(el); io.disconnect(); } }, { threshold: 0.35 });
    io.observe(el);
  };

  /* ---------- Kayan şirket şeritleri (3 sıra, zıt yönler) ---------- */
  MD.marquee = function () {
    document.querySelectorAll(".marquees").forEach(function (box) {
      var L = MD.sirketler, rows = [L.slice(0, 9), L.slice(9, 17), L.slice(17)];
      box.innerHTML = rows.map(function (r, i) {
        var h = r.map(function (s) { return '<li class="mq-item">' + MD.logo(s) + "</li>"; }).join("");
        var dup = h.replace(/<li class="mq-item">/g, '<li class="mq-item" aria-hidden="true">').replace(/alt="[^"]*"/g, 'alt=""');
        return '<div class="marquee mq-' + (i + 1) + '"><ul class="mq-track">' + h + dup + h.replace(/<li class="mq-item">/g, '<li class="mq-item" aria-hidden="true">').replace(/alt="[^"]*"/g, 'alt=""') + dup + "</ul></div>";
      }).join("");
      document.addEventListener("visibilitychange", function () { box.classList.toggle("is-hidden", document.hidden); });
    });
  };

  /* ---------- Akordeon ---------- */
  MD.accordion = function () {
    document.querySelectorAll(".acc-btn").forEach(function (b) {
      b.addEventListener("click", function () {
        var open = b.getAttribute("aria-expanded") === "true", body = document.getElementById(b.getAttribute("aria-controls"));
        b.setAttribute("aria-expanded", open ? "false" : "true");
        body.style.maxHeight = open ? "0px" : body.scrollHeight + "px";
      });
    });
  };

  /* ---------- Basit form doğrulama ---------- */
  MD.forms = function () {
    document.querySelectorAll("form.form[data-basit]").forEach(function (fm) {
      fm.addEventListener("submit", function (e) {
        e.preventDefault(); var bad = false;
        fm.querySelectorAll("[required]").forEach(function (i) {
          var f = i.closest(".field") || i.closest(".check"), b = i.type === "checkbox" ? !i.checked : (!i.value.trim() || (i.type === "tel" && i.value.replace(/\D/g, "").length < 10));
          if (f) f.classList.toggle("has-err", b); if (b && !bad) { i.focus(); bad = true; }
        });
        if (!bad) fm.parentNode.classList.add("is-sent");
      });
    });
  };

  var inited = false;
  MD.init = function () { if (inited) return; inited = true; MD.marquee(); MD.accordion(); MD.forms(); };
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", MD.init); else MD.init();
})();
