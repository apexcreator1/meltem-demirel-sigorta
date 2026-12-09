/* Meltem Demirel Sigorta Acenteliği — site v3 etkileşimleri (bağımlılıksız, aşamalı geliştirme) */
(function () {
  "use strict";
  var az = window.matchMedia("(prefers-reduced-motion: reduce)");
  var dar = window.matchMedia("(max-width: 1199.98px)");
  var $ = function (s, k) { return (k || document).querySelector(s); };
  var $$ = function (s, k) { return Array.prototype.slice.call((k || document).querySelectorAll(s)); };

  /* 1. Palet seçici (taslak) */
  function paletKur(p) {
    document.documentElement.setAttribute("data-palet", p);
    $$("[data-palet-sec]").forEach(function (b) { b.setAttribute("aria-pressed", String(b.dataset.paletSec === p)); });
    try { sessionStorage.setItem("md-palet", p); } catch (e) {}
    var m = $('meta[name="theme-color"]');
    if (m) m.content = p === "canli" ? "#2340C0" : "#17233F";
  }
  $$("[data-palet-sec]").forEach(function (b) { b.addEventListener("click", function () { paletKur(b.dataset.paletSec); }); });
  paletKur(document.documentElement.getAttribute("data-palet") || "marka");

  /* 2. Mobil menü */
  var ust = $("#ust"), md = $(".menu-dugme");
  if (md) md.addEventListener("click", function () {
    var acik = md.getAttribute("aria-expanded") !== "true";
    md.setAttribute("aria-expanded", String(acik));
    md.setAttribute("aria-label", acik ? "Menüyü kapat" : "Menüyü aç");
    ust.classList.toggle("acik", acik);
  });
  $$("#menu a").forEach(function (a) { a.addEventListener("click", function () { if (ust.classList.contains("acik")) md.click(); }); });

  /* 3. Hero sahnesi: dar ekranda kırpılmış görünüm */
  var sahne = $("#sahne");
  function sahneAyarla() {
    if (!sahne) return;
    sahne.setAttribute("viewBox", dar.matches ? "204 124 1032 604" : "0 0 1440 900");
    sahne.setAttribute("preserveAspectRatio", dar.matches ? "xMidYMid meet" : "xMidYMax slice");
  }
  sahneAyarla();
  dar.addEventListener ? dar.addEventListener("change", sahneAyarla) : dar.addListener(sahneAyarla);

  /* 4. Dönen kelime listesi (+ ilgili tılsım sallanır). Durdurulabilir; azaltılmış harekette dönmez. */
  var donen = $("#donen"), durdur = $("#durdur");
  if (donen) {
    var ogeler = $$("li", donen), i = 0, zaman = null, durduruldu = false;
    function goster(n) {
      ogeler[i].classList.remove("aktif");
      i = n % ogeler.length;
      ogeler[i].classList.add("aktif");
      var t = sahne && sahne.querySelector('.tilsim[data-t="' + ogeler[i].dataset.t + '"]');
      if (t && !az.matches) { t.classList.remove("salla"); void t.getBoundingClientRect(); t.classList.add("salla"); }
    }
    function basla() { if (!zaman && !durduruldu && !az.matches) zaman = setInterval(function () { goster(i + 1); }, 2400); }
    function dur() { clearInterval(zaman); zaman = null; }
    if (!az.matches && durdur) {
      durdur.hidden = false;
      durdur.addEventListener("click", function () {
        durduruldu = !durduruldu;
        durdur.setAttribute("aria-pressed", String(durduruldu));
        durdur.querySelector("span").textContent = durduruldu ? "Oynat" : "Durdur";
        durdur.querySelector("path").setAttribute("d", durduruldu ? "M2 1l9 5-9 5z" : "M2 1h3v10H2zM7 1h3v10H7z");
        durduruldu ? dur() : basla();
      });
      setTimeout(basla, 1600);
      document.addEventListener("visibilitychange", function () { document.hidden ? dur() : basla(); });
    }
  }

  /* 5. Ürün listeleri: üzerine gelince / odakta sticker + özet; tıklayınca formda ürün seçili gelir */
  $$("[data-urun-kart]").forEach(function (kart) {
    var yaz = $("[data-ozet-yaz]", kart), dugme = $("[data-ozet-dugme]", kart);
    $$(".urun-liste a", kart).forEach(function (a) {
      function etkin() {
        $$(".urun-liste li", kart).forEach(function (li) { li.classList.toggle("aktif", li === a.parentNode); });
        if (yaz.dataset.son === a.dataset.urun) return;
        yaz.dataset.son = a.dataset.urun;
        yaz.innerHTML = "";
        var b = document.createElement("b"); b.textContent = a.dataset.urun;
        yaz.appendChild(b); yaz.appendChild(document.createTextNode(a.dataset.ozet));
        yaz.classList.remove("yeni"); void yaz.offsetWidth; yaz.classList.add("yeni");
        dugme.dataset.urun = a.dataset.urun;
        var st = $(".urun-sahne", kart);
        if (st && a.dataset.st) {
          st.querySelector("use").setAttribute("href", "#" + a.dataset.st);
          st.classList.remove("yeni"); void st.getBoundingClientRect(); st.classList.add("yeni");
        }
      }
      a.addEventListener("mouseenter", etkin);
      a.addEventListener("focus", etkin);
    });
  });
  var secim = $("#urun");
  document.addEventListener("click", function (ev) {
    var a = ev.target.closest && ev.target.closest("a[data-urun]");
    if (!a || !secim) return;
    var deger = a.dataset.urun;
    if ($$("option", secim).some(function (o) { return o.value === deger; })) secim.value = deger;
    setTimeout(function () { secim.focus({ preventScroll: true }); }, az.matches ? 0 : 500);
  });

})();
